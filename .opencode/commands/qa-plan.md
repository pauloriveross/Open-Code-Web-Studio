---
description: "Author the QA plan: test strategy, test pyramid, environments, ownership, gates."
---

# QA Plan

Author the QA plan for the project or a release.

## Process

1. **Read** the architecture, the FDSDs, and the control manifest.
2. **Read** `docs/templates/qa-plan.md`.
3. **Define**:
   - Test strategy (unit, integration, e2e, visual, a11y, perf, security, manual)
   - Test pyramid (ratios)
   - Environments (local, CI, staging, prod)
   - Data strategy (fixtures, factories, anonymized production data)
   - Ownership (who writes, who runs, who triages)
   - Gates (which checks block PRs, which block releases)
   - Tools and frameworks
   - Flake policy (quarantine vs fix-now)
4. **Draft** to `docs/qa/qa-plan.md`.
5. **Show the draft** to the user. Wait for approval.

The QA plan is a living document. Update it as the system grows.

**Verdict: COMPLETE** — QA plan authored.
