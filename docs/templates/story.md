---
story-id: {{id}}
title: "{{action-phrase}}"
epic: {{epic-id}}
status: Backlog | Ready | In-Progress | Review | Done
owner: {{name}}
estimate: {{points | hours}}
priority: P0 | P1 | P2 | P3
---

# {{id}} — {{action-phrase}}

## User Story

**As a** {{persona}},
**I want** {{capability}},
**So that** {{benefit}}.

## Acceptance Criteria

- [ ] {{criterion-1}}
- [ ] {{criterion-2}}
- [ ] {{criterion-3}}

## Out of Scope

- {{out-of-scope-1}}

## Technical Notes

{{architectural-considerations,-dependencies,-risks}}

## Test Plan

- **Unit:** {{what}}
- **Integration:** {{what}}
- **E2E:** {{what}}
- **Visual regression:** {{if-applicable}}
- **A11y:** {{what}}

## Design

- **FDSD:** `{{path}}`
- **Component spec:** `{{path}}`
- **UX spec:** `{{path}}`

## Dependencies

- {{dependency-1}}

## Open Questions

- [ ] {{question}} — owner: {{name}}

## Definition of Done

- [ ] All acceptance criteria met
- [ ] Tests written and passing
- [ ] Code reviewed and approved
- [ ] Deployed to staging
- [ ] Stakeholder demo (if user-facing)
