import { supabase } from '../lib/supabaseClient.ts';

export interface PlanItem {
  id: string;
  name: string;
  description: string;
  category: 'cat' | 'nism';
  pricePaise: number;
  priceRupees: number;
  durationDays: number;
  targetScope: string;
  badge?: string;
  features: string[];
  totalMocks?: number;
  freeMockId?: string;
}

export interface UserAccessResponse {
  authenticated: boolean;
  userId?: string;
  catPaid: boolean;
  catExpiry: string | null;
  sprintTrial: {
    started: boolean;
    active: boolean;
    remainingSeconds: number;
    expired: boolean;
    startedAt: string | null;
  };
  practiceUsage: {
    VARC: number;
    DILR: number;
    QA: number;
    allowance: number;
  };
  nismGrants: Record<
    string,
    {
      active: boolean;
      expiresAt: string | null;
      viaBundle?: boolean;
    }
  >;
  nismBundleActive: boolean;
  nismBundleExpiry: string | null;
  freeMockIds: {
    catPyqs: string[];
    nism: Record<string, string>;
  };
}

export interface AccessGrantRecord {
  id?: string;
  user_id?: string;
  scope: string;
  payment_id?: string | null;
  starts_at?: string | null;
  expires_at?: string | null;
  is_revoked: boolean;
  revoked_reason?: string | null;
  created_at?: string;
  updated_at?: string;
}

export function isGrantActive(grant: AccessGrantRecord, now = new Date()): boolean {
  if (grant.is_revoked) return false;
  const nowMs = now.getTime();
  if (grant.starts_at && new Date(grant.starts_at).getTime() > nowMs) {
    return false;
  }
  if (grant.expires_at && new Date(grant.expires_at).getTime() <= nowMs) {
    return false;
  }
  return true;
}

export function calculateEntitlementsFromGrants(
  grants: AccessGrantRecord[],
  now = new Date()
): {
  catPaid: boolean;
  catExpiry: string | null;
  nismBundleActive: boolean;
  nismBundleExpiry: string | null;
  nismGrants: Record<string, { active: boolean; expiresAt: string | null; viaBundle?: boolean }>;
} {
  const activeGrants = (grants || []).filter((g) => isGrantActive(g, now));

  // 1. CAT Entitlement (scope = 'cat')
  const catGrants = activeGrants.filter((g) => g.scope === 'cat');
  const catPaid = catGrants.length > 0;
  let catExpiry: string | null = null;
  if (catPaid) {
    if (catGrants.some((g) => !g.expires_at)) {
      catExpiry = null; // non-expiring grant
    } else {
      catExpiry = catGrants.reduce<string | null>((maxExp, g) => {
        if (!maxExp) return g.expires_at || null;
        if (!g.expires_at) return maxExp;
        return new Date(g.expires_at).getTime() > new Date(maxExp).getTime() ? g.expires_at : maxExp;
      }, null);
    }
  }

  // 2. NISM Bundle Entitlement (scope = 'nism-all-bundle')
  const bundleGrants = activeGrants.filter((g) => g.scope === 'nism-all-bundle');
  const nismBundleActive = bundleGrants.length > 0;
  let nismBundleExpiry: string | null = null;
  if (nismBundleActive) {
    if (bundleGrants.some((g) => !g.expires_at)) {
      nismBundleExpiry = null; // non-expiring bundle
    } else {
      nismBundleExpiry = bundleGrants.reduce<string | null>((maxExp, g) => {
        if (!maxExp) return g.expires_at || null;
        if (!g.expires_at) return maxExp;
        return new Date(g.expires_at).getTime() > new Date(maxExp).getTime() ? g.expires_at : maxExp;
      }, null);
    }
  }

  // 3. NISM Individual Certification Entitlements
  const nismGrants: Record<
    string,
    { active: boolean; expiresAt: string | null; viaBundle?: boolean }
  > = {
    'nism-series-xv': { active: false, expiresAt: null },
    'nism-series-va': { active: false, expiresAt: null },
    'nism-series-xa': { active: false, expiresAt: null }
  };

  for (const cert of Object.keys(nismGrants)) {
    const directGrants = activeGrants.filter((g) => g.scope === cert);
    let directExpiry: string | null = null;
    if (directGrants.length > 0) {
      if (directGrants.some((g) => !g.expires_at)) {
        directExpiry = null;
      } else {
        directExpiry = directGrants.reduce<string | null>((maxExp, g) => {
          if (!maxExp) return g.expires_at || null;
          if (!g.expires_at) return maxExp;
          return new Date(g.expires_at).getTime() > new Date(maxExp).getTime() ? g.expires_at : maxExp;
        }, null);
      }
    }

    if (nismBundleActive) {
      nismGrants[cert] = {
        active: true,
        expiresAt: nismBundleExpiry,
        viaBundle: true
      };
    } else if (directGrants.length > 0) {
      nismGrants[cert] = {
        active: true,
        expiresAt: directExpiry,
        viaBundle: false
      };
    }
  }

  return {
    catPaid,
    catExpiry,
    nismBundleActive,
    nismBundleExpiry,
    nismGrants
  };
}

