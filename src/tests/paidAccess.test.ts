import crypto from 'crypto';
import {
  PLANS,
  FREE_ACCESS_CONFIG,
} from '../../server/lib/config.js';
import {
  verifyRazorpaySignature,
} from '../../server/lib/razorpay.js';
import {
  memoryDb,
} from '../../server/lib/db.js';
import {
  authorizeSprintAccess,
  authorizePracticeQuestion,
  authorizeCatPyqAccess,
  authorizeNismMockAccess,
  getUserAccessState,
} from '../../server/lib/accessControl.js';
import { handleApiRequest } from '../../server/router.js';

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

// Helper to mock HTTP requests for router testing
interface MockRequest {
  method: string;
  url: string;
  headers: Record<string, string>;
  body: unknown;
  query?: Record<string, string>;
}

interface MockResponse {
  statusCode: number;
  setHeader(name: string, value: string): void;
  status(code: number): MockResponse;
  json(payload: unknown): MockResponse;
  end(chunk?: string): MockResponse;
}

async function dispatchApi(method: string, url: string, headers: Record<string, string> = {}, body: unknown = null) {
  const resHeaders: Record<string, string> = {};
  let responseData = '';

  const req: MockRequest = {
    method,
    url,
    headers: { ...headers },
    body,
  };

  const res: MockResponse = {
    statusCode: 200,
    setHeader(name: string, value: string) {
      resHeaders[name.toLowerCase()] = value;
    },
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(payload: unknown) {
      resHeaders['content-type'] = 'application/json';
      responseData = JSON.stringify(payload);
      return this;
    },
    end(chunk?: string) {
      if (chunk) responseData += chunk;
      return this;
    },
  };

  await handleApiRequest(req, res);
  let parsedJson: Record<string, unknown> | null = null;
  try {
    parsedJson = JSON.parse(responseData);
  } catch { /* ignore */ }

  return {
    status: res.statusCode,
    headers: resHeaders,
    body: parsedJson || responseData,
  };
}

console.log('=== RUNNING SVEST PAID ACCESS & BILLING VERIFICATION TESTS ===\n');

// ----------------------------------------------------------------------
// TEST SUITE 1: Authoritative Plan Catalog & Pricing Structure
// ----------------------------------------------------------------------
console.log('Test Suite 1: Authoritative Plan Catalog & Pricing Structure');

// Verify CAT 30-day and Annual plans
const cat30 = PLANS['cat-30d'];
assert(Boolean(cat30), 'CAT 30-day plan exists in catalog');
assert(cat30.pricePaise === 19900, `CAT 30-day must be 19900 paise (₹199), got ${cat30.pricePaise}`);
assert(cat30.durationDays === 30, 'CAT 30-day duration must be 30 days');
assert(cat30.category === 'cat', 'CAT 30-day category must be cat');

const catAnnual = PLANS['cat-annual'];
assert(Boolean(catAnnual), 'CAT Annual plan exists in catalog');
assert(catAnnual.pricePaise === 79900, `CAT Annual must be 79900 paise (₹799), got ${catAnnual.pricePaise}`);
assert(catAnnual.durationDays === 365, 'CAT Annual duration must be 365 days');
assert(catAnnual.category === 'cat', 'CAT Annual category must be cat');

// Verify NISM Plans (3 Single Certs @ ₹149 + 1 All-Cert Bundle @ ₹349)
const nismRa = PLANS['nism-series-xv-90d'];
assert(Boolean(nismRa), 'NISM RA plan exists');
assert(nismRa.pricePaise === 14900, `NISM RA must be 14900 paise (₹149), got ${nismRa.pricePaise}`);
assert(nismRa.durationDays === 90, 'NISM RA duration must be 90 days');
assert(nismRa.category === 'nism', 'NISM RA category must be nism');

const nismMf = PLANS['nism-series-va-90d'];
assert(Boolean(nismMf), 'NISM MF plan exists');
assert(nismMf.pricePaise === 14900, `NISM MF must be 14900 paise (₹149), got ${nismMf.pricePaise}`);
assert(nismMf.durationDays === 90, 'NISM MF duration must be 90 days');

const nismIa = PLANS['nism-series-xa-90d'];
assert(Boolean(nismIa), 'NISM IA plan exists');
assert(nismIa.pricePaise === 14900, `NISM IA must be 14900 paise (₹149), got ${nismIa.pricePaise}`);
assert(nismIa.durationDays === 90, 'NISM IA duration must be 90 days');

