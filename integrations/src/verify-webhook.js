import crypto from 'node:crypto';

/**
 * Verify a Shopify webhook signature using constant-time comparison.
 *
 * @param {Buffer|string} rawBody
 * @param {string} hmacHeader Value of X-Shopify-Hmac-Sha256
 * @param {string} secret Webhook signing secret
 * @returns {boolean}
 */
export function verifyWebhook(rawBody, hmacHeader, secret) {
  if (!rawBody || !hmacHeader || !secret) return false;

  const body = Buffer.isBuffer(rawBody) ? rawBody : Buffer.from(rawBody);
  const digest = crypto.createHmac('sha256', secret).update(body).digest();

  let provided;
  try {
    provided = Buffer.from(hmacHeader, 'base64');
  } catch {
    return false;
  }

  if (digest.length !== provided.length) return false;

  return crypto.timingSafeEqual(digest, provided);
}
