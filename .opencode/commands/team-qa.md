---
description: "Run a team-style workflow for a QA pass: test plan, automation, manual exploration, evidence, sign-off. Use before releases."
---

# Team QA

Run a team workflow for a coordinated QA pass.

## Process

1. **Get the scope** (a release, a feature, a regression cycle).
2. **Stage the team**:
   - `qa-lead` (overall)
   - `qa-tester` (manual and exploratory)
   - Framework testing specialist (e.g., `react-testing-specialist`)
   - `accessibility-specialist` (a11y pass)
   - `performance-analyst` (perf pass)
   - `security-engineer` (security pass)
   - `devops-engineer` (CI, environments, data)
3. **For each lens**, produce the contribution:
   - QA lead: test plan, ownership, gates
   - QA tester: exploratory notes, edge cases, repro steps
   - Framework testing: unit/integration coverage, helpers
   - A11y: WCAG pass
   - Performance: budget pass
   - Security: threat-model pass
   - DevOps: CI green, environments provisioned, data seeded
4. **Consolidate** into the QA report.
5. **Triage** any findings (bug, debt, or expected).
6. **Sign off** or hand back with named blockers.

QA is a team sport. The lead coordinates; each specialist runs their lens; the whole team is accountable for the result.

**Verdict: COMPLETE** — QA pass delivered.