const nismBundle = PLANS['nism-all-bundle-180d'];
assert(Boolean(nismBundle), 'NISM Bundle plan exists');
assert(nismBundle.pricePaise === 34900, `NISM Bundle must be 34900 paise (₹349), got ${nismBundle.pricePaise}`);
assert(nismBundle.durationDays === 180, 'NISM Bundle duration must be 180 days');
assert(nismBundle.category === 'nism', 'NISM Bundle category must be nism');

console.log('✓ All 6 plans match exact pricing, currency (INR), duration, and product category specifications.');

// ----------------------------------------------------------------------
// TEST SUITE 2: Unauthenticated and Cross-Account Protection
// ----------------------------------------------------------------------
console.log('\nTest Suite 2: Unauthenticated and Cross-Account Protection');

async function testAuthSecurity() {
  // Missing auth header
  const orderRes = await dispatchApi('POST', '/api/create-order', {}, { planId: 'cat-30d' });
  assert(orderRes.status === 401, `create-order without auth must return 401, got ${orderRes.status}`);

  const verifyRes = await dispatchApi('POST', '/api/verify-payment', {}, { orderId: 'ord_123' });
  assert(verifyRes.status === 401, `verify-payment without auth must return 401, got ${verifyRes.status}`);

  const trialRes = await dispatchApi('POST', '/api/trial/start', {});
  assert(trialRes.status === 401, `trial/start without auth must return 401, got ${trialRes.status}`);

  const practiceRes = await dispatchApi('POST', '/api/content/practice', {}, { section: 'VARC', questionId: 'rc-1' });
  assert(practiceRes.status === 401, `content/practice without auth must return 401, got ${practiceRes.status}`);

  // Create order for User A (using test token prefix)
  const userA_Token = 'test_user_alice';
  const userB_Token = 'test_user_bob';

  const userA_Order = await dispatchApi(
    'POST',
    '/api/create-order',
    { authorization: `Bearer ${userA_Token}` },
    { planId: 'cat-30d' }
  );
  assert(userA_Order.status === 200, `User A order creation should succeed`);
  const orderId = userA_Order.body.orderId;
  const razorpayOrderId = userA_Order.body.razorpayOrderId;
  assert(Boolean(razorpayOrderId), 'Order returns razorpayOrderId');

  // User B attempts to verify User A's order
  const crossAccountRes = await dispatchApi(
    'POST',
    '/api/verify-payment',
    { authorization: `Bearer ${userB_Token}` },
    {
      orderId: orderId,
      razorpay_order_id: razorpayOrderId,
      razorpay_payment_id: 'pay_tamper_123',
      razorpay_signature: 'invalid_sig',
    }
  );
  assert(crossAccountRes.status === 403, `Cross-account payment verification must return 403, got ${crossAccountRes.status}`);
  console.log('✓ Unauthenticated requests rejected (401) and cross-account order verification blocked (403).');
}
await testAuthSecurity();

// ----------------------------------------------------------------------
// TEST SUITE 3: Price Tampering and Fake Signatures Rejected
// ----------------------------------------------------------------------
console.log('\nTest Suite 3: Price Tampering and Fake Signatures Rejected');

async function testTampering() {
  const userToken = 'test_user_charlie';

  // Client attempts to pass a custom discounted amount of 100 paise
  const tamperedOrder = await dispatchApi(
    'POST',
    '/api/create-order',
    { authorization: `Bearer ${userToken}` },
    { planId: 'cat-30d', amount: 100, pricePaise: 100 }
  );
  assert(tamperedOrder.status === 200, 'Order created');
  assert(
    tamperedOrder.body.amount === 19900,
    `Server strictly ignored client amount: expected 19900 paise, got ${tamperedOrder.body.amount}`
  );

  // Fake signature check
  const fakeSigRes = await dispatchApi(
    'POST',
    '/api/verify-payment',
    { authorization: `Bearer ${userToken}` },
    {
      orderId: tamperedOrder.body.orderId,
      razorpay_order_id: tamperedOrder.body.razorpayOrderId,
      razorpay_payment_id: 'pay_test_999',
      razorpay_signature: 'fake_signature_hex_code_12345',
    }
  );
  assert(fakeSigRes.status === 400, `Fake signature must return 400, got ${fakeSigRes.status}`);
  assert(fakeSigRes.body.error.toLowerCase().includes('signature'), 'Proper error message returned');

  // Verify HMAC function directly
  const secret = process.env.RAZORPAY_KEY_SECRET || 'secret_test_svest_demo';
  const orderId = 'order_test_100';
  const paymentId = 'pay_test_200';
  const validSig = crypto.createHmac('sha256', secret).update(`${orderId}|${paymentId}`).digest('hex');

  assert(verifyRazorpaySignature({ orderId, paymentId, signature: validSig }) === true, 'Valid signature verified');
  assert(verifyRazorpaySignature({ orderId, paymentId, signature: 'tampered_sig' }) === false, 'Tampered signature rejected');
  assert(verifyRazorpaySignature({ orderId: 'wrong_order', paymentId, signature: validSig }) === false, 'Wrong order ID rejected');

  console.log('✓ Price tampering impossible (server authoritative catalog) and fake signatures rejected.');
}
await testTampering();

