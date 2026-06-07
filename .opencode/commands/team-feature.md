---
description: "Run a multi-agent team to deliver a single feature end-to-end. Plans, designs, builds, tests, reviews. Use for non-trivial features."
---

# Team Feature

Run a team-style workflow for one feature.

## Process

1. **Get the feature.** Read the story, the FDSD, and the acceptance criteria.
2. **Stage the team** by reading which agents apply:
   - `product-designer` (clarify intent, edge cases)
   - `frontend-lead` (architecture, code review)
   - `visual-design-lead` (visual coherence)
   - `accessibility-lead` (a11y from the start)
   - `performance-lead` (budgets)
   - `qa-lead` (test plan)
   - `security-lead` (threat model)
   - Framework specialist (e.g., `react-specialist`)
3. **For each lens**, draft the relevant artifact:
   - Designer: UX spec and component spec deltas
   - Frontend lead: implementation plan, file list
   - Visual design: token usage, motion spec
   - A11y: keyboard, screen reader, contrast
   - Performance: budget, profile plan
   - QA: test plan
   - Security: threat model and mitigations
4. **Consolidate** into a single delivery plan.
5. **Implement** with the framework specialist.
6. **Review** with the frontend lead.
7. **Verify** with QA (smoke + a11y + perf).

The team is multi-perspective review on a single target. Don't let one perspective dominate.

**Verdict: COMPLETE** — feature delivered.
