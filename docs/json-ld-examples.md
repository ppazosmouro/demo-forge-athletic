# JSON-LD Examples

These examples show the expected output shape using fictional data. Validate the
real output with the Rich Results Test and the Schema Markup Validator.

## Product

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": "https://example.com/products/sample-bottle#product",
  "name": "Sample Bottle",
  "url": "https://example.com/products/sample-bottle",
  "description": "A fictional stainless steel bottle used for demo purposes.",
  "image": [
    "https://cdn.shopify.com/s/files/example/sample-bottle-1200.jpg"
  ],
  "sku": "DEMO-BTL-01",
  "brand": {
    "@type": "Brand",
    "name": "Example Goods"
  },
  "category": "Drinkware",
  "offers": {
    "@type": "Offer",
    "url": "https://example.com/products/sample-bottle?variant=123456789",
    "priceCurrency": "USD",
    "price": 32.0,
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition",
    "seller": {
      "@type": "Organization",
      "name": "Example Goods"
    }
  }
}
```

Notes:

- `price` is a number, not a string.
- `availability` uses a schema.org URL.
- Do not add `aggregateRating` unless real, visible reviews exist.
- Use the selected or first available variant; do not mix currencies.

## BreadcrumbList

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://example.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Drinkware",
      "item": "https://example.com/collections/drinkware"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Sample Bottle",
      "item": "https://example.com/products/sample-bottle"
    }
  ]
}
```

## Organization

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://example.com/#organization",
  "name": "Example Goods",
  "url": "https://example.com",
  "logo": "https://cdn.shopify.com/s/files/example/logo-512.png",
  "sameAs": [
    "https://www.instagram.com/example",
    "https://www.linkedin.com/company/example"
  ]
}
```

## Common mistakes

| Mistake | Consequence |
|---------|-------------|
| Price as `"32.00"` string | Invalid offer |
| Missing `priceCurrency` | Invalid offer |
| `availability: "in stock"` | Invalid enum |
| Breadcrumb positions `1, 3, 4` | Invalid sequence |
| Rating markup without visible reviews | Policy violation |
| Duplicate `Product` blocks | Conflicting entities |
