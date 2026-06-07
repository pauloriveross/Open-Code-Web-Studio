---
description: "Author the high-level frontend architecture: framework, state, routing, data, build, deploy, and the manifest of FDSDs and ADRs to write."
---

# Create Architecture

Set the top-level frontend architecture for the project.

## Process

1. **Confirm the stage.** Should be `Systems Design` or later.
2. **Ask the user** for:
   - Framework choice
   - SPA / SSR / SSG / hybrid
   - State management style
   - Data fetching pattern
   - Auth pattern
   - Build tool
   - Hosting target
   - Browser support floor
3. **Read** `docs/templates/architecture-overview.md`.
4. **Draft** at `docs/adr/0001-frontend-architecture.md` using the ADR format.
5. **Output** the control manifest at `docs/architecture/control-manifest.md` listing:
   - All FDSDs to author (and in what order)
   - All ADRs to author
   - All tokens to author
   - Dependencies between them
6. **Show the draft** to the user. Wait for approval.
7. **Set the stage** to `Technical Setup`.

Don't write any source code. Architecture is decision, not implementation.

**Verdict: COMPLETE** — architecture locked, manifest produced.
