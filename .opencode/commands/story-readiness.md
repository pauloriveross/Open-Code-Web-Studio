---
description: "Read the story and confirm it is ready to be picked up. Lists blockers and prerequisites."
---

# Story Readiness

Check whether a story is ready to be worked on.

## Process

1. **Get the story** at `production/stories/<slug>.md`.
2. **Check**:
   - Acceptance criteria are unambiguous
   - Test plan is defined
   - All needed specs exist (FDSD, component spec, UX spec)
   - Dependencies are DONE
   - Estimate is set and within capacity
3. **Output**:
   - Verdict: `READY` or `NOT READY`
   - List of missing prerequisites with paths
   - Recommended next command to fix each gap (e.g., `/component-spec`, `/ux-design`)

Don't change the story's status. That's `/sprint-status` or `/dev-story`.

**Verdict: COMPLETE** — readiness assessed.
