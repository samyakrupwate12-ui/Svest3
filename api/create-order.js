import { PLANS, getServerEnv } from '../server/lib/config.js';
import { getAuthenticatedUser } from '../server/lib/accessControl.js';
import { createRazorpayOrder } from '../server/lib/razorpay.js';
import { memoryDb } from '../server/lib/db.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  // 1. Authenticate user server-side
  const user = await getAuthenticatedUser(req);
  if (!user) {
    return res.status(401).json({ ok: false, error: 'Authentication required' });
  }

  // 2. Validate plan ID from body
  const { planId } = req.body || {};
  if (!planId || !PLANS[planId]) {
    return res.status(400).json({ ok: false, error: 'Invalid or missing plan ID' });
  }

  const plan = PLANS[planId];
  const { razorpayKeyId } = getServerEnv();

  // 3. Reuse an existing pending order created in the last 15 minutes to prevent duplicate clicks
  const recentOrders = memoryDb.getUserOrders(user.id);
  const existingPending = recentOrders.find(
    (o) =>
      o.plan_id === planId &&
      o.status === 'created' &&
      new Date().getTime() - new Date(o.created_at).getTime() < 15 * 60 * 1000
  );

  if (existingPending) {
    return res.status(200).json({
      ok: true,
      reused: true,
      orderId: existingPending.id,
      razorpayOrderId: existingPending.id,
      amount: existingPending.amount_paise,
      currency: existingPending.currency,
      keyId: existingPending.key_id || razorpayKeyId,
      plan: {
        id: plan.id,
        name: plan.name,
        priceRupees: plan.priceRupees,
        durationDays: plan.durationDays
      }
    });
  }

  try {
    // 4. Create Razorpay order
    const rzpOrder = await createRazorpayOrder({
      amountPaise: plan.pricePaise,
      currency: 'INR',
      receipt: `rcpt_${user.id.substring(0, 8)}_${Date.now()}`,
      notes: {
        userId: user.id,
        planId: plan.id,
        planScope: plan.targetScope
      }
    });

    // 5. Store order in database
    memoryDb.createOrder({
      id: rzpOrder.id,
      user_id: user.id,
      plan_id: plan.id,
      plan_snapshot: plan,
      amount_paise: plan.pricePaise,
      currency: 'INR',
      key_id: rzpOrder.keyId
    });

    memoryDb.addAuditLog(user.id, 'order_created', {
      order_id: rzpOrder.id,
      plan_id: plan.id,
      amount_paise: plan.pricePaise
    });

    return res.status(200).json({
      ok: true,
      reused: false,
      orderId: rzpOrder.id,
      razorpayOrderId: rzpOrder.id,
      amount: rzpOrder.amount,
      currency: rzpOrder.currency,
      keyId: rzpOrder.keyId,
      plan: {
        id: plan.id,
        name: plan.name,
        priceRupees: plan.priceRupees,
        durationDays: plan.durationDays
      }
    });
  } catch (err) {
    console.error('[create-order error]:', err);
    return res.status(500).json({ ok: false, error: err.message || 'Failed to create payment order' });
  }
}
