import {
  isGrantActive,
  calculateEntitlementsFromGrants,
  type AccessGrantRecord
} from '../services/billingService.ts';
import { getUserAccessState } from '../../server/lib/accessControl.js';
import { memoryDb } from '../../server/lib/db.js';

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

console.log('=== RUNNING SVEST CAT PREMIUM ACCESS DETECTION VERIFICATION TESTS ===\n');

// ----------------------------------------------------------------------
// TEST 1: isGrantActive accurately validates grant rules
// ----------------------------------------------------------------------
console.log('Test 1: Grant validation rules (starts_at, expires_at, is_revoked)');
const now = new Date('2026-11-14T12:00:00Z');

// Active grant expiring in 2099
const activeGrant: AccessGrantRecord = {
  scope: 'cat',
  starts_at: '2026-01-01T00:00:00Z',
  expires_at: '2099-12-31T23:59:59Z',
  is_revoked: false
};
assert(isGrantActive(activeGrant, now) === true, 'Active grant expiring in 2099 must be active');

// Non-expiring grant (null expires_at)
const nonExpiringGrant: AccessGrantRecord = {
  scope: 'cat',
  starts_at: '2026-01-01T00:00:00Z',
  expires_at: null,
  is_revoked: false
};
assert(isGrantActive(nonExpiringGrant, now) === true, 'Non-expiring grant with null expires_at must be active');

// Expired grant (expires_at in past)
const expiredGrant: AccessGrantRecord = {
  scope: 'cat',
  starts_at: '2026-01-01T00:00:00Z',
  expires_at: '2026-11-01T00:00:00Z',
  is_revoked: false
};
assert(isGrantActive(expiredGrant, now) === false, 'Expired grant must not be active');

// Revoked grant
const revokedGrant: AccessGrantRecord = {
  scope: 'cat',
  starts_at: '2026-01-01T00:00:00Z',
  expires_at: '2099-12-31T23:59:59Z',
  is_revoked: true,
  revoked_reason: 'refunded'
};
assert(isGrantActive(revokedGrant, now) === false, 'Revoked grant must not be active');

// Future-dated grant
const futureGrant: AccessGrantRecord = {
  scope: 'cat',
  starts_at: '2026-12-01T00:00:00Z',
  expires_at: '2099-12-31T23:59:59Z',
  is_revoked: false
};
assert(isGrantActive(futureGrant, now) === false, 'Future-dated grant must not be active yet');
console.log('✓ Grant validation rules passed.');

// ----------------------------------------------------------------------
// TEST 2: User Account Entitlement Detection (Verified DB scenario)
// ----------------------------------------------------------------------
console.log('\nTest 2: Entitlement detection for account with CAT + NISM bundle grants');
const userGrants: AccessGrantRecord[] = [
  {
    id: 'grant-cat-1',
    user_id: '3c894769-dbec-4b9d-97b4-3b8c95d77cd2',
    scope: 'cat',
    starts_at: '2026-10-01T00:00:00Z',
    expires_at: '2099-12-31T23:59:59Z',
    is_revoked: false
  },
  {
    id: 'grant-nism-bundle-1',
    user_id: '3c894769-dbec-4b9d-97b4-3b8c95d77cd2',
    scope: 'nism-all-bundle',
    starts_at: '2026-10-01T00:00:00Z',
    expires_at: '2099-12-31T23:59:59Z',
    is_revoked: false
  }
];

const userEntitlements = calculateEntitlementsFromGrants(userGrants, now);
assert(userEntitlements.catPaid === true, 'catPaid must be TRUE for active CAT grant');
assert(userEntitlements.catExpiry === '2099-12-31T23:59:59Z', 'catExpiry matches grant expires_at');
assert(userEntitlements.nismBundleActive === true, 'nismBundleActive must be TRUE');
assert(userEntitlements.nismBundleExpiry === '2099-12-31T23:59:59Z', 'nismBundleExpiry matches grant');
assert(userEntitlements.nismGrants['nism-series-xv'].active === true, 'Series XV active via bundle');
assert(userEntitlements.nismGrants['nism-series-xv'].viaBundle === true, 'Series XV viaBundle is true');
assert(userEntitlements.nismGrants['nism-series-va'].active === true, 'Series V-A active via bundle');
assert(userEntitlements.nismGrants['nism-series-va'].viaBundle === true, 'Series V-A viaBundle is true');
assert(userEntitlements.nismGrants['nism-series-xa'].active === true, 'Series X-A active via bundle');
assert(userEntitlements.nismGrants['nism-series-xa'].viaBundle === true, 'Series X-A viaBundle is true');
console.log('✓ Account with CAT and NISM bundle grants unlocks all features correctly.');

// ----------------------------------------------------------------------
// TEST 3: Isolation: CAT grant alone does NOT unlock NISM
// ----------------------------------------------------------------------
console.log('\nTest 3: Cross-product boundary isolation');
const catOnlyGrants: AccessGrantRecord[] = [
  {
    id: 'grant-cat-only',
    scope: 'cat',
    starts_at: '2026-10-01T00:00:00Z',
    expires_at: '2099-12-31T23:59:59Z',
    is_revoked: false
  }
];

