# Performance Measurement Guide

## Choose the right data source

| Source | Type | Use it for |
|--------|------|------------|
| PageSpeed Insights (PSI) | Lab + field | Quick public report; field data comes from CrUX when available |
| Lighthouse (local) | Lab | Reproducible before/after on the same machine and profile |
| Chrome UX Report (CrUX) | Field | Real-user Core Web Vitals over 28 days |
| WebPageTest | Lab | Filmstrip, request waterfall, throttled device tests |
| Shopify Web Performance dashboard | Field | Store-level trends (where available) |

Do not compare a lab score with field data. Label every number with its source.

## Core Web Vitals thresholds

| Metric | Good | Needs improvement | Poor |
|--------|------|-------------------|------|
| LCP | ≤ 2.5 s | 2.5–4.0 s | > 4.0 s |
| INP | ≤ 200 ms | 200–500 ms | > 500 ms |
| CLS | ≤ 0.1 | 0.1–0.25 | > 0.25 |

## How to capture a fair before/after

1. Use the same URL, device profile and network throttling.
2. Run at least three times and keep the median.
3. Record the date, Lighthouse version and browser version.
4. Disable browser extensions and use a clean profile.
5. Test logged out, without personalization or A/B tests.
6. For field data, wait for the CrUX window and compare the same period length.
7. Save the JSON report next to the screenshot.

## Common Shopify wins

- Identify the LCP element and make it `loading="eager"` + `fetchpriority="high"`.
- Replace oversized PNG/JPEG with Shopify CDN transforms and correct `sizes`.
- Remove unused app scripts; prefer `defer`.
- Avoid layout shifts by reserving media dimensions (aspect ratio).
- Lazy-load below-the-fold iframes and background images.
- Reduce render-blocking CSS by loading non-critical styles appropriately.
- Audit third-party tags (pixels, chat, reviews) for duplicates.

## What not to do

- Do not publish a score without the URL, date and device.
- Do not claim field improvements from a single lab run.
- Do not hide content or use `noindex` solely to improve a score.
- Do not add structured data that is not visible on the page.
