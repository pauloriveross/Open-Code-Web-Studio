---
description: "Run a team-style workflow to ship a release. Coordinates release checklist, launch checklist, comms, observability, day-one patch."
---

# Team Release

Run a team workflow to ship a release.

## Process

1. **Get the version** and the change set.
2. **Stage the team**:
   - `release-manager` (overall)
   - `qa-lead` (release checklist, smoke)
   - `devops-engineer` (build, deploy, rollback)
   - `security-lead` (security audit)
   - `performance-lead` (perf budget)
   - `accessibility-lead` (a11y audit)
   - `seo-specialist` (if public)
   - `analytics-engineer` (telemetry, dashboards)
   - `copywriter` (release notes, comms)
3. **For each lens**, produce the contribution:
   - Release manager: timeline, gates, decisions
   - QA: full release checklist run
   - DevOps: build verification, deploy plan, rollback plan
   - Security: audit sign-off
   - Performance: budget verification
   - A11y: audit sign-off
   - SEO: audit sign-off
   - Analytics: events verified, dashboards ready
   - Copy: release notes, status page draft, internal comms
4. **Consolidate** into the release runbook.
5. **Run** `/release-checklist` and `/launch-checklist`.
6. **Ship**.
7. **Schedule** the day-one patch window.

A release is a system, not a moment. The team ensures all parts move together.

**Verdict: COMPLETE** — release shipped.
