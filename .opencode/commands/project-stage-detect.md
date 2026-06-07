---
description: "Analyze the project and report its current stage: Concept, Systems Design, Technical Setup, Pre-Production, or Production."
---

# Project Stage Detect

Detect what phase the project is in and report what's missing.

## Phase 1: Inventory

Check for the presence of:

- `design/fdsd/*` — Frontend System Design Docs
- `design/tokens/*` — Design tokens
- `docs/adr/*` — Architecture Decision Records
- `src/components/*` — Implementation
- `src/state/*` — State management
- `tests/*` — Test infrastructure
- `production/sprint-plan.md` — Sprint artifacts
- `opencode.json` — Configuration

## Phase 2: Classify

| Stage | Indicator |
|---|---|
| Concept | No FDSDs, no source code |
| Systems Design | FDSDs exist, no source code |
| Technical Setup | ADRs exist, framework configured, no significant code |
| Pre-Production | Epics exist, vertical slice in progress |
| Production | Active sprint plan, stories in flight |

## Phase 3: Report

Output a one-page report:

- Current stage
- What's present
- What's missing for the next stage
- Recommended next command

Update `production/stage.txt` to the detected stage. Do not write any source code.

**Verdict: COMPLETE** — stage detected.
