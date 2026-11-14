import { createClient } from '@supabase/supabase-js';
import { getServerEnv, PLANS } from './config.js';

let _supabaseServer = null;

export function getSupabaseServer(userToken = null) {
  const { supabaseUrl, supabaseServiceKey } = getServerEnv();
  if (!supabaseUrl || !supabaseServiceKey) return null;

  if (userToken) {
    return createClient(supabaseUrl, supabaseServiceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        headers: {
          Authorization: `Bearer ${userToken}`
        }
      }
    });
  }

  if (_supabaseServer) return _supabaseServer;

  _supabaseServer = createClient(supabaseUrl, supabaseServiceKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  });
  return _supabaseServer;
}

// In-memory test store used for local testing or when offline
class MemoryDb {
  constructor() {
    this.reset();
  }

  reset() {
    this.plans = new Map(Object.entries(PLANS));
    this.orders = new Map();
    this.payments = new Map();
    this.accessGrants = new Map(); // id -> grant
    this.trialStatus = new Map(); // userId -> { trial_started_at }
    this.practiceUsage = new Map(); // `${userId}:${section}` -> Set of questionIds
    this.webhookEvents = new Map(); // eventId -> event
    this.auditLogs = [];
  }

  getPlan(planId) {
    return this.plans.get(planId) || null;
  }

  createOrder(order) {
    this.orders.set(order.id, {
      ...order,
      status: 'created',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });
    return this.orders.get(order.id);
  }

  getOrder(orderId) {
    return this.orders.get(orderId) || null;
  }

