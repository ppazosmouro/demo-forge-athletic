# Forge Athletic — Performance, Technical SEO and Admin API Kit

> Fictional, clean-room Shopify demo. No client code, copy, assets, names,
> domains or commercial data are included. The visual system is original; only
> the interaction pattern is inspired by the reference storefront.

A technical kit for a performance brand: structured data snippets, a responsive image helper, a lazy-load utility and a supporting Node.js service that demonstrates Admin API and webhook integration patterns.

## Problem

A fitness storefront needs valid product markup, correct canonical and breadcrumb data, responsive images and a reliable way to sync product metafields from an external system. Copy-pasted SEO snippets and ad-hoc scripts tend to drift and are hard to verify.

## Solution

A documented set of drop-in snippets for organization, product and breadcrumb JSON-LD, plus a responsive image helper and a lazy-load utility. The included Node service shows authenticated GraphQL and REST calls, signed webhook verification, idempotency and a metafield sync.

## Features

- Organization, product and breadcrumb JSON-LD snippets.
- Responsive image snippet with width descriptors and sizes.
- Lazy-load utility using IntersectionObserver.
- Admin GraphQL and REST clients with environment-based auth.
- Signed webhook verification and idempotency.
- Product metafield sync example.
- Measurement, audit and before/after templates.
- Tests for the webhook signature logic.

## Technologies

- Shopify Liquid and section schema
- Online Store 2.0 blocks and JSON templates (where applicable)
- CSS custom properties, Grid and Flexbox
- Vanilla JavaScript and Web Components
- Shopify Cart AJAX API (product and bundle demos)
- Shopify Admin GraphQL and REST APIs, signed webhooks (integration kit)
- Shopify CLI and Theme Check

## Repository contents

```text
demo-forge-athletic/
├─ .gitignore
├─ .theme-check.yml
├─ LICENSE
├─ assets/lazy-load.js
├─ docs/audit-template.md
├─ docs/before-after-template.md
├─ docs/demo-data.md
├─ docs/json-ld-examples.md
├─ docs/measurement-guide.md
├─ docs/screenshots/README.md
├─ integrations/.env.example
├─ integrations/.gitignore
├─ integrations/README.md
├─ integrations/docs/security.md
├─ integrations/package-lock.json
├─ integrations/package.json
├─ integrations/src/admin-graphql.js
├─ integrations/src/auth.js
├─ integrations/src/register-webhooks.js
├─ integrations/src/rest-client.js
├─ integrations/src/server.js
├─ integrations/src/sync-product-metafields.js
├─ integrations/src/verify-webhook.js
├─ integrations/src/webhooks.js
├─ integrations/test/verify-webhook.test.js
├─ locales/en.default.json
├─ snippets/json-ld-breadcrumb.liquid
├─ snippets/json-ld-organization.liquid
├─ snippets/json-ld-product.liquid
├─ snippets/responsive-image.liquid
```

## Installation

1. Copy `snippets/` and `assets/lazy-load.js` into your theme.
2. Render the structured-data snippets from `layout/theme.liquid`:
   ```liquid
   {% render 'json-ld-organization' %}
   {% render 'json-ld-breadcrumb' %}
   {%- if template.name == 'product' -%}
     {% render 'json-ld-product', product: product %}
   {%- endif -%}
   ```
3. Use `snippets/responsive-image.liquid` where the theme renders large images.
4. Load `assets/lazy-load.js` with `defer`, or import the observer into the theme bundle.
5. The Node service in `integrations/` is independent from the theme; see `integrations/README.md`.

## Demo content

| Product | Price | Options | Setup note |
|---------|-------|---------|------------|
| Adjustable Kettlebell | $120 | 20–40 lb | Product JSON-LD test. |
| Training Mat | $68 | Standard / Long | Responsive image test. |
| Resistance Set | $45 | Light / Medium / Heavy | Breadcrumb test. |
| Recovery Roller | $38 | Standard / Firm | Product markup test. |
| Lifting Straps | $28 | One size | Product markup test. |

- Create the products and a collection so the breadcrumb and product snippets have data.
- Render the snippets from the theme layout or a section; see `docs/json-ld-examples.md`.
- Validate with the Rich Results Test and the Schema Markup Validator.
- For the integration service, copy `.env.example` to `.env` and use a development store custom app.

See [`docs/demo-data.md`](./docs/demo-data.md) for the complete setup.

## Testing on a real development store

```bash
# 1. Authenticate the Shopify CLI
shopify auth login

# 2. Create or choose a development store, then pull a theme
shopify theme pull --store your-store.myshopify.com --path ./theme

# 3. Copy this repository's sections, assets, snippets, blocks and templates
#    into ./theme, then preview:
shopify theme dev --store your-store.myshopify.com --path ./theme

# 4. Validate the theme
shopify theme check --path ./theme
```

The repository itself is a module, not a complete theme, so `shopify theme dev`
must run against a theme checkout that contains a layout and templates.
`shopify theme check` can run in the repository directly.

## Live preview

[Open the JSON-LD product page preview on the development store](https://test-dev-fbkmpaiv.myshopify.com/products/chamomile-blend?preview_theme_id=146251513919) — the storefront is password-protected; request access to view the preview. The JSON-LD snippets are injected in the preview theme's layout only.

---

## Screenshots

Capture on the neutral development store. Do not show client names, domains,
accounts or customer data.

| State | What to show | Status |
|-------|--------------|--------|
| Rich Results, product | Valid product markup | pending |
| Rich Results, breadcrumb | Valid breadcrumb trail | pending |
| Lighthouse SEO | Score and audit list | pending |
| Integration tests | Webhook test output | pending |

The full capture and privacy checklist is in
[`docs/screenshots/README.md`](./docs/screenshots/README.md).

## Team contributions

- Liquid and schema: _to complete_
- CSS and responsive implementation: _to complete_
- JavaScript and interaction: _to complete_
- Accessibility and QA: _to complete_
- Documentation and demo data: _to complete_

## Results

No client metrics are claimed. Measure this module on a neutral development
store and record the URL, date, device profile and commit:

- Lighthouse SEO and Performance scores.
- LCP, CLS and INP on mobile and desktop.
- Rich Results Test validity.
- Webhook signature test pass rate.

## Accessibility notes

- Structured data does not replace visible content.
- Responsive images keep explicit dimensions to avoid layout shift.
- Lazy loading is skipped for the first viewport image.

## Confidentiality

- No client names, domains, logos, product photos, copy or commercial data.
- No client theme code or configuration.
- No customer, order or analytics data.
- All brands, products, prices and testimonials are fictional.

## License

MIT. See [`LICENSE`](./LICENSE).
