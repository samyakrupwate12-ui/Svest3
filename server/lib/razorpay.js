import crypto from 'crypto';
import { getServerEnv } from './config.js';

/**
 * Both Test and Live checkout require orders created by Razorpay.
 * Never send locally generated orders or demo credentials to checkout.
 */
export function getCheckoutCredentials() {
  const { razorpayKeyId, razorpayKeySecret } = getServerEnv();
  const keyId = razorpayKeyId?.trim();
  const keySecret = razorpayKeySecret?.trim();
  if (!/^rzp_(test|live)_[a-zA-Z0-9]+$/.test(keyId || '') ||
      !keySecret || keyId.includes('demo') || keySecret.includes('demo')) {
    throw new Error('Payment gateway is not configured. Set matching RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET for this deployment.');
  }
  return { keyId, keySecret };
}

export async function createRazorpayOrder({ amountPaise, currency = 'INR', receipt, notes = {} }) {
  const { keyId, keySecret } = getCheckoutCredentials();
  const response = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    signal: AbortSignal.timeout(15000),
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString('base64')}`
    },
    body: JSON.stringify({ amount: amountPaise, currency, receipt, notes })
  });
  const order = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(`Razorpay order creation failed: ${order?.error?.description || response.statusText}`);
  }
  if (!order || !/^order_[a-zA-Z0-9]+$/.test(order.id || '') ||
      order.amount !== amountPaise || order.currency !== currency) {
    throw new Error('Razorpay returned an invalid payment order. Checkout was not opened.');
  }
  return { id: order.id, amount: order.amount, currency: order.currency, keyId };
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
