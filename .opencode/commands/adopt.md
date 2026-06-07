---
description: "Audit existing artifacts (FDSDs, ADRs, stories) and migrate them to the studio's required format."
---

# Adopt

For projects with existing work: detect what's there, compare to studio format, propose a migration plan.

## Phase 1: Inventory

List every file under `design/`, `docs/adr/`, `production/`, and any pre-existing doc folders the user points to.

## Phase 2: Format check

For each artifact type, check against the template:

- **FDSDs**: do they have all 8 required sections? (`docs/rules/fdsd-format.md`)
- **ADRs**: do they have Context, Decision Drivers, Options, Outcome? (`docs/rules/adr.md` / `docs/templates/adr.md`)
- **Stories**: do they have User Story, Acceptance Criteria, Test Plan, DoD? (`docs/templates/story.md`)
- **Epics**: do they have Vision, Goals, Non-Goals, Success Metrics, Stories? (`docs/templates/epic.md`)

## Phase 3: Migration plan

Output a prioritized list:

- **Critical**: missing required sections (blockers)
- **Important**: format drift (warnings)
- **Polish**: cosmetic (nice-to-have)

For each item: file path, what's missing, recommended fix.

## Phase 4: Execute (with approval)

For each migration, draft the changes. Show the user. Wait for approval before writing.

**Verdict: COMPLETE** — audit done, migration plan in hand.
