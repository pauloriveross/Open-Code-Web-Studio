---
audit-id: {{id}}
target: {{app-or-feature}}
date: {{date}}
auditor: {{name}}
status: Draft | Final
---

# Security Audit — {{target}}

## Scope

- **In scope:** {{endpoints, components, features}}
- **Out of scope:** {{server-side, infra, third-party}}

## Threat Model

| Threat | Likelihood | Impact | Mitigation |
|---|---|---|---|
| XSS (reflected) | {{L/M/H}} | {{L/M/H}} | {{mitigation}} |
| XSS (stored) | {{L/M/H}} | {{L/M/H}} | {{mitigation}} |
| CSRF | {{L/M/H}} | {{L/M/H}} | {{mitigation}} |
| Token theft | {{L/M/H}} | {{L/M/H}} | {{mitigation}} |
| Open redirect | {{L/M/H}} | {{L/M/H}} | {{mitigation}} |
| Clickjacking | {{L/M/H}} | {{L/M/H}} | {{mitigation}} |
| Supply chain | {{L/M/H}} | {{L/M/H}} | {{mitigation}} |
| Dependency vuln | {{L/M/H}} | {{L/M/H}} | {{mitigation}} |

## CSP

```
Content-Security-Policy: {{csp-directives}}
```

Status: Present | Missing | Permissive

## Findings

### {{finding-1}}

- **Severity:** Critical | High | Medium | Low
- **OWASP category:** {{category}}
- **Location:** {{file:line}}
- **Description:** {{what}}
- **Impact:** {{who-and-how}}
- **Recommendation:** {{fix}}
- **Status:** Open | In Progress | Resolved

## Dependency Audit

- **Total deps:** {{N}}
- **Vulnerabilities:** {{N}} (Critical: {{n}}, High: {{n}}, Medium: {{n}}, Low: {{n}})
- **Last `npm audit`:** {{date}}
- **Renovate / Dependabot:** {{enabled/disabled}}

## Secrets

- **Sources scanned:** `*.ts`, `*.tsx`, `*.js`, `.env*`, `*.json`
- **Findings:** {{N}}
- **Tool:** {{gitleaks, trufflehog, custom}}

## Recommendations

1. {{rec-1}}
2. {{rec-2}}

## Sign-off

- [ ] {{name}}, {{date}}
