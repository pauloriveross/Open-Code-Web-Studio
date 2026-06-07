---
description: "Audit the user-facing copy. Checks: voice match, tone, inclusive language, clarity, micro-style, completeness."
---

# Content Audit

Audit all user-facing copy against the brand bible and microcopy style guide.

## Process

1. **Read** `design/brand/brand-bible.md` (or the agreed voice) and `docs/templates/microcopy-style.md` if it exists.
2. **Scan** for user-facing strings:
   - `src/` components (labels, placeholders, error messages, button text)
   - Email templates
   - Empty states
   - Tooltips and help text
   - 404, 500, offline pages
3. **For each string**, check:
   - Voice and tone consistent with brand?
   - Inclusive language (no "guys", no "blacklist/whitelist" without consideration, no gendered defaults)?
   - Action-oriented and clear?
   - Error messages say what happened and what to do?
   - Empty states explain the value of the empty view?
   - No jargon unless the audience is technical?
   - No marketing fluff in product UI?
4. **Output** `docs/reviews/content-audit-<date>.md` with findings by file:line.

Don't rewrite copy without approval. The audit proposes; the user (or `copywriter`) decides.

**Verdict: COMPLETE** — audit produced.
