---
description: "Accessibility audit: WCAG 2.2 AA. Perceivable, operable, understandable, robust. Verdict on first line. Use before any release."
---

# A11y Audit

Run an accessibility audit.

## Process

1. **Scan** the codebase for common a11y issues:
   - Images without alt
   - Buttons/links without accessible names
   - Inputs without labels
   - Headings out of order
   - Missing `lang` on `<html>`
   - Insufficient color contrast
   - Focus order broken
   - Keyboard traps
   - Missing ARIA roles where needed
   - `aria-hidden` on focusable elements
   - Live regions missing for async content
2. **Run** automated tools (axe, pa11y, Lighthouse a11y).
3. **Spot-check** key flows manually (keyboard only, screen reader).
4. **Output** `docs/reviews/a11y-audit-<date>.md` with findings by WCAG principle and severity.
5. **Output verdict** on the first line: `[A11Y-AUDIT]: APPROVE` or `CONCERNS` or `REJECT`.

A11y is a release gate. Critical and Serious issues block the release.

**Verdict: COMPLETE** — a11y audit produced.
