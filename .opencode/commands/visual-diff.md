---
description: "Run or update visual diff snapshots. Review pending diffs, approve or reject intentional changes, update baselines."
---

# Visual Diff

Run the visual diff suite and review the diffs.

## Process

1. **Run** the visual diff suite (Playwright / Chromatic / Percy / Loki / etc.).
2. **List** every pending diff with a screenshot.
3. **For each diff**:
   - **Approve** if it's the intended change (update baseline).
   - **Reject** if it's a regression (file a bug or fix it now).
   - **Investigate** if unclear.
4. **Append** to `docs/qa/visual-regression-log.md` with the date, the diff, and the decision.
5. **Output** summary: approved, rejected, pending.

Visual diffs catch what functional tests miss. Don't disable them globally to make CI green.

**Verdict: COMPLETE** — visual diffs reviewed.
