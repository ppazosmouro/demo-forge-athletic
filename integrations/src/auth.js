import crypto from 'node:crypto';

/**
 * Constant-time comparison for internal bearer tokens.
 *
 * @param {string} provided
 * @param {string} expected
 * @returns {boolean}
 */
export function safeEqual(provided, expected) {
  if (!provided || !expected) return false;

  const providedBuffer = Buffer.from(String(provided));
  const expectedBuffer = Buffer.from(String(expected));

  if (providedBuffer.length !== expectedBuffer.length) return false;

  return crypto.timingSafeEqual(providedBuffer, expectedBuffer);
}
