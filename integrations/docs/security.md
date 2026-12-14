# Security Notes

## Credentials

- Use a Shopify custom app, not a legacy private app.
- Request only the scopes you need (`read_products`, `write_products`,
  `read_webhooks`, `write_webhooks`, …).
- Store the Admin API token and webhook secret in a secret manager.
- Never commit `.env`, logs, HAR files or screenshots that contain tokens.
- Rotate tokens and secrets on a schedule and after any suspected leak.

## Webhook verification

Shopify signs the raw request body with the app's client secret (or the webhook
signing secret shown in admin). Verify:

1. the `X-Shopify-Hmac-Sha256` header;
2. the `X-Shopify-Shop-Domain`;
3. the `X-Shopify-Topic` against an allowlist;
4. the `X-Shopify-Webhook-Id` for idempotency.

Use the raw bytes, not a re-serialized JSON object. Parse only after the signature
is valid. Compare with a constant-time function.

## Replay and duplicates

Shopify can deliver the same webhook more than once. Keep an idempotency store
keyed by `X-Shopify-Webhook-Id` with a TTL. The demo uses a bounded in-memory map;
production should use Redis or a database shared by all instances.

## Response time

Respond with `2xx` quickly. Move slow work (ERP calls, PDF generation, emails) to a
queue. Return `5xx` only when you want Shopify to retry; a `4xx` is treated as a
permanent failure.

## Logging

- Log webhook IDs, topics and shop domains.
- Do not log access tokens, customer emails, addresses, phone numbers or full
  payloads.
- Redact `Authorization` and `X-Shopify-Access-Token` headers.
- Keep an audit trail for metafield writes.

## API throttling

The GraphQL Admin API uses a calculated cost. Handle:

- HTTP `429` with `Retry-After`;
- GraphQL `errors[].extensions.code === "THROTTLED"`;
- exponential backoff with a maximum number of attempts.

For bulk jobs, use bulk operations instead of looping single mutations.

## Multi-store considerations

If the integration serves several stores, never use a single global token. Store
credentials per shop, encrypt them at rest, and verify the shop domain on every
request and webhook.
