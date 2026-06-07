---
description: "Plan a sprint: pick stories, set capacity, set goals, write the plan document."
---

# Sprint Plan

Plan one sprint.

## Process

1. **Ask the user**: sprint length, team capacity, and the sprint goal.
2. **Read** `production/stories/` and `production/sprint-status.md`.
3. **Pick stories** that fit capacity, ordered by dependency. Prefer vertical slices.
4. **List** what is explicitly out of scope for the sprint.
5. **Identify risks** (unowned areas, missing specs, external blockers).
6. **Output** to `production/sprint-plan-<n>.md`:
   - Sprint goal (1 sentence)
   - Capacity
   - Stories (in order)
   - Out of scope
   - Risks
   - Mid-sprint check-in date
7. **Show the plan** to the user. Wait for approval.
8. **Initialize** `production/sprint-status.md` with the picked stories as `TODO`.

**Verdict: COMPLETE** — sprint planned.
