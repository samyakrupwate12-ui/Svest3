import { getAuthenticatedUser, getUserAccessState } from '../server/lib/accessControl.js';
import { memoryDb, getSupabaseServer } from '../server/lib/db.js';
import { PLANS } from '../server/lib/config.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const authHeader = req.headers.authorization || req.headers.Authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.substring(7).trim() : null;

  const user = await getAuthenticatedUser(req);
  if (!user) {
    return res.status(401).json({ ok: false, error: 'Authentication required' });
  }

  const access = await getUserAccessState(user.id, token);

  // Get grants from Supabase as well as memoryDb
  let dbGrants = [];
  const supabase = getSupabaseServer(token);
  if (supabase) {
    try {
      const { data } = await supabase
        .from('access_grants')
        .select('*')
        .eq('user_id', user.id);
      if (data) dbGrants = data;
    } catch {
      // ignore
    }
  }

  const memGrants = memoryDb.getAllUserGrants(user.id);
  const grantMap = new Map();
  for (const g of memGrants) {
    grantMap.set(g.id || `${g.user_id}:${g.scope}`, g);
  }
  for (const g of dbGrants) {
    grantMap.set(g.id || `${g.user_id}:${g.scope}`, g);
  }
  const grants = Array.from(grantMap.values());
  const now = new Date();
  const orders = memoryDb.getUserOrders(user.id);
  const payments = memoryDb.getUserPayments(user.id);

  // Formatted billing items
  const billingHistory = payments.map((p) => {
    const ord = orders.find((o) => o.id === p.order_id);
    const plan = ord ? PLANS[ord.plan_id] : null;
    return {
      paymentId: p.id,
      orderId: p.order_id,
      planName: plan?.name || 'Subscription Plan',
      amountPaise: p.amount_paise,
      amountRupees: Math.round(p.amount_paise / 100),
      currency: p.currency,
      status: p.status,
      method: p.method,
      capturedAt: p.captured_at
    };
  });

  return res.status(200).json({
    ok: true,
    user: {
      id: user.id,
      email: user.email,
      fullName: user.fullName
    },
    access,
    grants: grants.map((g) => ({
      id: g.id,
      scope: g.scope,
      startsAt: g.starts_at,
      expiresAt: g.expires_at,
      isRevoked: g.is_revoked,
      isActive:
        !g.is_revoked &&
        (!g.starts_at || new Date(g.starts_at) <= now) &&
        (!g.expires_at || new Date(g.expires_at) > now)
    })),
    billingHistory
  });
}