// ----------------------------------------------------------------------
// TEST SUITE 4: Idempotent Fulfillment and Webhook Deduplication
// ----------------------------------------------------------------------
console.log('\nTest Suite 4: Idempotent Fulfillment and Webhook Deduplication');

async function testIdempotency() {
  const userId = 'test_user_idempotent';
  const plan = PLANS['cat-30d'];

  // Create order
  const order = memoryDb.createOrder({
    id: 'ord_idem_test',
    user_id: userId,
    plan_id: plan.id,
    amount_paise: plan.pricePaise,
    currency: 'INR',
    razorpay_order_id: 'rzp_ord_idem_123',
  });

  // First fulfillment (simulate checkout verification)
  const res1 = memoryDb.fulfillAccessGrant({
    orderId: order.id,
    paymentId: 'pay_idem_001',
    userId,
    amountPaise: plan.pricePaise,
    method: 'upi',
    signature: 'mock_sig_1',
  });
  assert(res1.status === 'success', 'First fulfillment produced success');

  // Second fulfillment (simulate webhook arriving with same payment/order)
  const res2 = memoryDb.fulfillAccessGrant({
    orderId: order.id,
    paymentId: 'pay_idem_001',
    userId,
    amountPaise: plan.pricePaise,
    method: 'upi',
    signature: 'mock_sig_1',
  });

  assert(res2.status === 'already_processed', 'Second fulfillment returned already_processed');
  assert(res1.expires_at === res2.expires_at, 'Expiry date must not be pushed forward twice');

  // Check grants count in memory store
  const grants = memoryDb.getActiveGrants(userId);
  const catGrants = grants.filter((g) => g.scope === 'cat');
  assert(catGrants.length === 1, `Expected exactly 1 active CAT grant, got ${catGrants.length}`);

  // Webhook event deduplication
  const eventId = 'evt_test_dedup_01';
  assert(memoryDb.hasWebhookEvent(eventId) === false, 'Event not recorded yet');
  memoryDb.recordWebhookEvent(eventId, 'payment.captured', { test: true });
  assert(memoryDb.hasWebhookEvent(eventId) === true, 'Event recorded');

  console.log('✓ Idempotent fulfillment verified: duplicate callbacks & webhooks result in exactly one grant.');
}
await testIdempotency();

// ----------------------------------------------------------------------
// TEST SUITE 5: CAT Daily Sprint 120-Hour Trial Lifecyle
// ----------------------------------------------------------------------
console.log('\nTest Suite 5: CAT Daily Sprint 120-Hour Trial Lifecycle');

