---
description: "Verify a director gate is satisfied. Verdict on first line. Use before approving epics, ADRs, releases, and major changes."
---

# Gate Check

Verify that a director gate's conditions are met.

## Usage

`/gate-check <gate-id> [target]`

Common gate IDs:

- `UX-PILLARS` — concept, brand bible, and feature map are coherent
- `ED-ARCHITECTURE` — ADRs, FDSDs, control manifest are aligned
- `DL-EPIC-SCOPE` — an epic is sized right, stories are ready
- `DL-RELEASE-READINESS` — release checklist is green
- `SEC-RELEASE-AUDIT` — security audit is clean for release

## Process

1. **Read** the gate definition (in studio conventions or agent docs).
2. **Inventory** the relevant artifacts.
3. **For each condition**, mark PASS / FAIL with evidence (file:line).
4. **Output verdict** on the first line: `[GATE-ID]: APPROVE` or `CONCERNS` or `REJECT`.
5. **Below the verdict**, list each condition and its evidence.

If REJECT, the work cannot proceed. If CONCERNS, the work can proceed with named risks.

**Verdict: COMPLETE** — gate checked.
