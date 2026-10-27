import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
async function loadModule(path, dependencies) {
  const context = vm.createContext({ Buffer, AbortSignal, console, Date });
  const module = new vm.SourceTextModule(await fs.readFile(new URL(path, root), 'utf8'), { context });
  await module.link(async name => {
    const values = dependencies[name];
    const stub = new vm.SyntheticModule(Object.keys(values), function () {
      for (const [key, value] of Object.entries(values)) this.setExport(key, value);
    }, { context });
    return stub;
  });
  return { module, context };
}

test('missing credentials never create simulated orders; real API errors propagate', async () => {
  let env = { razorpayKeyId: 'rzp_test_svest_demo', razorpayKeySecret: 'secret_test_svest_demo' };
  const { module, context } = await loadModule('server/lib/razorpay.js', {
    crypto: { default: {} },
    './config.js': { getServerEnv: () => env }
  });
  let calls = 0;
  context.fetch = async () => {
    calls++;
    return { ok: true, json: async () => ({ id: 'order_Real123', amount: 14900, currency: 'INR' }) };
  };
  await module.evaluate();
  const create = module.namespace.createRazorpayOrder;
  const args = { amountPaise: 14900 };
  await assert.rejects(create(args), /not configured/);
  assert.equal(calls, 0);
  env = { razorpayKeyId: 'rzp_test_Valid123', razorpayKeySecret: '' };
  await assert.rejects(create(args), /not configured/);
  env.razorpayKeySecret = 'test-secret';
  const order = await create(args);
  assert.equal(order.keyId, env.razorpayKeyId);
  assert.equal(order.id, 'order_Real123');
  context.fetch = async () => ({ ok: false, json: async () => ({ error: { description: 'Authentication failed' } }) });
  await assert.rejects(create(args), /Authentication failed/);
  context.fetch = async () => ({ ok: true, json: async () => ({ id: 'order_test_fake', amount: 14900, currency: 'INR' }) });
  await assert.rejects(create(args), /invalid payment order/);
});

test('new and reused orders carry matching keys; rotated and legacy orders are not reused', async () => {
  let keyId = 'rzp_test_First123';
  let orders = [];
  let calls = 0;
  let configured = true;
  const plan = { id: 'nism', name: 'NISM', pricePaise: 14900, priceRupees: 149, durationDays: 90 };
  const { module } = await loadModule('api/create-order.js', {
    '../server/lib/config.js': { PLANS: { nism: plan } },
    '../server/lib/accessControl.js': { getAuthenticatedUser: async () => ({ id: 'user-123' }) },
    '../server/lib/razorpay.js': {
      getCheckoutCredentials: () => { if (!configured) throw new Error('not configured'); return { keyId }; },
      createRazorpayOrder: async () => ({ id: 'order_Real' + ++calls, amount: 14900, currency: 'INR', keyId })
    },
    '../server/lib/db.js': { memoryDb: {
      getUserOrders: () => orders,
      createOrder: o => orders.push({ ...o, status: 'created', created_at: new Date().toISOString() }),
      addAuditLog: () => {}
    } }
  });
  await module.evaluate();
  const request = async () => {
    const response = { statusCode: 200, status(code) { this.statusCode = code; return this; }, json(body) { this.body = body; return this; } };
    await module.namespace.default({ method: 'POST', body: { planId: 'nism' } }, response);
    return response;
  };
  const first = await request();
  assert.equal(first.body.keyId, keyId);
  const retry = await request();
  assert.equal(retry.body.reused, true);
  assert.equal(retry.body.keyId, keyId);
  assert.equal(calls, 1);
  keyId = 'rzp_test_Second123';
  const rotated = await request();
  assert.equal(rotated.body.reused, false);
  assert.equal(rotated.body.keyId, keyId);
  orders = [{ id: 'order_test_fake', plan_id: 'nism', status: 'created', created_at: new Date().toISOString() }];
  assert.equal((await request()).body.reused, false);
  configured = false;
  assert.equal((await request()).statusCode, 503);
});
