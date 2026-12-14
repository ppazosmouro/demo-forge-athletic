# Demo Data — Forge Athletic

All names, prices and copy are fictional. Do not replace them with client data.

| Product | Price | Options | Setup note |
|---------|-------|---------|------------|
| Adjustable Kettlebell | $120 | 20–40 lb | Product JSON-LD test. |
| Training Mat | $68 | Standard / Long | Responsive image test. |
| Resistance Set | $45 | Light / Medium / Heavy | Breadcrumb test. |
| Recovery Roller | $38 | Standard / Firm | Product markup test. |
| Lifting Straps | $28 | One size | Product markup test. |

## Structured data

Render the snippets from the theme layout:

```liquid
{% render 'json-ld-organization' %}
{% render 'json-ld-breadcrumb' %}
{%- if template.name == 'product' -%}
  {% render 'json-ld-product', product: product %}
{%- endif -%}
```

Validate with:

- Google Rich Results Test: product and breadcrumb.
- Schema Markup Validator: organization.
- Lighthouse SEO on the home and product pages.

## Integration service

The Node service lives in `integrations/` and is independent from the theme.
See `integrations/README.md` for setup, scopes and tests.

## Store setup

1. Create a development store with a neutral name.
2. Install a free theme (for example Dawn) or use a theme copy.
3. Copy the module files into the theme.
4. Create the fictional products or content above.
5. Preview with `shopify theme dev`.
6. Capture screenshots only after the confidentiality review.
