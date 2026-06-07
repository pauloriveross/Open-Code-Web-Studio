---
description: "Run a team-style workflow to design, run, and analyze an A/B test or experiment. Hypothesis, design, ship, analyze, decide."
---

# Team Experimentation

Run a team workflow for an experiment.

## Process

1. **Get the experiment** (what to test and why).
2. **Stage the team**:
   - `product-designer` (hypothesis framing)
   - `experiment-specialist` (design, power, duration)
   - `analytics-engineer` (events, exposure, attribution)
   - `data-fetching-specialist` (variant delivery, performance)
   - `frontend-lead` (implementation, code review)
3. **For each lens**, produce the contribution:
   - Designer: hypothesis, primary metric, guardrail metrics, MDE
   - Specialist: variant definition, randomization unit, duration, power
   - Analytics: events, exposure logging, dashboard
   - Data: variant delivery (config, edge, or CDN)
   - Frontend: code structure for variants, cleanup plan
4. **Consolidate** into the experiment spec at `production/experiments/<id>.md`.
5. **Ship** behind a feature flag.
6. **Wait** for the planned duration or the planned sample size.
7. **Analyze** with the `experiment-specialist` lens.
8. **Decide**: ship the variant, ship the control, iterate, or kill.
9. **Document** the decision and the learning in the experiment log.

An experiment without a hypothesis is a coin flip. An experiment without a decision rule is a wish.

**Verdict: COMPLETE** — experiment concluded.
