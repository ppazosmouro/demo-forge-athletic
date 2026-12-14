import express from 'express';
import { verifyWebhook } from './verify-webhook.js';

/**
 * Demo idempotency store. Replace with Redis or a database in production.
 * The map is bounded so a long-running process cannot grow without limit.
 */
const SEEN_LIMIT = 1000;
const seen = new Map();

function isDuplicate(webhookId) {
  if (!webhookId) return false;
  if (seen.has(webhookId)) return true;

  seen.set(webhookId, Date.now());

  if (seen.size > SEEN_LIMIT) {
    const oldest = seen.keys().next().value;
    seen.delete(oldest);
  }

  return false;
}

/**
 * @param {{ secret?: string, shopDomain?: string }} options
 * @returns {import('express').Router}
 */
export function createWebhookRouter({
  secret = process.env.SHOPIFY_WEBHOOK_SECRET,
  shopDomain = process.env.SHOPIFY_SHOP_DOMAIN,
} = {}) {
  const router = express.Router();

  router.post(
    '/webhooks/shopify',
    express.raw({ type: 'application/json', limit: '2mb' }),
    async (req, res) => {
      const hmac = req.get('x-shopify-hmac-sha256');

      if (!verifyWebhook(req.body, hmac, secret)) {
        return res.status(401).send('Invalid signature');
      }

      const incomingDomain = req.get('x-shopify-shop-domain');
      if (shopDomain && incomingDomain && incomingDomain !== shopDomain) {
        return res.status(401).send('Unexpected shop');
      }

      const webhookId = req.get('x-shopify-webhook-id');
      if (isDuplicate(webhookId)) {
        return res.status(200).send('Duplicate ignored');
      }

      const topic = req.get('x-shopify-topic') || 'unknown';

      let payload;
      try {
        payload = JSON.parse(req.body.toString('utf8'));
      } catch {
        return res.status(400).send('Invalid JSON');
      }

      try {
        await handleTopic(topic, payload);
        return res.status(200).send('OK');
      } catch (error) {
        // Returning 500 lets Shopify retry the delivery.
        console.error(`[webhook] ${topic} failed`, error);
        return res.status(500).send('Processing failed');
      }
    }
  );

  return router;
}

/**
 * Demo handlers. In production, enqueue the payload and process it
 * asynchronously so the response stays within Shopify's timeout.
 */
async function handleTopic(topic, payload) {
  switch (topic) {
    case 'products/update':
      console.log('[webhook] product updated', {
        id: payload.id,
        handle: payload.handle,
      });
      break;

    case 'orders/create':
      console.log('[webhook] order created', {
        id: payload.id,
        currency: payload.currency,
        lineItems: Array.isArray(payload.line_items) ? payload.line_items.length : 0,
      });
      break;

    case 'app/uninstalled':
      console.log('[webhook] app uninstalled', {
        domain: payload.domain,
      });
      break;

    default:
      console.log('[webhook] unhandled topic', topic);
  }
}
