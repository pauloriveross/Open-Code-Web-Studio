---
description: "Mark a story DONE after all Definition-of-Done items are checked. Updates status, logs to active.md, archives the story."
---

# Story Done

Finalize a story.

## Process

1. **Get the story** at `production/stories/<slug>.md`.
2. **Verify DoD**:
   - Acceptance criteria met (with evidence)
   - Tests pass
   - Code review passed
   - A11y audit passed
   - Perf budget not exceeded
   - Docs updated
   - Telemetry in place
3. **Add** a `## Delivery` section to the story with: PR link, screenshots, test summary, notes.
4. **Move** the story to `production/archive/<sprint>/<slug>.md` (or update `sprint-status.md` to `DONE` per studio convention).
5. **Append** to `production/active.md` with a one-paragraph summary.
6. **Update** the control manifest.

If any DoD item is missing, halt and list what's missing. Don't fudge the DoD.

**Verdict: COMPLETE** — story archived.
