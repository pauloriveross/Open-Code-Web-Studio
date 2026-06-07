---
description: "Author a single ADR (Architecture Decision Record) for a reversible decision that has long-term consequences."
---

# Architecture Decision

Write one ADR. Use for any decision that is hard to reverse.

## Usage

`/architecture-decision <decision-slug>`

## Process

1. **Read** `docs/templates/adr.md` and `docs/coding-standards.md`.
2. **Ask the user** 4-6 questions to fill the ADR:
   - Title
   - Status (Proposed | Accepted | Deprecated | Superseded)
   - Context (the situation, the forces)
   - Decision Drivers (the forces that matter)
   - Options Considered (2-4, with trade-offs)
   - Decision
   - Consequences (positive, negative, neutral)
   - When to Reconsider
3. **Determine the next number** by listing files in `docs/adr/`.
4. **Draft** at `docs/adr/<NNNN>-<decision-slug>.md`.
5. **Show the draft** to the user. Wait for approval.
6. **If accepted**, set `Status: Accepted` in the frontmatter.

Don't write code. Don't write FDSDs. The ADR captures the decision; subsequent work executes it.

**Verdict: COMPLETE** — ADR written.
