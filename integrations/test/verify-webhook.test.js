import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { verifyWebhook } from '../src/verify-webhook.js';

const SECRET = 'test_webhook_secret';
const BODY = Buffer.from(JSON.stringify({ id: 1, title: 'Demo product' }));

function sign(body, secret = SECRET) {
  return crypto.createHmac('sha256', secret).update(body).digest('base64');
}

test('accepts a valid signature', () => {
  assert.equal(verifyWebhook(BODY, sign(BODY), SECRET), true);
});

test('accepts a string body with a valid signature', () => {
  assert.equal(verifyWebhook(BODY.toString('utf8'), sign(BODY), SECRET), true);
});

test('rejects a signature created with another secret', () => {
  assert.equal(verifyWebhook(BODY, sign(BODY, 'other_secret'), SECRET), false);
});

test('rejects a tampered body', () => {
  const tampered = Buffer.from(JSON.stringify({ id: 2, title: 'Tampered' }));
  assert.equal(verifyWebhook(tampered, sign(BODY), SECRET), false);
});

test('rejects missing inputs', () => {
  assert.equal(verifyWebhook(null, sign(BODY), SECRET), false);
  assert.equal(verifyWebhook(BODY, '', SECRET), false);
  assert.equal(verifyWebhook(BODY, sign(BODY), ''), false);
});

test('rejects malformed base64 without throwing', () => {
  assert.equal(verifyWebhook(BODY, 'not-base64!!', SECRET), false);
});

test('rejects a truncated signature without throwing', () => {
  assert.equal(verifyWebhook(BODY, sign(BODY).slice(0, 10), SECRET), false);
});