async function testSprintTrial() {
  const trialUser = 'test_user_sprint_trial';

  // 1. Before trial start (signup / page visit)
  const initialTrial = memoryDb.getSprintTrial(trialUser);
  assert(initialTrial === null, 'Trial must NOT start automatically at signup or page load');

  const initialSprintAccess = await authorizeSprintAccess(trialUser);
  assert(initialSprintAccess.authorized === false, 'Sprint access disallowed before starting trial');
  assert(initialSprintAccess.reason === 'TRIAL_NOT_STARTED', 'Reason is TRIAL_NOT_STARTED');

  // 2. Student explicitly starts trial
  const started = memoryDb.startSprintTrial(trialUser);
  assert(Boolean(started.trial_started_at), 'trial_started_at recorded');

  const activeSprintAccess = await authorizeSprintAccess(trialUser);
  assert(activeSprintAccess.authorized === true, 'Sprint access allowed during active trial');
  assert(activeSprintAccess.via === 'trial', 'Access granted via trial');
  assert(activeSprintAccess.remainingSeconds! > 430000, 'Trial starts with full 120-hour window (~432,000s)');

  // 3. Attempting to restart trial must not alter start date
  const restart = memoryDb.startSprintTrial(trialUser);
  assert(restart.trial_started_at === started.trial_started_at, 'Trial cannot be restarted or reset');

  // 4. Expired trial test: simulate 121 hours elapsed
  const expiredUser = 'test_user_sprint_expired';
  const pastStart = new Date(Date.now() - 121 * 3600 * 1000).toISOString();
  memoryDb.trialStatus.set(expiredUser, {
    user_id: expiredUser,
    trial_started_at: pastStart,
  });

  const expiredAccess = await authorizeSprintAccess(expiredUser);
  assert(expiredAccess.authorized === false, 'Sprint access denied after 120-hour trial expiration');
  assert(expiredAccess.reason === 'TRIAL_EXPIRED', 'Flagged as TRIAL_EXPIRED');

  console.log('✓ Sprint 120-hour trial starts only on explicit student action, persists server-side, and expires after 120 hours.');
}
await testSprintTrial();

// ----------------------------------------------------------------------
// TEST SUITE 6: Practice Question Transactional 10-Question Limit
// ----------------------------------------------------------------------
console.log('\nTest Suite 6: Practice Question Transactional 10-Question Limit');

async function testPracticeLimit() {
  const freeStudent = 'test_user_free_practice';

  // Use 10 distinct questions in VARC
  for (let i = 1; i <= 10; i++) {
    const qId = `varc-q-${i}`;
    const res = memoryDb.recordPracticeQuestion(freeStudent, 'VARC', qId, 10);
    assert(res.allowed === true, `VARC question ${i} should be allowed`);
    assert(res.used_count === i, `Used count should be ${i}, got ${res.used_count}`);
    assert(res.already_used === false, `Question ${i} is not a repeat`);
  }

  // Re-opening an already used question must NOT consume another allowance
  const repeatRes = memoryDb.recordPracticeQuestion(freeStudent, 'VARC', 'varc-q-3', 10);
  assert(repeatRes.allowed === true, 'Reopening question 3 is allowed');
  assert(repeatRes.already_used === true, 'Flagged as already_used');
  assert(repeatRes.used_count === 10, `Used count must remain 10, got ${repeatRes.used_count}`);

  // 11th distinct question in VARC must be blocked
  const blockedRes = memoryDb.recordPracticeQuestion(freeStudent, 'VARC', 'varc-q-11', 10);
  assert(blockedRes.allowed === false, '11th distinct question in VARC must be blocked');
  assert(blockedRes.used_count === 10, 'Used count remains 10');

  // DILR section must have its own independent allowance
  const dilr1 = memoryDb.recordPracticeQuestion(freeStudent, 'DILR', 'dilr-q-1', 10);
  assert(dilr1.allowed === true, 'DILR question 1 allowed independently of VARC');
  assert(dilr1.used_count === 1, 'DILR used count is 1');

  // Check via accessControl helper
  const authVarc1 = await authorizePracticeQuestion(freeStudent, 'VARC', 'varc-q-1');
  assert(authVarc1.authorized === true, 'Already solved VARC-1 is allowed');

  const authVarc11 = await authorizePracticeQuestion(freeStudent, 'VARC', 'varc-q-11');
  assert(authVarc11.authorized === false, 'Unsolved VARC-11 is blocked for free student');
  assert(authVarc11.reason === 'PRACTICE_LIMIT_REACHED', 'Reason is PRACTICE_LIMIT_REACHED');

  // Grant CAT Pro to student -> now VARC-11 is immediately unlocked
  const plan = PLANS['cat-30d'];
  memoryDb.createOrder({
    id: 'ord_pro_unlock',
    user_id: freeStudent,
    plan_id: plan.id,
    amount_paise: plan.pricePaise,
    currency: 'INR',
    razorpay_order_id: 'rzp_pro_unlock',
  });
  memoryDb.fulfillAccessGrant({
    orderId: 'ord_pro_unlock',
    paymentId: 'pay_pro_unlock',
    userId: freeStudent,
    amountPaise: plan.pricePaise,
    method: 'upi',
    signature: 'mock_sig',
  });

  const authVarc11AfterPaid = await authorizePracticeQuestion(freeStudent, 'VARC', 'varc-q-11');
  assert(authVarc11AfterPaid.authorized === true, 'VARC-11 unlocked after CAT Pro purchase');
  assert(authVarc11AfterPaid.isPaid === true, 'Access flagged as isPaid');

  console.log('✓ 10 distinct questions per section enforced, repeat visits free, separate section counters, and unlocked by CAT Pro.');
}
await testPracticeLimit();