const catOnlyEntitlements = calculateEntitlementsFromGrants(catOnlyGrants, now);
assert(catOnlyEntitlements.catPaid === true, 'catPaid is true');
assert(catOnlyEntitlements.nismBundleActive === false, 'CAT grant does NOT unlock NISM bundle');
assert(catOnlyEntitlements.nismGrants['nism-series-xv'].active === false, 'CAT grant does NOT unlock Series XV');
assert(catOnlyEntitlements.nismGrants['nism-series-va'].active === false, 'CAT grant does NOT unlock Series V-A');
assert(catOnlyEntitlements.nismGrants['nism-series-xa'].active === false, 'CAT grant does NOT unlock Series X-A');

// NISM bundle grant alone does NOT unlock CAT
const nismOnlyGrants: AccessGrantRecord[] = [
  {
    id: 'grant-nism-only',
    scope: 'nism-all-bundle',
    starts_at: '2026-10-01T00:00:00Z',
    expires_at: '2099-12-31T23:59:59Z',
    is_revoked: false
  }
];
const nismOnlyEntitlements = calculateEntitlementsFromGrants(nismOnlyGrants, now);
assert(nismOnlyEntitlements.catPaid === false, 'NISM bundle does NOT unlock CAT');
assert(nismOnlyEntitlements.catExpiry === null, 'catExpiry is null');
assert(nismOnlyEntitlements.nismBundleActive === true, 'NISM bundle is active');
console.log('✓ Product boundaries strictly isolated between CAT and NISM.');

// ----------------------------------------------------------------------
// TEST 4: Single NISM certification unlocks ONLY that certification
// ----------------------------------------------------------------------
console.log('\nTest 4: Single NISM certification unlocks only targeted certification');
const singleNismGrant: AccessGrantRecord[] = [
  {
    id: 'grant-ra-only',
    scope: 'nism-series-xv',
    starts_at: '2026-10-01T00:00:00Z',
    expires_at: '2027-01-01T00:00:00Z',
    is_revoked: false
  }
];
const singleEntitlements = calculateEntitlementsFromGrants(singleNismGrant, now);
assert(singleEntitlements.catPaid === false, 'CAT remains locked');
assert(singleEntitlements.nismBundleActive === false, 'Bundle remains inactive');
assert(singleEntitlements.nismGrants['nism-series-xv'].active === true, 'Series XV unlocked');
assert(singleEntitlements.nismGrants['nism-series-xv'].viaBundle === false, 'Series XV not via bundle');
assert(singleEntitlements.nismGrants['nism-series-va'].active === false, 'Series V-A locked');
assert(singleEntitlements.nismGrants['nism-series-xa'].active === false, 'Series X-A locked');
console.log('✓ Individual NISM certification grant unlocks only that specific certification.');

// ----------------------------------------------------------------------
// TEST 5: Free-tier user without grants has all paid features locked
// ----------------------------------------------------------------------
console.log('\nTest 5: Free-tier accounts have all paid access locked');
const freeEntitlements = calculateEntitlementsFromGrants([], now);
assert(freeEntitlements.catPaid === false, 'catPaid is false for empty grants');
assert(freeEntitlements.catExpiry === null, 'catExpiry is null');
assert(freeEntitlements.nismBundleActive === false, 'nismBundleActive is false');
assert(freeEntitlements.nismGrants['nism-series-xv'].active === false, 'Series XV locked');
assert(freeEntitlements.nismGrants['nism-series-va'].active === false, 'Series V-A locked');
assert(freeEntitlements.nismGrants['nism-series-xa'].active === false, 'Series X-A locked');
console.log('✓ Free-tier account restrictions preserved.');

// ----------------------------------------------------------------------
// TEST 6: Server getUserAccessState integration
// ----------------------------------------------------------------------
console.log('\nTest 6: Server-side getUserAccessState with active memory grant');
const serverTestUser = 'test_user_verified_cat';
memoryDb.accessGrants.set('grant_srv_cat', {
  id: 'grant_srv_cat',
  user_id: serverTestUser,
  scope: 'cat',
  payment_id: 'pay_srv_1',
  starts_at: '2026-10-01T00:00:00Z',
  expires_at: '2099-12-31T23:59:59Z',
  is_revoked: false,
  created_at: '2026-10-01T00:00:00Z',
  updated_at: '2026-10-01T00:00:00Z'
});
memoryDb.accessGrants.set('grant_srv_bundle', {
  id: 'grant_srv_bundle',
  user_id: serverTestUser,
  scope: 'nism-all-bundle',
  payment_id: 'pay_srv_2',
  starts_at: '2026-10-01T00:00:00Z',
  expires_at: '2099-12-31T23:59:59Z',
  is_revoked: false,
  created_at: '2026-10-01T00:00:00Z',
  updated_at: '2026-10-01T00:00:00Z'
});

const serverState = await getUserAccessState(serverTestUser);
assert(serverState.authenticated === true, 'Server state authenticated');
assert(serverState.catPaid === true, 'Server state catPaid is TRUE');
assert(serverState.catExpiry === '2099-12-31T23:59:59Z', 'Server state catExpiry matches 2099');
assert(serverState.nismBundleActive === true, 'Server state nismBundleActive is TRUE');
assert(serverState.nismGrants['nism-series-xv'].active === true, 'Server series xv active');
assert(serverState.nismGrants['nism-series-va'].active === true, 'Server series va active');
assert(serverState.nismGrants['nism-series-xa'].active === true, 'Server series xa active');
console.log('✓ Server-side access state properly detects CAT and NISM bundle grants.');

console.log('\n======================================================');
console.log('🎉 ALL CAT & NISM ENTITLEMENT DETECTION TESTS PASSED!');
console.log('======================================================\n');
