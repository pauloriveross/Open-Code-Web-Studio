---
name: perf-budget
description: "Establish and enforce a frontend performance budget. Use when authoring an FDSD, running `/perf-profile`, or responding to a Core Web Vitals regression. Covers LCP/INP/CLS targets, bundle budgets, and profiling workflow."
license: MIT
---

# Performance Budget

A performance budget is a contract: "the app is fast enough." It has numbers, not adjectives. When the budget is exceeded, the build fails or the team commits to fixing it.

## When to use this skill

- Authoring an FDSD (every system has a §6 Performance Budget).
- Running `/perf-profile` or `/perf-budget-check`.
- Responding to a Core Web Vitals regression.
- Setting up CI performance gates.

## Core Web Vitals (field data)

These are the targets for real users on real devices:

| Metric | Good | Needs improvement | Poor |
|---|---|---|---|
| **LCP** (Largest Contentful Paint) | ≤ 2.5s | 2.5s–4.0s | > 4.0s |
| **INP** (Interaction to Next Paint) | ≤ 200ms | 200ms–500ms | > 500ms |
| **CLS** (Cumulative Layout Shift) | ≤ 0.1 | 0.1–0.25 | > 0.25 |

## Supporting metrics

- **TTFB** ≤ 800ms (p75)
- **FCP** ≤ 1.8s (p75)
- **TBT** (Total Blocking Time) ≤ 200ms

## Bundle budgets (synthetic)

- **Initial JS** ≤ 200kb gzipped (default; tune per app)
- **Initial CSS** ≤ 50kb gzipped
- **Largest lazy chunk** ≤ 100kb gzipped
- **Total initial transfer** ≤ 350kb gzipped

## Network budgets

- **Requests on initial load** ≤ 50
- **Third-party requests** ≤ 10
- **Largest single request** ≤ 100kb

## Runtime budgets

- **Long tasks (>50ms)** ≤ 3 per page lifecycle
- **Memory after 5 min idle** ≤ 100mb
- **Heap growth across navigations** ≤ 10mb

## Profiling workflow

1. **Measure first.** Don't optimize what isn't measured.
2. **Use field data when possible** (RUM, CrUX). Lab data (Lighthouse) is for catching regressions before they ship.
3. **Profile on a representative device.** A Moto G4 with 4G throttling is the standard "mid-range mobile" reference.
4. **Identify the bottleneck** — network, CPU, layout, memory. Different tools for each:
   - Network: DevTools Network tab, WebPageTest waterfall.
   - CPU: Performance tab, flame chart.
   - Layout: DevTools "Layout Shift Regions".
   - Memory: Memory tab, heap snapshots.

## Common offenders

- **LCP** — large unoptimized hero image, render-blocking CSS/JS, slow TTFB, client-side rendering of above-the-fold.
- **INP** — long tasks blocking the main thread, expensive event handlers, hydration mismatch.
- **CLS** — images without dimensions, late-loading web fonts, dynamic content above the fold.

## Output format (FDSD §6)

```
- Latency: p50 ≤ Xms, p95 ≤ Yms
- Bundle size: initial ≤ A kb, lazy chunks ≤ B kb
- Memory: heap ≤ M mb
- Network: ≤ N requests per page, payload ≤ P kb
- Core Web Vitals: LCP ≤ L s, INP ≤ I ms, CLS ≤ C
```

Numbers. Always.
