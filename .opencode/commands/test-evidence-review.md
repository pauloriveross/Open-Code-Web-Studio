---
description: "Review the test evidence (screenshots, traces, logs) for a story. Verdict: stories cannot be DONE without good evidence."
---

# Test Evidence Review

For a story, gather and review the evidence that proves the acceptance criteria are met.

## Process

1. **Get the story** and its AC.
2. **For each AC**, demand evidence:
   - Automated test name and pass status
   - Screenshot or video
   - Manual test notes (when automation isn't feasible)
   - Telemetry assertion
3. **Review** each piece:
   - Is the evidence real (not fabricated)?
   - Does the evidence prove the AC?
   - Are edge cases covered, not just the happy path?
4. **Output** `docs/qa/evidence/<story>-evidence.md` with the table.
5. **Output verdict** on the first line: `[EVIDENCE]: APPROVE` or `CONCERNS` or `REJECT`.

Stories can't be DONE without evidence. If evidence is missing or weak, REJECT and demand the gap be closed.

**Verdict: COMPLETE** — evidence reviewed.
