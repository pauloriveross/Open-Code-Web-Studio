---
description: "Triage the bug backlog: confirm, prioritize, assign, link to a story or file a new one."
---

# Bug Triage

Triage the bug backlog.

## Process

1. **List** all bugs in `production/bugs/`.
2. **For each**:
   - Confirm: is it still reproducible? Is the report clear?
   - Prioritize: S0/S1/S2/S3 (with rationale)
   - Assign: who owns it
   - Link: is there a related story? If not, is it worth a story?
3. **Output** `production/bugs/triage-<date>.md` as a ranked table.
4. **For each S0/S1**, recommend immediate action.

Don't let the bug backlog become a graveyard. Triage weekly. Close what's not real, fix what's urgent.

**Verdict: COMPLETE** — triage done.
