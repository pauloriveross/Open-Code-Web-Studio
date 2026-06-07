---
description: "Review a UX spec for clarity, completeness, edge cases, and a11y. Verdict: APPROVE | CONCERNS | REJECT."
---

# UX Review

Review a UX spec using the studio's standards.

## Process

1. **Get the spec.** If a path is given, read it. Otherwise ask.
2. **Apply** `ux-director` and `accessibility-lead` lenses:
   - Are the steps atomic and unambiguous?
   - Are the branches exhaustive? What's missing?
   - Is the user always informed of state changes?
   - Are error states recoverable?
   - Keyboard path documented for every step?
   - Screen reader announcements documented?
   - Reduced-motion fallback specified?
3. **Output verdict** on the first line: `[UX-REVIEW]: APPROVE` or `CONCERNS` or `REJECT`.
4. **Below the verdict**, list concerns with file:line references where possible.

If CONCERNS, the author must address each concern and re-submit. REJECT means the spec needs to be rewritten.

**Verdict: COMPLETE** — review delivered.