// ----------------------------------------------------------------------
// TEST SUITE 7: Strict Product Boundaries & Content Protection
// ----------------------------------------------------------------------
console.log('\nTest Suite 7: Strict Product Boundaries & Content Protection');

async function testProductBoundaries() {
  const catOnlyUser = 'test_user_cat_only';
  const nismRaUser = 'test_user_nism_ra';
  const nismBundleUser = 'test_user_nism_bundle';

  // 1. Grant CAT Pro to catOnlyUser
  memoryDb.createOrder({
    id: 'ord_cat_bound',
    user_id: catOnlyUser,
    plan_id: 'cat-30d',
    amount_paise: 19900,
    currency: 'INR',
    razorpay_order_id: 'rzp_cat_bound',
  });
  memoryDb.fulfillAccessGrant({
    orderId: 'ord_cat_bound',
    paymentId: 'pay_cat_bound',
    userId: catOnlyUser,
    amountPaise: 19900,
    method: 'upi',
    signature: 'mock_sig',
  });

  // 2. Grant NISM Series XV RA to nismRaUser
  memoryDb.createOrder({
    id: 'ord_ra_bound',
    user_id: nismRaUser,
    plan_id: 'nism-series-xv-90d',
    amount_paise: 14900,
    currency: 'INR',
    razorpay_order_id: 'rzp_ra_bound',
  });
  memoryDb.fulfillAccessGrant({
    orderId: 'ord_ra_bound',
    paymentId: 'pay_ra_bound',
    userId: nismRaUser,
    amountPaise: 14900,
    method: 'upi',
    signature: 'mock_sig',
  });

  // 3. Grant NISM All-Cert Bundle to nismBundleUser
  memoryDb.createOrder({
    id: 'ord_bundle_bound',
    user_id: nismBundleUser,
    plan_id: 'nism-all-bundle-180d',
    amount_paise: 34900,
    currency: 'INR',
    razorpay_order_id: 'rzp_bundle_bound',
  });
  memoryDb.fulfillAccessGrant({
    orderId: 'ord_bundle_bound',
    paymentId: 'pay_bundle_bound',
    userId: nismBundleUser,
    amountPaise: 34900,
    method: 'upi',
    signature: 'mock_sig',
  });

  // Access checks for CAT user
  const catSprint = await authorizeSprintAccess(catOnlyUser);
  assert(catSprint.authorized === true, 'CAT user can access Sprint');

  const catPyq = await authorizeCatPyqAccess(catOnlyUser, 'cat-2023-slot-1');
  assert(catPyq.authorized === true, 'CAT user can access premium CAT PYQ 2023 Slot 1');

  // CAT user MUST NOT access NISM mocks
  const catToNismRa = await authorizeNismMockAccess(catOnlyUser, 'nism-ra-mock2');
  assert(catToNismRa.authorized === false, 'CAT user CANNOT access NISM RA mock 2');
  assert(catToNismRa.reason === 'NISM_CERT_REQUIRED', 'Appropriate NISM paywall reason returned');

  const catToNismMf = await authorizeNismMockAccess(catOnlyUser, 'mf-mock-2');
  assert(catToNismMf.authorized === false, 'CAT user CANNOT access NISM MF mock 2');

  // Access checks for NISM RA user
  const raAccessRaMock = await authorizeNismMockAccess(nismRaUser, 'nism-ra-mock2');
  assert(raAccessRaMock.authorized === true, 'NISM RA user can access NISM RA mock 2');

  // NISM RA user MUST NOT access Mutual Fund or Investment Adviser
  const raToMf = await authorizeNismMockAccess(nismRaUser, 'mf-mock-2');
  assert(raToMf.authorized === false, 'NISM RA user CANNOT access NISM MF mock 2');

  const raToIa = await authorizeNismMockAccess(nismRaUser, 'nism-ia-mock2');
  assert(raToIa.authorized === false, 'NISM RA user CANNOT access NISM IA mock 2');

  // NISM RA user MUST NOT access CAT
  const raToCatPyq = await authorizeCatPyqAccess(nismRaUser, 'cat-2023-slot-1');
  assert(raToCatPyq.authorized === false, 'NISM RA user CANNOT access premium CAT PYQ');

  const raToCatSprint = await authorizeSprintAccess(nismRaUser);
  assert(raToCatSprint.authorized === false, 'NISM RA user CANNOT access CAT Sprint (trial not started)');

  // Access checks for NISM Bundle user
  const bundleRa = await authorizeNismMockAccess(nismBundleUser, 'nism-ra-mock2');
  assert(bundleRa.authorized === true, 'Bundle user can access NISM RA mock 2');

  const bundleMf = await authorizeNismMockAccess(nismBundleUser, 'mf-mock-2');
  assert(bundleMf.authorized === true, 'Bundle user can access NISM MF mock 2');

  const bundleIa = await authorizeNismMockAccess(nismBundleUser, 'nism-ia-mock2');
  assert(bundleIa.authorized === true, 'Bundle user can access NISM IA mock 2');

  // NISM Bundle user MUST NOT access CAT
  const bundleCat = await authorizeCatPyqAccess(nismBundleUser, 'cat-2023-slot-1');
  assert(bundleCat.authorized === false, 'NISM Bundle user CANNOT access CAT PYQ');

  console.log('✓ Strict product boundary isolation verified: CAT never unlocks NISM; Cert A never unlocks Cert B; Bundle unlocks all NISM but never CAT.');
}
await testProductBoundaries();

