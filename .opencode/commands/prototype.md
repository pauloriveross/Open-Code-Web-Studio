---
description: "Spin up a throwaway prototype in /prototypes to validate a risky design or interaction. Not shipped."
---

# Prototype

Build a throwaway prototype to validate a single risky decision.

## Process

1. **Ask the user**: "What's the one riskiest thing to validate?"
2. **Set scope tight.** One component, one flow, one screen. Maximum 200 lines.
3. **Scaffold** at `prototypes/<risk-slug>/` with a fresh package.json and entry.
4. **Build the prototype.** Hardcode data. No tests. No a11y polish. Skip the build pipeline.
5. **Add a README** with:
   - The risk being validated
   - How to run
   - What to look for
   - Pass/fail criteria
6. **Tell the user**: "This is throwaway. Do not import from this folder in `src/`."

Prototypes live forever in git history but never get merged into the main app.

**Verdict: COMPLETE** — prototype built, ready to evaluate.
