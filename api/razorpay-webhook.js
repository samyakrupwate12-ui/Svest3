import { verifyRazorpayWebhookSignature } from '../server/lib/razorpay.js';
import { memoryDb } from '../server/lib/db.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const signature = req.headers['x-razorpay-signature'] || '';
  const rawBody = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);

  // 1. Verify webhook signature against raw body
  const isSignatureValid = verifyRazorpayWebhookSignature({
    rawBody,
    signature
  });

  if (!isSignatureValid) {
    console.warn('[webhook error]: Invalid webhook signature');
    return res.status(400).json({ ok: false, error: 'Invalid webhook signature' });
  }

  const event = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  const eventId = event.id || `${event.event}_${event.created_at || Date.now()}`;
  const eventType = event.event;

  // 2. Deduplicate event
  if (memoryDb.hasWebhookEvent(eventId)) {
    return res.status(200).json({ ok: true, status: 'already_processed' });
  }

  memoryDb.recordWebhookEvent(eventId, eventType, event);

  try {
    const paymentEntity = event.payload?.payment?.entity;
    const orderEntity = event.payload?.order?.entity;

    if (eventType === 'payment.captured' || eventType === 'order.paid') {
      const paymentId = paymentEntity?.id;
      const orderId = paymentEntity?.order_id || orderEntity?.id;
      const amountPaise = paymentEntity?.amount || orderEntity?.amount;
      const notes = paymentEntity?.notes || orderEntity?.notes || {};
      const userId = notes.userId;

      if (orderId && paymentId && userId && amountPaise) {
        // Use the EXACT SAME fulfillment function as checkout callback
        memoryDb.fulfillAccessGrant({
          orderId,
          paymentId,
          userId,
          amountPaise,
          method: paymentEntity?.method || 'webhook',
          signature,
          rawPayload: event
        });
      }
    } else if (eventType === 'refund.processed') {
      const paymentId = event.payload?.refund?.entity?.payment_id || paymentEntity?.id;
      if (paymentId) {
        memoryDb.revokePaymentGrant(paymentId, 'refund.processed');
      }
    }

    return res.status(200).json({ ok: true, status: 'processed' });
  } catch (err) {
    console.error('[webhook processing error]:', err);
    return res.status(500).json({ ok: false, error: err.message });
  }
}
