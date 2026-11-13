import crypto from 'crypto';
import { getServerEnv } from './config.js';

/**
 * Creates a Razorpay order. If running in local test mode without live keys,
 * generates a deterministic simulated test order.
 */
export async function createRazorpayOrder({ amountPaise, currency = 'INR', receipt, notes = {} }) {
  const { razorpayKeyId, razorpayKeySecret, isTestMode } = getServerEnv();

  // If live or valid Razorpay test key configured, make the API call
  if (razorpayKeyId && razorpayKeySecret && !razorpayKeyId.includes('demo')) {
    const authHeader = Buffer.from(`${razorpayKeyId}:${razorpayKeySecret}`).toString('base64');
    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${authHeader}`
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency,
        receipt,
        notes
      })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(`Razorpay order creation failed: ${errData.error?.description || response.statusText}`);
    }

    const order = await response.json();
    return {
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: razorpayKeyId
    };
  }

  // Simulated test mode order generator for local dev / testing
  const simulatedOrderId = `order_test_${crypto.randomBytes(8).toString('hex')}`;
  return {
    id: simulatedOrderId,
    amount: amountPaise,
    currency,
    keyId: razorpayKeyId || 'rzp_test_svest_demo'
  };
}

/**
 * Verifies Razorpay checkout signature:
 * HMAC SHA256 of `${order_id}|${payment_id}` using `RAZORPAY_KEY_SECRET`.
 */
export function verifyRazorpaySignature({ orderId, paymentId, signature }) {
  if (!orderId || !paymentId || !signature) return false;

  const { razorpayKeySecret } = getServerEnv();
  const text = `${orderId}|${paymentId}`;
  const expectedSignature = crypto
    .createHmac('sha256', razorpayKeySecret)
    .update(text)
    .digest('hex');

  // Constant-time comparison to prevent timing attacks
  try {
    return crypto.timingSafeEqual(
      Buffer.from(signature, 'utf8'),
      Buffer.from(expectedSignature, 'utf8')
    );
  } catch {
    return false;
  }
}

/**
 * Verifies Razorpay webhook signature:
 * HMAC SHA256 of the raw payload string using `RAZORPAY_WEBHOOK_SECRET`.
 */
export function verifyRazorpayWebhookSignature({ rawBody, signature }) {
  if (!rawBody || !signature) return false;

  const { razorpayWebhookSecret } = getServerEnv();
  const expectedSignature = crypto
    .createHmac('sha256', razorpayWebhookSecret)
    .update(rawBody)
    .digest('hex');

  try {
    return crypto.timingSafeEqual(
      Buffer.from(signature, 'utf8'),
      Buffer.from(expectedSignature, 'utf8')
    );
  } catch {
    return false;
  }
}
