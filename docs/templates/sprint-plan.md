---
sprint: {{N}}
sprint-name: "{{theme}}"
start-date: {{YYYY-MM-DD}}
end-date: {{YYYY-MM-DD}}
goal: "{{one-sentence-sprint-goal}}"
status: Planned | Active | Completed
---

# Sprint {{N}} — {{theme}}

## Sprint Goal

{{one-sentence-sprint-goal}}

## Capacity

- **Team capacity:** {{X}} story points
- **Focus factor:** {{Y}}% (PTO, meetings, on-call)
- **Stretch goal:** {{stretch}}

## Committed Stories

| ID | Title | Owner | Points | Status |
|---|---|---|---|---|
| {{id}} | {{title}} | {{owner}} | {{points}} | {{status}} |
| {{id}} | {{title}} | {{owner}} | {{points}} | {{status}} |

## Risks

- {{risk-1}} — mitigation: {{mitigation-1}}
- {{risk-2}} — mitigation: {{mitigation-2}}

## Dependencies

- {{dependency-1}} — needed by {{date}}

## Definition of Done (per story)

- [ ] Code complete and reviewed
- [ ] Tests pass (unit, integration, e11y, visual regression if applicable)
- [ ] FDSD updated (if design changed)
- [ ] ADR recorded (if architecture changed)
- [ ] Docs updated (Storybook, README, runbook)
- [ ] Deployed to staging
- [ ] QA sign-off (if in `full` review mode)

## Sprint Review

- **Demo:** {{date-and-location}}
- **Stakeholders:** {{names}}

## Sprint Retrospective

(Date — see `retrospective.md` template)
