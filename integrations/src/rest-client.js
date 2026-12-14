import { setTimeout as sleep } from 'node:timers/promises';

const SHOP_DOMAIN = process.env.SHOPIFY_SHOP_DOMAIN;
const ACCESS_TOKEN = process.env.SHOPIFY_ADMIN_ACCESS_TOKEN;
const API_VERSION = process.env.SHOPIFY_API_VERSION || '2026-10';

/**
 * Minimal REST Admin API client. Prefer GraphQL for new integrations; REST is
 * included here for legacy endpoints and for comparison.
 *
 * @param {string} path Example: `/products/123.json`
 * @param {{ method?: string, body?: Record<string, unknown>, tries?: number }} options
 */
export async function restRequest(path, { method = 'GET', body, tries = 3 } = {}) {
  if (!SHOP_DOMAIN || !ACCESS_TOKEN) {
    throw new Error('Missing SHOPIFY_SHOP_DOMAIN or SHOPIFY_ADMIN_ACCESS_TOKEN.');
  }

  const endpoint = `https://${SHOP_DOMAIN}/admin/api/${API_VERSION}${path}`;

  for (let attempt = 1; attempt <= tries; attempt += 1) {
    const response = await fetch(endpoint, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': ACCESS_TOKEN,
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (response.status === 429) {
      const retryAfter = Math.min(Number(response.headers.get('retry-after') || 2), 10);
      await sleep(retryAfter * 1000);
      continue;
    }

    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(`Shopify REST API ${response.status}: ${JSON.stringify(payload)}`);
    }

    return payload;
  }

  throw new Error('Shopify REST API retries exhausted.');
}

export async function getProductRest(productId) {
  const data = await restRequest(`/products/${productId}.json`);
  return data.product;
}

export async function updateProductRest(productId, product) {
  const data = await restRequest(`/products/${productId}.json`, {
    method: 'PUT',
    body: { product },
  });
  return data.product;
}
