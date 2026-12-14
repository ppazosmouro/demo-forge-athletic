# Technical Audit Template

**Store:** `example.com` (fictional)
**Date:** YYYY-MM-DD
**Auditor:** Name
**Scope:** Home, collection, product, cart, search
**Tools:** Lighthouse 12.x, PSI, axe DevTools, Rich Results Test, WebPageTest

## Executive summary

- Critical findings: _0_
- High findings: _0_
- Medium findings: _0_
- Low findings: _0_

## Performance findings

| ID | Severity | Page | Finding | Evidence | Recommended fix | Status |
|----|----------|------|---------|----------|-----------------|--------|
| P-01 | High | Home | LCP image is lazy-loaded | Lighthouse filmstrip | Set `loading="eager"` and `fetchpriority="high"` on the hero image | Open |
| P-02 | High | Product | 1.4 MB PNG gallery | Network panel | Use `image_url` + `srcset` and WebP/AVIF from the CDN | Open |
| P-03 | Medium | All | Duplicate app script | View source | Remove duplicate tag or load once in `theme.liquid` | Open |
| P-04 | Medium | Home | CLS from banner | Layout Shift regions | Reserve height with `aspect-ratio` | Open |
| P-05 | Low | All | Unused CSS | Coverage panel | Split critical CSS | Open |

## Technical SEO findings

| ID | Severity | Page | Finding | Evidence | Recommended fix | Status |
|----|----------|------|---------|----------|-----------------|--------|
| S-01 | High | Product | Missing `Product` JSON-LD | Rich Results Test | Render the product snippet with price and availability | Open |
| S-02 | High | Collection | Filtered URLs indexable | Search Console | Add documented `noindex` or canonical rules | Open |
| S-03 | Medium | All | Duplicate canonical | HTML head | Keep a single `canonical_url` | Open |
| S-04 | Medium | Product | Breadcrumb positions skip a number | Validator | Make positions sequential | Open |
| S-05 | Low | Blog | Missing image alt text | Manual review | Add descriptive alt text | Open |

## Accessibility spot check

| ID | Severity | Page | Finding | Evidence | Recommended fix | Status |
|----|----------|------|---------|----------|-----------------|--------|
| A-01 | High | Home | Carousel cannot be paused | Manual test | Add pause/play control | Open |
| A-02 | Medium | Product | Focus ring removed | CSS inspection | Restore `:focus-visible` | Open |

## Verification

- [ ] Each fix was deployed to a development theme.
- [ ] Before/after reports were captured with the same profile.
- [ ] Rich Results Test passes.
- [ ] Search Console shows the expected canonical/indexation state.
- [ ] Findings were re-tested and closed with evidence.
