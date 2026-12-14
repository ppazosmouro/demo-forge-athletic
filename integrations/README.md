# Shopify API Integrations — Node.js Demo

A small, production-minded Node.js service that demonstrates Shopify Admin API
access, signed webhooks and a metafield synchronization flow.

## Problem

Shopify stores often need to connect to an ERP, a PIM, a fulfillment provider or
an internal dashboard. The integration must:

- authenticate with the Admin API using least-privilege credentials;
- handle GraphQL cost throttling and HTTP 429 responses;
- verify webhook signatures and ignore duplicates;
- validate the shop domain;
- keep secrets out of source control;
- respond to Shopify quickly, even when the work is slow.

## Solution

This repository provides:

- `src/admin-graphql.js` — a typed-by-convention GraphQL client with retries,
  `THROTTLED` handling and `Retry-After` support.
- `src/rest-client.js` — a minimal REST Admin API client for legacy endpoints.
- `src/verify-webhook.js` — constant-time HMAC verification.
- `src/webhooks.js` — an Express router with raw-body verification, shop-domain
  validation and in-memory idempotency (replaceable with Redis/DB).
- `src/sync-product-metafields.js` — a CLI that writes product metafields with
  `metafieldsSet`.
- `src/register-webhooks.js` — creates webhook subscriptions through GraphQL.
- `src/server.js` — health check, protected sync endpoint and webhook route.
- Unit tests for the signature verifier.

## Features

- GraphQL Admin API with retry/backoff.
- REST Admin API client with pagination-friendly helpers.
- HMAC SHA-256 webhook verification using `crypto.timingSafeEqual`.
- Shop-domain and duplicate-delivery checks.
- Bearer-token protection for internal endpoints.
- No secrets in code; `.env.example` only.
- Zero client data; all examples are fictional.

## Technologies

- Node.js 20+ (ES modules, global `fetch`, `node:test`)
- Express 4
- Shopify Admin GraphQL API and REST Admin API
- `crypto` (HMAC, timing-safe comparison)

## Architecture

```text
Shopify Admin API
      │  GraphQL / REST
      ▼
┌─────────────────────┐        ┌──────────────────┐
│  admin-graphql.js   │◀──────▶│  sync CLI/server │
│  rest-client.js     │        └──────────────────┘
└─────────────────────┘
      ▲
      │ webhooks (HMAC)
┌─────┴───────────────┐
│  webhooks.js        │──▶ queue / ERP / PIM (demo: logs)
└─────────────────────┘
```

## Setup

```bash
npm install
cp .env.example .env
# Fill in your development store credentials
npm run dev
```

`.env`:

```dotenv
SHOPIFY_SHOP_DOMAIN=example.myshopify.com
SHOPIFY_ADMIN_ACCESS_TOKEN=shpat_replace_me
SHOPIFY_API_VERSION=2026-10
SHOPIFY_WEBHOOK_SECRET=replace_me
PORT=3000
INTERNAL_API_TOKEN=replace_me
WEBHOOK_CALLBACK_URL=https://example.com/webhooks/shopify
```

Use a development store and a custom app with the minimum scopes:

- `read_products`, `write_products` (metafield sync)
- `read_webhooks`, `write_webhooks` (subscription script)

Never commit `.env`.

## Usage

### Read the shop (GraphQL)

```bash
curl -H "Authorization: Bearer $INTERNAL_API_TOKEN" http://localhost:3000/api/shop
```

### Sync a metafield

```bash
node --env-file=.env src/sync-product-metafields.js \
  gid://shopify/Product/1234567890 \
  materials "Recycled stainless steel"
```

Or through the protected endpoint:

```bash
curl -X POST http://localhost:3000/api/products/1234567890/metafields/sync \
  -H "Authorization: Bearer $INTERNAL_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"key":"materials","value":"Recycled stainless steel","type":"single_line_text_field"}'
```

### Register webhooks

```bash
node --env-file=.env src/register-webhooks.js
```

The callback URL must be public and HTTPS. For local development, use a tunnel
and register the tunnel URL.

### Receive a webhook

Shopify sends `X-Shopify-Hmac-Sha256`, `X-Shopify-Topic`,
`X-Shopify-Shop-Domain` and `X-Shopify-Webhook-Id`. The router:

1. verifies the HMAC against the raw body;
2. rejects an unexpected shop domain;
3. ignores a repeated webhook ID;
4. parses JSON only after verification;
5. returns `200` quickly, or `500` so Shopify retries.

## Tests

```bash
npm test
```

The tests cover valid, invalid, missing and malformed signatures.

## Screenshots

Not applicable to this repository. The README includes an architecture diagram
and request examples instead.

## Team contributions

- API client and retry strategy: _to complete_
- Webhook security and idempotency: _to complete_
- Documentation and tests: _to complete_

## Results

No client metrics are included. On a real integration, measure:

- webhook success rate and retry rate;
- p95 processing time;
- duplicates ignored;
- API throttling events;
- failed metafield writes (`userErrors`).

## Security notes

- Use a custom app with least-privilege scopes.
- Store secrets in a secret manager, not in `.env` on a shared machine.
- Verify the HMAC **before** parsing or trusting the body.
- Compare signatures with a constant-time function.
- Reject webhooks from unexpected shop domains.
- Keep an idempotency store with a TTL; the in-memory map is a demo only.
- Respond within Shopify's timeout and move slow work to a queue.
- Redact tokens, customer data and payloads from logs.
- Rotate the webhook secret and access token on a schedule.

See [`docs/security.md`](./docs/security.md).

## Confidentiality

Original clean-room demo. No client store, credentials, domains, payloads or
commercial data are included. All examples use placeholder values.
