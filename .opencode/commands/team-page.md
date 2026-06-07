---
description: "Run a team-style workflow to deliver a single page. Designs, builds, integrates with state and data layers, tests, reviews."
---

# Team Page

Run a team workflow for one page (route).

## Process

1. **Get the page** (route and purpose).
2. **Read** the relevant FDSDs and UX specs.
3. **Stage the team**:
   - `page-designer` (composition, hierarchy, content)
   - `component-developer` (custom components for the page)
   - `state-specialist` (page state, derived data)
   - `data-fetching-specialist` (data loading, caching, errors)
   - `routing-specialist` (route params, guards, transitions)
   - `accessibility-specialist` (page-level a11y: focus order, landmarks, headings)
   - `performance-analyst` (page-level perf: bundle, suspense, prefetch)
   - `seo-specialist` (meta tags, structured data, canonical)
   - Framework specialist
4. **For each lens**, produce the contribution:
   - Designer: composition, content, layout
   - State: what lives in URL vs local vs global
   - Data: what to fetch, when, error/empty/loading
   - Routing: params, guards, breadcrumbs
   - A11y: landmarks, headings, focus, skip links
   - Performance: split chunks, prefetch, image strategy
   - SEO: title, meta, structured data
5. **Build** the page in the framework.
6. **Test**: smoke, a11y, perf, visual diff.
7. **Review** with the frontend lead.

A page is a composition of components, state, data, and routing. Every lens must agree.

**Verdict: COMPLETE** — page shipped.
