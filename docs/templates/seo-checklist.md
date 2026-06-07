---
target: {{url-or-site}}
date: {{date}}
owner: {{name}}
status: Draft | Final
---

# SEO Checklist — {{target}}

## Crawlability

- [ ] `robots.txt` allows important pages
- [ ] `sitemap.xml` exists and is referenced in `robots.txt`
- [ ] No `noindex` on important pages by accident
- [ ] 404 pages return 404 (not 200)
- [ ] Soft-404 patterns checked

## Indexability

- [ ] Canonical URL set on every page
- [ ] Self-referential canonicals on unique pages
- [ ] No conflicting canonicals
- [ ] Hreflang correctly set for multi-language

## On-page

### Home (`/`)

- [ ] Title: 50–60 chars, primary keyword
- [ ] Meta description: 150–160 chars, CTA
- [ ] H1: one per page, descriptive
- [ ] Open Graph: title, description, image (1200×630)
- [ ] Twitter card: `summary_large_image`
- [ ] Structured data: `Organization` or `WebSite`

### Listing / Category pages

- [ ] Unique title and description
- [ ] Pagination handled (rel="next/prev" or canonical to page 1)
- [ ] Structured data: `BreadcrumbList`, `CollectionPage`

### Detail pages

- [ ] Unique title and description
- [ ] Open Graph: current item image
- [ ] Structured data: `Product` / `Article` / `Event` (as appropriate)

## Performance (SEO-impacting)

- [ ] LCP < 2.5s on mobile (field data)
- [ ] CLS < 0.1
- [ ] INP < 200ms
- [ ] Mobile-friendly test passes

## Mobile

- [ ] Viewport meta tag
- [ ] Touch targets ≥ 48×48px
- [ ] Text readable without zoom
- [ ] No horizontal scroll

## URLs

- [ ] Slugs are human-readable
- [ ] No unnecessary parameters
- [ ] Trailing slash policy consistent
- [ ] No session IDs in URLs

## Images

- [ ] Alt text on all meaningful images
- [ ] Lazy loading below the fold
- [ ] Modern formats (AVIF / WebP)
- [ ] `width` and `height` set to prevent CLS

## Tools

- Lighthouse SEO: {{score}}
- PageSpeed Insights: {{scores}}
- Search Console: {{errors, warnings}}
- Schema.org validator: {{passes}}
