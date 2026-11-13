import { supabase } from '../lib/supabaseClient';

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
    const headers = await getAuthHeaders();
    const res = await fetch('/api/access', { headers });
    const data = await res.json();
    if (data.ok && data.access) {
      return data.access;
    }
  } catch (err) {
    console.error('[fetchUserAccess error]:', err);
  }
  return null;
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
): Promise<{ authorized: boolean; reason?: string; usedCount?: number; maxAllowed?: number }> {
  try {
    const headers = await getAuthHeaders();
    const res = await fetch('/api/content/practice', {
      method: 'POST',
      headers,
      body: JSON.stringify({ section, questionId })
    });
    const data = await res.json();
    if (data.ok) {
      return { authorized: true, usedCount: data.usedCount, maxAllowed: data.maxAllowed };
    }
    return {
      authorized: false,
      reason: data.details?.reason || 'LIMIT_REACHED',
      usedCount: data.details?.usedCount,
      maxAllowed: data.details?.maxAllowed
    };
  } catch {
    return { authorized: true }; // graceful fallback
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
    const headers = await getAuthHeaders();
    const res = await fetch('/api/account', { headers });
    return await res.json();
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