  getUserOrders(userId) {
    return Array.from(this.orders.values())
      .filter((o) => o.user_id === userId)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  getUserPayments(userId) {
    return Array.from(this.payments.values())
      .filter((p) => p.user_id === userId)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  getActiveGrants(userId) {
    const now = new Date().toISOString();
    return Array.from(this.accessGrants.values()).filter(
      (g) =>
        g.user_id === userId &&
        !g.is_revoked &&
        (!g.starts_at || g.starts_at <= now) &&
        (!g.expires_at || g.expires_at > now)
    );
  }

  getAllUserGrants(userId) {
    return Array.from(this.accessGrants.values())
      .filter((g) => g.user_id === userId)
      .sort((a, b) => new Date(b.expires_at).getTime() - new Date(a.expires_at).getTime());
  }

  getSprintTrial(userId) {
    return this.trialStatus.get(userId) || null;
  }

  startSprintTrial(userId) {
    if (this.trialStatus.has(userId)) {
      return this.trialStatus.get(userId);
    }
    const trial = {
      user_id: userId,
      trial_started_at: new Date().toISOString()
    };
    this.trialStatus.set(userId, trial);
    this.addAuditLog(userId, 'trial_started', trial);
    return trial;
  }

  getPracticeUsage(userId, section) {
    const key = `${userId}:${section}`;
    const set = this.practiceUsage.get(key);
    return set ? Array.from(set) : [];
  }

  recordPracticeQuestion(userId, section, questionId, maxAllowed = 10) {
    const key = `${userId}:${section}`;
    if (!this.practiceUsage.has(key)) {
      this.practiceUsage.set(key, new Set());
    }
    const set = this.practiceUsage.get(key);

    if (set.has(questionId)) {
      return { allowed: true, already_used: true, used_count: set.size, max_allowed: maxAllowed };
    }

    if (set.size >= maxAllowed) {
      return { allowed: false, already_used: false, used_count: set.size, max_allowed: maxAllowed };
    }

    set.add(questionId);
    return { allowed: true, already_used: false, used_count: set.size, max_allowed: maxAllowed };
  }

  hasWebhookEvent(eventId) {
    return this.webhookEvents.has(eventId);
  }

  recordWebhookEvent(eventId, eventType, payload) {
    this.webhookEvents.set(eventId, {
      id: eventId,
      event_type: eventType,
      payload,
      processed_at: new Date().toISOString()
    });
  }

  addAuditLog(userId, action, details) {
    const entry = {
      id: `audit_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      user_id: userId,
      action,
      details,
      created_at: new Date().toISOString()
    };
    this.auditLogs.push(entry);
    return entry;
  }

  fulfillAccessGrant({ orderId, paymentId, userId, amountPaise, method, signature, rawPayload = {} }) {
    // 1. Idempotency check: already paid with this paymentId?
    if (this.payments.has(paymentId)) {
      const existingPayment = this.payments.get(paymentId);
      const existingGrant = Array.from(this.accessGrants.values()).find((g) => g.payment_id === paymentId);
      return {
        status: 'already_processed',
        payment_id: paymentId,
        scope: existingGrant?.scope,
        expires_at: existingGrant?.expires_at
      };
    }

    // 2. Validate order
    const order = this.orders.get(orderId);
    if (!order) {
      throw new Error(`Order not found: ${orderId}`);
    }
    if (order.user_id !== userId) {
      throw new Error(`Order user mismatch`);
    }

    const plan = PLANS[order.plan_id];
    if (!plan) {
      throw new Error(`Plan not found: ${order.plan_id}`);
    }
    if (order.amount_paise !== amountPaise) {
      throw new Error(`Amount mismatch: expected ${order.amount_paise}, got ${amountPaise}`);
    }

    const now = new Date();

    // 3. Record payment
    this.payments.set(paymentId, {
      id: paymentId,
      order_id: orderId,
      user_id: userId,
      amount_paise: amountPaise,
      currency: 'INR',
      status: 'captured',
      method: method || 'card',
      razorpay_signature: signature,
      captured_at: now.toISOString(),
      raw_payload: rawPayload,
      created_at: now.toISOString()
    });

    order.status = 'paid';
    order.updated_at = now.toISOString();

    // 4. Calculate renewal extension: extend from max(current expiry, now)
    const activeGrants = Array.from(this.accessGrants.values()).filter(
      (g) => g.user_id === userId && g.scope === plan.targetScope && !g.is_revoked && new Date(g.expires_at) > now
    );

    let startsAt = now;
    if (activeGrants.length > 0) {
      // Find latest active expiry
      const latestExpiry = activeGrants.reduce((latest, g) => {
        const exp = new Date(g.expires_at);
        return exp > latest ? exp : latest;
      }, now);
      startsAt = latestExpiry;
    }

    const expiresAt = new Date(startsAt.getTime() + plan.durationDays * 24 * 60 * 60 * 1000);

    const grantId = `grant_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
    const newGrant = {
      id: grantId,
      user_id: userId,
      scope: plan.targetScope,
      payment_id: paymentId,
      starts_at: startsAt.toISOString(),
      expires_at: expiresAt.toISOString(),
      is_revoked: false,
      created_at: now.toISOString(),
      updated_at: now.toISOString()
    };
    this.accessGrants.set(grantId, newGrant);

    this.addAuditLog(userId, 'access_granted', {
      order_id: orderId,
      payment_id: paymentId,
      plan_id: plan.id,
      scope: plan.targetScope,
      amount_paise: amountPaise,
      starts_at: startsAt.toISOString(),
      expires_at: expiresAt.toISOString(),
      grant_id: grantId
    });

    return {
      status: 'success',
      grant_id: grantId,
      payment_id: paymentId,
      scope: plan.targetScope,
      starts_at: startsAt.toISOString(),
      expires_at: expiresAt.toISOString()
    };
  }

  revokePaymentGrant(paymentId, reason = 'refunded') {
    const grant = Array.from(this.accessGrants.values()).find((g) => g.payment_id === paymentId);
    if (grant) {
      grant.is_revoked = true;
      grant.revoked_reason = reason;
      grant.updated_at = new Date().toISOString();
      this.addAuditLog(grant.user_id, 'access_revoked', {
        payment_id: paymentId,
        grant_id: grant.id,
        scope: grant.scope,
        reason
      });
      return true;
    }
    return false;
  }
}

export const memoryDb = new MemoryDb();