async function getAuthHeaders(): Promise<HeadersInit> {
  const { data: { session } } = await supabase.auth.getSession();
  const token = session?.access_token;
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

export async function fetchPlans(): Promise<{ cat: PlanItem[]; nism: PlanItem[] }> {
  try {
    const res = await fetch('/api/plans');
    const data = await res.json();
    if (data.ok && data.plans) {
      return data.plans;
    }
  } catch (err) {
    console.error('[fetchPlans error]:', err);
  }
  return { cat: [], nism: [] };
}

export async function fetchUserAccess(): Promise<UserAccessResponse | null> {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    const user = session?.user;

    const defaultFreeMockIds = {
      catPyqs: ['cat-2024-slot-1', 'cat-2024-slot-2'],
      nism: {
        'nism-series-xv': 'nism-ra',
        'nism-series-va': 'mf-mock-1',
        'nism-series-xa': 'nism-ia'
      }
    };

    if (!user) {
      return {
        authenticated: false,
        catPaid: false,
        catExpiry: null,
        sprintTrial: { started: false, active: false, remainingSeconds: 0, expired: false, startedAt: null },
        practiceUsage: { VARC: 0, DILR: 0, QA: 0, allowance: 10 },
        nismGrants: {
          'nism-series-xv': { active: false, expiresAt: null },
          'nism-series-va': { active: false, expiresAt: null },
          'nism-series-xa': { active: false, expiresAt: null }
        },
        nismBundleActive: false,
        nismBundleExpiry: null,
        freeMockIds: defaultFreeMockIds
      };
    }

    // 1. Query public.access_grants from Supabase for the authenticated user
    let clientGrants: AccessGrantRecord[] = [];
    try {
      const { data: grantsData, error: grantsErr } = await supabase
        .from('access_grants')
        .select('*')
        .eq('user_id', user.id)
        .eq('is_revoked', false);

      if (grantsData && !grantsErr) {
        clientGrants = grantsData as AccessGrantRecord[];
      }
    } catch (err) {
      console.warn('[fetchUserAccess] Direct Supabase access_grants query failed:', err);
    }

    const entitlements = calculateEntitlementsFromGrants(clientGrants);

    // 2. Fetch server-side access state (trial & practice usage) via /api/access
    let serverAccess: UserAccessResponse | null = null;
    try {
      const headers = await getAuthHeaders();
      const res = await fetch('/api/access', { headers });
      if (res.ok) {
        const data = await res.json();
        if (data.ok && data.access) {
          serverAccess = data.access;
        }
      }
    } catch (err) {
      console.warn('[fetchUserAccess] Server access API unreachable, using client state:', err);
    }

    // 3. Fallbacks for trial and practice if server is unreachable
    let sprintTrial = serverAccess?.sprintTrial;
    let practiceUsage = serverAccess?.practiceUsage;

    if (!sprintTrial) {
      try {
        const { data: trialRow } = await supabase
          .from('cat_trial_status')
          .select('trial_started_at')
          .eq('user_id', user.id)
          .maybeSingle();

        if (trialRow?.trial_started_at) {
          const startedAt = new Date(trialRow.trial_started_at).getTime();
          const elapsed = Date.now() - startedAt;
          const totalTrialMs = 120 * 60 * 60 * 1000;
          const remainingMs = totalTrialMs - elapsed;
          sprintTrial = {
            started: true,
            active: remainingMs > 0,
            remainingSeconds: Math.max(0, Math.floor(remainingMs / 1000)),
            expired: remainingMs <= 0,
            startedAt: trialRow.trial_started_at
          };
        } else {
          sprintTrial = { started: false, active: false, remainingSeconds: 0, expired: false, startedAt: null };
        }
      } catch {
        sprintTrial = { started: false, active: false, remainingSeconds: 0, expired: false, startedAt: null };
      }
    }

    if (!practiceUsage) {
      try {
        const { data: usageRows } = await supabase
          .from('cat_practice_usage')
          .select('section, question_id')
          .eq('user_id', user.id);

        const rows = (usageRows || []) as Array<{ section: string; question_id: string }>;
        const varc = rows.filter((r) => r.section === 'VARC').length;
        const dilr = rows.filter((r) => r.section === 'DILR').length;
        const qa = rows.filter((r) => r.section === 'QA').length;
        practiceUsage = { VARC: varc, DILR: dilr, QA: qa, allowance: 10 };
      } catch {
        practiceUsage = { VARC: 0, DILR: 0, QA: 0, allowance: 10 };
      }
    }

    // Merge entitlements: either client grant or server grant being active unlocks access
    const mergedCatPaid = entitlements.catPaid || Boolean(serverAccess?.catPaid);
    const mergedCatExpiry = entitlements.catPaid ? entitlements.catExpiry : serverAccess?.catExpiry ?? null;

    const mergedBundleActive = entitlements.nismBundleActive || Boolean(serverAccess?.nismBundleActive);
    const mergedBundleExpiry = entitlements.nismBundleActive
      ? entitlements.nismBundleExpiry
      : serverAccess?.nismBundleExpiry ?? null;

    const mergedNismGrants: Record<
      string,
      { active: boolean; expiresAt: string | null; viaBundle?: boolean }
    > = { ...entitlements.nismGrants };

    if (serverAccess?.nismGrants) {
      for (const cert of Object.keys(mergedNismGrants)) {
        if (!mergedNismGrants[cert].active && serverAccess.nismGrants[cert]?.active) {
          mergedNismGrants[cert] = serverAccess.nismGrants[cert];
        }
      }
    }

    return {
      authenticated: true,
      userId: user.id,
      catPaid: mergedCatPaid,
      catExpiry: mergedCatExpiry,
      sprintTrial,
      practiceUsage,
      nismGrants: mergedNismGrants,
      nismBundleActive: mergedBundleActive,
      nismBundleExpiry: mergedBundleExpiry,
      freeMockIds: serverAccess?.freeMockIds || defaultFreeMockIds
    };
  } catch (err) {
    console.error('[fetchUserAccess error]:', err);
    return null;
  }
}

