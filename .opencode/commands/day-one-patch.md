---
description: "Author the day-one patch: the small, important fixes that come from launch-day observability. Ship within 24-72 hours of launch."
---

# Day One Patch

The fast follow-up after launch.

## Process

1. **Read** the launch checklist and the first 24-72 hours of telemetry and feedback.
2. **Triage** issues into:
   - **P0**: must-fix in the day-one patch (data loss, broken critical flow, security)
   - **P1**: should-fix in the day-one patch (broken edge case, ugly regression)
   - **P2+**: scheduled for the next sprint
3. **For each P0/P1**, draft a small story (or a single bundle story if they're related).
4. **Plan** the day-one release: timing, comms, rollback.
5. **Output** to `production/releases/day-one/` with the changelog and release notes.

The day-one patch is the first impression of how you respond to feedback. Ship the things that matter, defer the rest.

**Verdict: COMPLETE** — day-one patch ready.
