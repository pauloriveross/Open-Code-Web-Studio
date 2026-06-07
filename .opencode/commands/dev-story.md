---
description: "Work a story from READY → IN PROGRESS → DONE. Drives the full loop: plan, implement, test, review, mark done."
---

# Dev Story

The work loop for a single story.

## Process

1. **Read** the story at `production/stories/<slug>.md`.
2. **Confirm readiness.** All of:
   - Acceptance criteria are concrete
   - Dependencies are met (other stories are DONE)
   - Specs exist (FDSD, component spec, UX spec)
   - Story is estimated and sized to fit
3. **Mark** the story `IN PROGRESS` in `production/sprint-status.md`.
4. **Plan the implementation** with the user. Break into tasks.
5. **Implement** in `src/`. Follow path-scoped rules. Follow coding standards.
6. **Write tests** that map to acceptance criteria.
7. **Run** `/code-review` on the diff.
8. **Run** `/a11y-audit`, `/perf-budget-check` as applicable.
9. **Update** the story to `DONE` with a summary of what was delivered.
10. **Append** to `production/active.md` with the deliverables.

**Verdict: COMPLETE** — story DONE, ready for sprint review.
