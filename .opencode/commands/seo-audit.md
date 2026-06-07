---
description: "SEO audit: meta tags, structured data, sitemap, robots, performance, mobile, content. Output: pass/fail per check with fixes."
---

# SEO Audit

Audit the app's SEO readiness.

## Process

1. **Scan** for SEO fundamentals:
   - Title and meta description per page
   - Open Graph and Twitter Card tags
   - Canonical URLs
   - `lang` attribute on `<html>`
   - Heading hierarchy (one `<h1>` per page, no skipped levels)
   - Image alt text
   - Internal link structure
   - `robots.txt` and `sitemap.xml`
   - Structured data (JSON-LD where applicable)
   - 404 and 5xx handling
2. **Run** Lighthouse SEO + a crawl of the public routes.
3. **Output** `docs/reviews/seo-audit-<date>.md` with checks by category and pass/fail.
4. **For each failure**, propose a fix and estimate effort.

SEO is rarely a release blocker for an app, but is a release blocker for marketing pages. State the context.

**Verdict: COMPLETE** — SEO audit produced.
