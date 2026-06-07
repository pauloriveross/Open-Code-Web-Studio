---
description: "Code review a diff or branch. Checks: path-scoped rules, coding standards, test coverage, a11y, perf, security. Verdict on first line."
---

# Code Review

Run a code review on a diff or a branch.

## Process

1. **Get the diff.** Either:
   - A branch name (compare to main)
   - A list of changed files
   - "All uncommitted changes"
2. **Read** `docs/coding-standards.md` and the relevant `docs/rules/*.md` for the files in the diff.
3. **Apply** the `frontend-lead` lens:
   - Path-scoped rules satisfied?
   - Components have all 9 states?
   - Tests cover acceptance criteria?
   - A11y (alt, label, role, keyboard, focus, contrast)?
   - Perf (no unnecessary re-renders, no untyped `any`, no unhandled promises)?
   - Security (no `dangerouslySetInnerHTML` without sanitization, no secrets, no `eval`)?
   - No dead code, commented-out code, or TODOs without owners?
4. **Output verdict** on the first line: `[CODE-REVIEW]: APPROVE` or `CONCERNS` or `REJECT`.
5. **Below the verdict**, list findings with file:line refs and severity.

Don't approve code that doesn't meet standards. Push back. The DoD is not negotiable.

**Verdict: COMPLETE** — review delivered.
