---
description: "Review the current design system artifacts (tokens, components, FDSDs) for visual and behavioral consistency. Verdict on first line."
---

# Design Review

Run a design review across the current design state.

## Process

1. **Inventory** the current design artifacts: tokens, FDSDs, component specs, the brand bible, any UX specs.
2. **Apply** `ux-director` and `visual-design-lead` lenses:
   - Are tokens named consistently and used everywhere?
   - Are spacing, type, color scales coherent?
   - Do components obey the brand bible?
   - Are states exhaustive and consistent across components?
   - Are there orphans (components without specs, specs without components)?
3. **Output verdict** on the first line: `[DESIGN-REVIEW]: APPROVE` or `CONCERNS` or `REJECT`.
4. **Below the verdict**, list findings with file:line refs and severity.

If CONCERNS, list exactly which artifacts need updating. REJECT means the design system has a blocking inconsistency that will compound.

**Verdict: COMPLETE** — review delivered.
