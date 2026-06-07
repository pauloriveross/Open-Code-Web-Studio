---
hotfix-id: {{id}}
version: {{version}}
date: {{date}}
author: {{name}}
severity: P0 | P1
status: Open | Mitigated | Resolved
---

# Hotfix — {{id}}

## Summary

{{one-sentence-description}}

## Impact

- **Severity:** {{P0/P1}}
- **Affected users:** {{scope}}
- **Detected:** {{when-and-how}}
- **Reported by:** {{source}}

## Root Cause

{{short-description-of-why}}

## Mitigation

- **Applied:** {{what-was-done}}
- **Deployed:** {{when}}

## Permanent Fix

### Plan

{{fix-approach}}

### PR

- {{url-to-pr}}

### Test Plan

- {{tests-added-or-modified}}

### Risk

- **Blast radius:** {{scope}}
- **Rollback plan:** {{plan}}

## Postmortem

- **Status:** Required for P0, recommended for P1
- **Owner:** {{name}}
- **Due:** {{date}}
- **Template:** `postmortem.md`

## Lessons Learned

{{to-be-filled-in-postmortem}}
