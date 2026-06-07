---
description: "Run a smoke check on a build: critical flows work, no console errors, key pages render. Use after deploys and before releases."
---

# Smoke Check

Run a smoke check.

## Process

1. **Get the target**: an environment URL or a local build.
2. **Define** the smoke set: 5-10 critical user flows that must work for the app to be considered "up" (e.g., login, view dashboard, create item, view item, log out).
3. **For each flow**:
   - Execute
   - Capture screenshot or DOM snapshot
   - Verify expected outcome
   - Check the console for errors
4. **Output** a pass/fail table.
5. **If any flow fails**, halt the smoke and report.

Smoke is fast and shallow. It exists to catch "the app is broken," not "the app is good."

**Verdict: COMPLETE** — smoke reported.
