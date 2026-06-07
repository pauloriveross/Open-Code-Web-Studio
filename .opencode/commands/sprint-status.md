---
description: "Write a sprint status snapshot: what's TODO, IN PROGRESS, BLOCKED, IN REVIEW, DONE. The dashboard for the sprint."
---

# Sprint Status

Maintain a living snapshot of the current sprint.

## Process

1. **Read** `production/sprint-plan-<n>.md` to get the picked stories.
2. **For each story**, find its current status by checking:
   - The story file
   - `production/active.md`
   - Recent commits
   - Open PRs (if available)
3. **Output** to `production/sprint-status.md`:
   - Sprint goal
   - Day-of-sprint
   - Table: story | owner | status | blocked-by | notes
   - Burndown summary (planned vs done, by day)
   - Risks and decisions pending
4. **Highlight** stories that are off-track.

Update this file at least daily. Treat it as the source of truth for "where are we?"

**Verdict: COMPLETE** — status updated.
