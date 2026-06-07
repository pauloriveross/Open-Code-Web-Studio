---
description: "Check the current build against the performance budget. Reports pass/fail per metric, with deltas."
---

# Perf Budget Check

Check that the current build meets the performance budget.

## Process

1. **Read** the perf budgets from FDSDs and `docs/architecture/control-manifest.md`.
2. **Run** a fresh build of the app.
3. **Measure**:
   - Bundle size (per route, per chunk)
   - First Contentful Paint (FCP)
   - Largest Contentful Paint (LCP)
   - Total Blocking Time (TBT) / Interaction to Next Paint (INP)
   - Cumulative Layout Shift (CLS)
   - Time to Interactive (TTI) where applicable
   - Number of round-trips
4. **Output** a table: metric | budget | actual | status (pass | warn | fail)
5. **For each failure**, list the likely cause and recommended fix.
6. **Append** the result to `production/perf-history.md`.

If anything fails the budget, the change is BLOCKED until the budget is met or the budget is explicitly revised via an ADR.

**Verdict: COMPLETE** — perf checked.
