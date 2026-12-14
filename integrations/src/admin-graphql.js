import { setTimeout as sleep } from 'node:timers/promises';

const SHOP_DOMAIN = process.env.SHOPIFY_SHOP_DOMAIN;
const ACCESS_TOKEN = process.env.SHOPIFY_ADMIN_ACCESS_TOKEN;
const API_VERSION = process.env.SHOPIFY_API_VERSION || '2026-10';

/**
 * Execute an Admin GraphQL query with retries for throttling.
 *
 * @param {string} query
 * @param {Record<string, unknown>} variables
 * @param {{ tries?: number }} options
 * @returns {Promise<Record<string, unknown>>}
 */
export async function adminGraphQL(query, variables = {}, { tries = 3 } = {}) {
  if (!SHOP_DOMAIN || !ACCESS_TOKEN) {
    throw new Error('Missing SHOPIFY_SHOP_DOMAIN or SHOPIFY_ADMIN_ACCESS_TOKEN.');
  }

  const endpoint = `https://${SHOP_DOMAIN}/admin/api/${API_VERSION}/graphql.json`;

  for (let attempt = 1; attempt <= tries; attempt += 1) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': ACCESS_TOKEN,
      },
      body: JSON.stringify({ query, variables }),
    });

    if (response.status === 429) {
      const retryAfter = Math.min(Number(response.headers.get('retry-after') || 2), 10);
      await sleep(retryAfter * 1000);
      continue;
    }

    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(
        `Shopify Admin API ${response.status}: ${JSON.stringify(payload)}`
      );
    }

    const throttled = payload?.errors?.some(
      (error) => error?.extensions?.code === 'THROTTLED'
    );

    if (throttled) {
      await sleep(1000 * attempt);
      continue;
    }

    if (payload?.errors?.length) {
      throw new Error(`GraphQL errors: ${JSON.stringify(payload.errors)}`);
    }

    return payload.data;
  }

  throw new Error('Shopify Admin API retries exhausted.');
}

export async function getShop() {
  const data = await adminGraphQL(`
    #graphql
    query Shop {
      shop {
        name
        myshopifyDomain
        currencyCode
        primaryDomain {
          url
        }
      }
    }
  `);

  return data.shop;
}

export async function findProductByHandle(handle) {
  const data = await adminGraphQL(
    `
      #graphql
      query ProductByHandle($handle: String!) {
        productByHandle(handle: $handle) {
          id
          title
          handle
          status
        }
      }
    `,
    { handle }
  );

  return data.productByHandle;
}

export function toProductGid(idOrGid) {
  if (String(idOrGid).startsWith('gid://')) return String(idOrGid);
  return `gid://shopify/Product/${idOrGid}`;
}

export async function setProductMetafields(productId, metafields) {
  const data = await adminGraphQL(
    `
      #graphql
      mutation MetafieldsSet($metafields: [MetafieldsSetInput!]!) {
        metafieldsSet(metafields: $metafields) {
          metafields {
            id
            namespace
            key
            type
            value
          }
          userErrors {
            field
            message
            code
          }
        }
      }
    `,
    {
      metafields: metafields.map((metafield) => ({
        ownerId: toProductGid(productId),
        ...metafield,
      })),
    }
  );

  const result = data.metafieldsSet;

  if (result.userErrors.length > 0) {
    throw new Error(`metafieldsSet failed: ${JSON.stringify(result.userErrors)}`);
  }

  return result.metafields;
}
