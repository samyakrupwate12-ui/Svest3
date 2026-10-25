import { getAuthenticatedUser, getUserAccessState } from '../server/lib/accessControl.js';
import { verifyRazorpaySignature } from '../server/lib/razorpay.js';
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

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ ok: false, error: 'Missing payment verification credentials' });
  }

  // 2. Verify stored order and ownership
  const order = memoryDb.getOrder(razorpay_order_id);
  if (!order) {
    return res.status(404).json({ ok: false, error: 'Order not found' });
  }

  if (order.user_id !== user.id) {
    return res.status(403).json({ ok: false, error: 'Order does not belong to this authenticated user' });
  }

  // 3. Verify signature
  const isSignatureValid = verifyRazorpaySignature({
    orderId: razorpay_order_id,
    paymentId: razorpay_payment_id,
    signature: razorpay_signature
  });

  if (!isSignatureValid) {
    memoryDb.addAuditLog(user.id, 'payment_signature_verification_failed', {
      order_id: razorpay_order_id,
      payment_id: razorpay_payment_id
    });
    return res.status(400).json({ ok: false, error: 'Invalid payment signature. Access denied.' });
  }

  // 4. Transactionally fulfill access grant (duplicate-safe)
  try {
    const grantResult = memoryDb.fulfillAccessGrant({
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      userId: user.id,
      amountPaise: order.amount_paise,
      method: req.body.method || 'card',
      signature: razorpay_signature,
      rawPayload: req.body
    });

    const access = await getUserAccessState(user.id);

    return res.status(200).json({
      ok: true,
      status: grantResult.status,
      scope: grantResult.scope,
      expiresAt: grantResult.expires_at,
      access
    });
  } catch (err) {
    console.error('[verify-payment error]:', err);
    return res.status(500).json({ ok: false, error: err.message || 'Failed to fulfill payment' });
  }
}
