---
description: "Audit existing components against their specs. Find drift, missing states, a11y gaps, and unused props."
---

# Component Audit

Audit all components in `src/components/` against their specs in `design/components/`.

## Process

1. **List components** by walking `src/components/**/*.tsx` (or the framework equivalent).
2. **For each component**, locate the spec at `design/components/<name>.md`.
3. **Compare**:
   - Props match? Missing props? Unused props?
   - All 9 states implemented?
   - A11y requirements met? (alt, label, role, focus order, keyboard)
   - Motion as specified?
   - Tests cover the spec?
4. **Output** `docs/reviews/component-audit-<date>.md` with findings by severity.

For each drift item, recommend either:
- Update the component to match the spec, OR
- Update the spec to match reality (if reality is the better choice)

**Verdict: COMPLETE** — audit produced.