export async function startDailySprintTrial(): Promise<boolean> {
  try {
    const headers = await getAuthHeaders();
    const res = await fetch('/api/trial/start', {
      method: 'POST',
      headers
    });
    const data = await res.json();
    return Boolean(data.ok && data.authorized);
  } catch (err) {
    console.error('[startDailySprintTrial error]:', err);
    return false;
  }
}

export async function checkPracticeQuestionAllowance(
  section: string,
  questionId: string
): Promise<{ authorized: boolean; allowed: boolean; reason?: string; usedCount?: number; maxAllowed?: number }> {
  try {
    const headers = await getAuthHeaders();
    const res = await fetch('/api/content/practice', {
      method: 'POST',
      headers,
      body: JSON.stringify({ section, questionId })
    });
    const data = await res.json();
    if (data.ok) {
      return { authorized: true, allowed: true, usedCount: data.usedCount, maxAllowed: data.maxAllowed };
    }
    return {
      authorized: false,
      allowed: false,
      reason: data.details?.reason || 'LIMIT_REACHED',
      usedCount: data.details?.usedCount,
      maxAllowed: data.details?.maxAllowed
    };
  } catch {
    return { authorized: true, allowed: true }; // graceful fallback
  }
}

export interface AccountDetails {
  ok: boolean;
  user?: {
    id: string;
    email: string;
    fullName: string;
    createdAt?: string;
  };
  access?: UserAccessResponse;
  payments?: Array<{
    id: string;
    plan_id: string;
    amount_paise: number;
    currency: string;
    captured_at: string;
    method?: string;
    status: string;
  }>;
}

