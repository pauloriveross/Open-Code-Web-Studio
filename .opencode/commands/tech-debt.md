---
description: "Inventory and prioritize technical debt. Output: ranked list of debt items with payback plan, never a vague backlog."
---

# Tech Debt

Inventory technical debt and produce a prioritized payback plan.

## Process

1. **Scan** for debt signals:
   - `TODO`, `FIXME`, `HACK`, `XXX` comments (without an owner)
   - `@ts-ignore`, `@ts-nocheck`, `as any` (TypeScript)
   - Suppressed lint rules
   - Components with no spec
   - Specs with no tests
   - Duplicated logic
   - Bypassed types (casts, escape hatches)
   - Dead code (unused exports, unreachable branches)
   - Skipped tests (`.skip`, `xit`, `it.skip`)
2. **For each item**, classify:
   - **Type**: code, test, doc, infra
   - **Severity**: critical (blocks work) | high (causes pain daily) | medium (clean-up) | low (polish)
   - **Effort**: S | M | L
   - **Risk of fixing**: low | medium | high
3. **Output** `docs/reviews/tech-debt-<date>.md` as a ranked table.
4. **Recommend a payback cadence**: e.g., 10% of every sprint dedicated to debt.

Don't produce a vague "we should clean this up" list. Quantify. Prioritize. Schedule.

**Verdict: COMPLETE** — debt inventoried.
