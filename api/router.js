import url from 'url';
import plansHandler from './plans.js';
import accessHandler from './access.js';
import createOrderHandler from './create-order.js';
import verifyPaymentHandler from './verify-payment.js';
import razorpayWebhookHandler from './razorpay-webhook.js';
import trialStartHandler from './trial/start.js';
import accountHandler from './account.js';
import contentMockHandler from './content/mock.js';
import contentSubmitMockHandler from './content/submit-mock.js';
import contentPracticeHandler from './content/practice.js';
import contentSprintHandler from './content/sprint.js';
import keepAliveHandler from './keep-alive.js';

const routes = {
  '/api/plans': plansHandler,
  '/api/access': accessHandler,
  '/api/create-order': createOrderHandler,
  '/api/verify-payment': verifyPaymentHandler,
  '/api/razorpay-webhook': razorpayWebhookHandler,
  '/api/trial/start': trialStartHandler,
  '/api/account': accountHandler,
  '/api/content/mock': contentMockHandler,
  '/api/content/submit-mock': contentSubmitMockHandler,
  '/api/content/practice': contentPracticeHandler,
  '/api/content/sprint': contentSprintHandler,
  '/api/keep-alive': keepAliveHandler
};

/**
 * Dispatches an incoming HTTP request to the corresponding serverless function handler.
 */
export async function handleApiRequest(req, res) {
  const parsedUrl = new URL(req.url, 'http://localhost');
  const pathname = parsedUrl.pathname;
  const handler = routes[pathname];

  if (!handler) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: false, error: `Endpoint not found: ${pathname}` }));
    return;
  }

  // Attach query object
  req.query = Object.fromEntries(parsedUrl.searchParams.entries());

  // Standardize res.status().json()
  if (!res.status) {
    res.status = function (statusCode) {
      this.statusCode = statusCode;
      return this;
    };
  }
  if (!res.json) {
    res.json = function (data) {
      this.setHeader('Content-Type', 'application/json');
      this.end(JSON.stringify(data));
      return this;
    };
  }

  // Parse body if not parsed
  if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH') {
    if (req.body === undefined) {
      const chunks = [];
      for await (const chunk of req) {
        chunks.push(chunk);
      }
      const rawBody = Buffer.concat(chunks).toString('utf8');
      try {
        req.body = rawBody ? JSON.parse(rawBody) : {};
      } catch {
        req.body = rawBody;
      }
    }
  }

  try {
    await handler(req, res);
  } catch (err) {
    console.error(`[API error on ${pathname}]:`, err);
    if (!res.writableEnded) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ ok: false, error: err.message || 'Internal server error' }));
    }
  }
}