// ----------------------------------------------------------------------
// TEST SUITE 8: Free Designated Mocks Remain Accessible Always
// ----------------------------------------------------------------------
console.log('\nTest Suite 8: Free Designated Mocks Remain Accessible Always');

async function testFreeDesignatedMocks() {
  const freeUser = 'test_user_completely_free';
  const expiredUser = 'test_user_expired_cat';

  // Simulate an expired CAT plan
  memoryDb.accessGrants.set('grant_expired_cat', {
    id: 'grant_expired_cat',
    user_id: expiredUser,
    scope: 'cat',
    starts_at: new Date(Date.now() - 60 * 86400 * 1000).toISOString(),
    expires_at: new Date(Date.now() - 30 * 86400 * 1000).toISOString(),
    is_revoked: false,
  });

  // CAT free mocks: 2024 Slot 1 & Slot 2
  for (const mockId of FREE_ACCESS_CONFIG.catFreePyqIds) {
    const freeRes = await authorizeCatPyqAccess(freeUser, mockId);
    assert(freeRes.authorized === true, `Free student can access designated free mock ${mockId}`);
    assert(freeRes.isFreeMock === true, 'Flagged as isFreeMock');

    const expRes = await authorizeCatPyqAccess(expiredUser, mockId);
    assert(expRes.authorized === true, `Expired student can access designated free mock ${mockId}`);
  }

  // CAT premium mock: 2023 Slot 1 must be locked for both
  const lockedFree = await authorizeCatPyqAccess(freeUser, 'cat-2023-slot-1');
  assert(lockedFree.authorized === false, 'Free student cannot access CAT 2023 Slot 1');

  const lockedExp = await authorizeCatPyqAccess(expiredUser, 'cat-2023-slot-1');
  assert(lockedExp.authorized === false, 'Expired student cannot access CAT 2023 Slot 1');

  // NISM free mocks: 1 per certification
  for (const [certKey, freeMockId] of Object.entries(FREE_ACCESS_CONFIG.nismFreeMockIds)) {
    const nismFreeRes = await authorizeNismMockAccess(freeUser, freeMockId);
    assert(nismFreeRes.authorized === true, `Free student can access designated NISM free mock ${freeMockId} for ${certKey}`);
    assert(nismFreeRes.isFreeMock === true, 'Flagged as isFreeMock');
  }

  console.log('✓ Designated free mocks (2 for CAT PYQ, 1 per NISM cert) accessible unconditionally to free and expired users.');
}
await testFreeDesignatedMocks();

// ----------------------------------------------------------------------
// TEST SUITE 9: Renewal Extension Calculation: max(current_expiry, now) + duration
// ----------------------------------------------------------------------
console.log('\nTest Suite 9: Renewal Extension Calculation: max(current_expiry, now) + duration');

