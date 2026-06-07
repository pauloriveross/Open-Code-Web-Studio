---
audit-id: {{id}}
target: {{url-or-component}}
date: {{date}}
auditor: {{name}}
status: Draft | Final
---

# Accessibility Audit — {{target}}

## Summary

- **WCAG target:** AA (default) | AAA
- **Total issues:** {{N}}
- **Critical:** {{n}} · **Serious:** {{n}} · **Moderate:** {{n}} · **Minor:** {{n}}

## Tools Used

- {{tool-1}} (axe, Lighthouse, manual)
- {{tool-2}}

## Findings

### {{finding-1}}

- **Severity:** Critical | Serious | Moderate | Minor
- **WCAG criterion:** {{SC-1.1.1}}
- **Location:** {{file:line}}
- **Description:** {{what-is-wrong}}
- **Impact:** {{who-is-affected-and-how}}
- **Recommendation:** {{how-to-fix}}
- **Status:** Open | In Progress | Resolved

### {{finding-2}}

...

## Keyboard Audit

| Element | Tab order | Activates with | Result |
|---|---|---|---|
| {{element}} | {{order}} | {{key}} | {{result}} |

## Screen Reader Walk-through

Tested with {{VoiceOver / NVDA / JAWS}} on {{platform}}.

### Page load

{{announcement-1}}

### Navigating to {{feature}}

{{announcement-2}}

## Color Contrast

| Pair | Foreground | Background | Ratio | Required | Status |
|---|---|---|---|---|---|
| {{pair}} | {{fg}} | {{bg}} | {{ratio}} | {{required}} | Pass / Fail |

## Recommendations

1. {{rec-1}}
2. {{rec-2}}

## Sign-off

- [ ] {{auditor-name}}, {{date}}
