---
description: "Reverse-engineer docs from existing code. Use when adopting a project with no documentation. Output: FDSDs, ADRs, token spec, component specs, test plan."
---

# Reverse Document

Generate the studio's docs from existing code.

## Process

1. **Inventory** the source tree, tests, and any pre-existing docs.
2. **For each FDSD candidate**, read the relevant code and write the FDSD. Start with the systems that exist most fully.
3. **For each major decision** evident in the code, write an ADR. Status: `Accepted` if the code agrees, `Proposed` if uncertain.
4. **Reverse-engineer tokens**: extract colors, spacing, type scale from the styles. Author a token spec.
5. **Reverse-engineer component specs**: for each component, capture props, states, a11y behavior from the implementation. Mark `Status: Inferred`.
6. **Output a control manifest** with the inferred state, and a list of "specs that need human review" — places where the implementation is doing something that needs an intentional decision.
7. **Flag** parts of the system that are obviously missing tests, a11y, or perf budget.

Don't invent intent the code doesn't show. Mark inferences clearly.

**Verdict: COMPLETE** — docs reverse-engineered.
