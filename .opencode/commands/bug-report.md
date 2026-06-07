---
description: "File a bug report: repro, expected, actual, environment, evidence, severity. Use when a bug is found in the wild or by the user."
---

# Bug Report

File a bug.

## Process

1. **Read** `docs/templates/bug-report.md`.
2. **Capture**:
   - Title (1 line)
   - Severity (S0 outage | S1 major | S2 minor | S3 polish)
   - Environment (browser, OS, build, user state)
   - Steps to reproduce (numbered, exact)
   - Expected
   - Actual
   - Evidence (screenshot, video, console log, network log, repro link)
   - Workaround (if any)
   - Suspected cause (if any)
3. **Output** to `production/bugs/<bug-id>.md`.
4. **If severity is S0 or S1**, recommend immediate triage (`/bug-triage`) and call out the impact.

A bug report without repro steps is a feeling, not a report. Push for repro.

**Verdict: COMPLETE** — bug filed.
