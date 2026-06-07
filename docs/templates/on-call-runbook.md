# On-Call Runbook

## Contacts

- **Primary:** {{name}} — {{contact}}
- **Secondary:** {{name}} — {{contact}}
- **Manager:** {{name}} — {{contact}}

## Rotation

- Week of {{date}}: {{name}}
- Week of {{date}}: {{name}}

## Alert Sources

| Source | URL | Severity | Acknowledge within |
|---|---|---|---|
| {{source}} | {{url}} | {{sev}} | {{X}} min |

## First 5 Minutes

1. **Acknowledge** the alert in {{tool}}.
2. **Check** the {{dashboard}} for scope.
3. **Open** the incident channel: {{channel}}.
4. **Page** secondary if not resolved in 15 min.
5. **Escalate** to manager if P0 or security-related.

## Common Incidents

### {{incident-1}}

- **Symptoms:** {{symptoms}}
- **Likely cause:** {{cause}}
- **Mitigation:** {{steps}}
- **Permanent fix:** {{link-to-story}}

### {{incident-2}}

- **Symptoms:** {{symptoms}}
- **Likely cause:** {{cause}}
- **Mitigation:** {{steps}}

## Dashboards

- {{dashboard-1}} — {{what-it-shows}}
- {{dashboard-2}} — {{what-it-shows}}

## Logs

- {{log-source-1}} — query: {{example-query}}
- {{log-source-2}} — query: {{example-query}}

## Rollback

```bash
{{rollback-command}}
```

## Communication Templates

### Status page (initial)

```
{{status-page-initial-template}}
```

### Status page (resolved)

```
{{status-page-resolved-template}}
```

## Postmortem

For all P0s and any P1 lasting >1h, write a postmortem within 5 business days. Use `postmortem.md` template.