export async function fetchAccountDetails(): Promise<AccountDetails | null> {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    const user = session?.user;

    const access = await fetchUserAccess();

    let serverDetails: AccountDetails | null = null;
    try {
      const headers = await getAuthHeaders();
      const res = await fetch('/api/account', { headers });
      if (res.ok) {
        serverDetails = await res.json();
      }
    } catch (err) {
      console.warn('[fetchAccountDetails] Server account API unreachable:', err);
    }

    // Direct grants from Supabase
    let grantsList: Array<{
      id?: string;
      scope: string;
      startsAt?: string | null;
      expiresAt?: string | null;
      isRevoked: boolean;
      isActive: boolean;
    }> = [];

    if (user) {
      try {
        const { data: dbGrants } = await supabase
          .from('access_grants')
          .select('*')
          .eq('user_id', user.id);

        if (dbGrants && dbGrants.length > 0) {
          const now = new Date();
          grantsList = (dbGrants as AccessGrantRecord[]).map((g) => ({
            id: g.id,
            scope: g.scope,
            startsAt: g.starts_at,
            expiresAt: g.expires_at,
            isRevoked: g.is_revoked,
            isActive: isGrantActive(g, now)
          }));
        }
      } catch (err) {
        console.warn('[fetchAccountDetails] Direct Supabase grants query failed:', err);
      }
    }

    const serverGrants = (serverDetails as (AccountDetails & { grants?: typeof grantsList }) | null)?.grants;
    if (serverGrants && serverGrants.length > 0) {
      const existingIds = new Set(grantsList.map((g) => g.id));
      for (const g of serverGrants) {
        if (!existingIds.has(g.id)) {
          grantsList.push(g);
        }
      }
    }

    const serverBillingHistory = (serverDetails as (AccountDetails & { billingHistory?: unknown[] }) | null)?.billingHistory;

    return {
      ok: true,
      user: user
        ? {
            id: user.id,
            email: user.email || '',
            fullName:
              (user.user_metadata?.full_name as string) ||
              (user.user_metadata?.name as string) ||
              user.email?.split('@')[0] ||
              'Aspirant',
            createdAt: user.created_at
          }
        : serverDetails?.user,
      access: access || serverDetails?.access,
      grants: grantsList,
      billingHistory: serverBillingHistory || []
    } as AccountDetails;
  } catch (err) {
    console.error('[fetchAccountDetails error]:', err);
    return null;
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if ((window as Window & { Razorpay?: unknown }).Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export interface CheckoutCallbacks {
  onStart?: () => void;
  onSuccess: (result: Record<string, unknown>) => void;
  onError: (errorMsg: string) => void;
  onCancel?: () => void;
}

export async function startRazorpayCheckout(planId: string, callbacks: CheckoutCallbacks) {
  try {
    callbacks.onStart?.();

    const headers = await getAuthHeaders();
    if (!headers.Authorization) {
      callbacks.onError('Please sign in to proceed with payment.');
      return;
    }

    // 1. Create order on server
    const orderRes = await fetch('/api/create-order', {
      method: 'POST',
      headers,
      body: JSON.stringify({ planId })
    });

    const orderData = await orderRes.json();
    if (!orderRes.ok || !orderData.ok) {
      callbacks.onError(orderData.error || 'Failed to initiate payment.');
      return;
    }

    // 2. Load Razorpay script
    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      callbacks.onError('Failed to load secure Razorpay payment gateway. Please check your internet connection.');
      return;
    }

    const { orderId, amount, currency, keyId, plan } = orderData;
    const { data: { user } } = await supabase.auth.getUser();

    // 3. Open Razorpay modal
    const options = {
      key: keyId,
      amount,
      currency: currency || 'INR',
      name: 'SVEST Preparation',
      description: plan?.name || 'Exam Access Plan',
      image: '/logo.png',
      order_id: orderId,
      prefill: {
        email: user?.email || '',
        name: user?.user_metadata?.full_name || ''
      },
      theme: {
        color: '#2563eb' // blue-600
      },
      handler: async (response: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
        try {
          // 4. Verify payment with backend signature verification
          const verifyRes = await fetch('/api/verify-payment', {
            method: 'POST',
            headers,
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            })
          });

          const verifyData = await verifyRes.json();
          if (verifyRes.ok && verifyData.ok) {
            callbacks.onSuccess(verifyData);
          } else {
            callbacks.onError(verifyData.error || 'Payment signature verification failed.');
          }
        } catch (err) {
          const errMsg = err instanceof Error ? err.message : 'Payment verification encountered an unexpected error.';
          callbacks.onError(errMsg);
        }
      },
      modal: {
        ondismiss: () => {
          callbacks.onCancel?.();
        }
      }
    };

    const rzpWindow = window as Window & { Razorpay?: new (options: Record<string, unknown>) => { on: (event: string, cb: (r: { error?: { description?: string } }) => void) => void; open: () => void } };
    if (!rzpWindow.Razorpay) {
      callbacks.onError('Razorpay failed to initialize.');
      return;
    }
    const rzp = new rzpWindow.Razorpay(options as Record<string, unknown>);
    rzp.on('payment.failed', (response: { error?: { description?: string } }) => {
      callbacks.onError(response.error?.description || 'Payment transaction failed.');
    });
    rzp.open();
  } catch (err) {
    console.error('[startRazorpayCheckout error]:', err);
    const errMsg = err instanceof Error ? err.message : 'An unexpected error occurred while starting checkout.';
    callbacks.onError(errMsg);
  }
}