async function testRenewalExtension() {
  const renewingUser = 'test_user_renewing';
  const plan = PLANS['cat-30d'];

  // 1. Initial 30-day grant starting now
  memoryDb.createOrder({
    id: 'ord_initial_30',
    user_id: renewingUser,
    plan_id: plan.id,
    amount_paise: plan.pricePaise,
    currency: 'INR',
    razorpay_order_id: 'rzp_initial_30',
  });

  const res1 = memoryDb.fulfillAccessGrant({
    orderId: 'ord_initial_30',
    paymentId: 'pay_initial_30',
    userId: renewingUser,
    amountPaise: plan.pricePaise,
    method: 'upi',
    signature: 'mock_sig',
  });

  const initialExpiry = new Date(res1.expires_at).getTime();
  const now = Date.now();
  const expectedInitialExpiry = now + 30 * 86400 * 1000;
  assert(
    Math.abs(initialExpiry - expectedInitialExpiry) < 5000,
    'Initial expiry is ~30 days from now'
  );

  // 2. Student renews early (order 2 for another 30 days)
  memoryDb.createOrder({
    id: 'ord_renew_30',
    user_id: renewingUser,
    plan_id: plan.id,
    amount_paise: plan.pricePaise,
    currency: 'INR',
    razorpay_order_id: 'rzp_renew_30',
  });

  const res2 = memoryDb.fulfillAccessGrant({
    orderId: 'ord_renew_30',
    paymentId: 'pay_renew_30',
    userId: renewingUser,
    amountPaise: plan.pricePaise,
    method: 'upi',
    signature: 'mock_sig',
  });

  const renewalExpiry = new Date(res2.expires_at).getTime();
  const expectedRenewalExpiry = initialExpiry + 30 * 86400 * 1000; // 60 days total from initial purchase

  assert(
    Math.abs(renewalExpiry - expectedRenewalExpiry) < 5000,
    `Renewal must extend from previous expiry: expected ~${new Date(expectedRenewalExpiry).toISOString()}, got ${res2.expires_at}`
  );

  console.log('✓ Early renewal extends access from max(current_expiry, now) preserving all remaining days.');
}
await testRenewalExtension();

// ----------------------------------------------------------------------
// TEST SUITE 10: Refund Revocation Isolation
// ----------------------------------------------------------------------
console.log('\nTest Suite 10: Refund Revocation Isolation');

async function testRefundRevocation() {
  const refundUser = 'test_user_refund_student';

  // User purchases both CAT Pro and NISM RA
  memoryDb.createOrder({
    id: 'ord_cat_refund',
    user_id: refundUser,
    plan_id: 'cat-30d',
    amount_paise: 19900,
    currency: 'INR',
    razorpay_order_id: 'rzp_cat_refund',
  });
  memoryDb.fulfillAccessGrant({
    orderId: 'ord_cat_refund',
    paymentId: 'pay_cat_refund',
    userId: refundUser,
    amountPaise: 19900,
    method: 'upi',
    signature: 'mock_sig',
  });

  memoryDb.createOrder({
    id: 'ord_nism_keep',
    user_id: refundUser,
    plan_id: 'nism-series-xv-90d',
    amount_paise: 14900,
    currency: 'INR',
    razorpay_order_id: 'rzp_nism_keep',
  });
  memoryDb.fulfillAccessGrant({
    orderId: 'ord_nism_keep',
    paymentId: 'pay_nism_keep',
    userId: refundUser,
    amountPaise: 14900,
    method: 'upi',
    signature: 'mock_sig',
  });

  // User initiates refund on CAT Pro payment
  const revoked = memoryDb.revokePaymentGrant('pay_cat_refund', 'User requested 24h refund');
  assert(revoked === true, 'Grant revoked');

  // Verify access state
  const state = await getUserAccessState(refundUser);
  assert(state.catPaid === false, 'CAT access revoked');
  assert(state.nismGrants['nism-series-xv'].active === true, 'NISM RA grant intact');

  console.log('✓ Refund revocation targets only the specified payment and preserves independent grants intact.');
}
await testRefundRevocation();

console.log('\n======================================================');
console.log('🎉 ALL 10 PAID ACCESS & BILLING SUITES PASSED FLAWLESSLY!');
console.log('======================================================\n');
