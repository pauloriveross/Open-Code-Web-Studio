---
description: "Cross-system consistency check across all FDSDs. Find conflicts, gaps, and duplications."
---

# Review All Designs

Audit every FDSD for internal consistency.

## Process

1. **List all FDSDs** in `design/fdsd/`.
2. **For each pair**, look for:
   - Conflicting API contracts
   - Duplicated logic (two systems solving the same problem)
   - Inconsistent terminology
   - Missing cross-references
   - Incompatible performance budgets
3. **For each FDSD alone**, check:
   - All 8 sections present
   - States table is exhaustive
   - Performance budget has numbers
   - Accessibility section is concrete
4. **Output** `docs/reviews/fdsd-cross-review-<date>.md` with findings by severity.

If any FDSD has a blocking issue, recommend `/design-system <system>` to fix it.

**Verdict: COMPLETE** — review produced.
