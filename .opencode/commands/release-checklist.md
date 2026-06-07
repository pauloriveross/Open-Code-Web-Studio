---
description: "Author or run the release checklist: a fixed list of items that must be true before a release can ship."
---

# Release Checklist

The gate before shipping.

## Process

1. **Read** `docs/templates/release-checklist.md`.
2. **For each item**, mark PASS / FAIL / N/A with evidence:
   - All sprint stories DONE
   - All P0/P1 bugs triaged
   - A11y audit clean
   - Perf budget met
   - Security audit clean
   - SEO audit clean (if public)
   - Smoke check green on staging
   - Visual diff reviewed
   - Test evidence reviewed
   - Telemetry verified
   - Feature flags wired
   - Rollback plan documented
   - On-call assigned
   - Comms drafted
   - Legal/compliance review (if applicable)
3. **Output** `production/releases/<version>/checklist.md`.
4. **Output verdict** on the first line: `[RELEASE]: GO` or `NO-GO` or `CONDITIONAL`.

A release is a contract. If any required item fails, NO-GO. CONDITIONAL lists the conditions.

**Verdict: COMPLETE** — checklist delivered.
