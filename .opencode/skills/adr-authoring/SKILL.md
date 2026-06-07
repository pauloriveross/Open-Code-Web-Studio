---
name: adr-authoring
description: "Author an Architecture Decision Record (ADR). Use when making a non-trivial technical decision, choosing between two viable approaches, or when a decision is hard to reverse. Covers ADR structure, status lifecycle, and supersession."
license: MIT
---

# ADR Authoring

An Architecture Decision Record captures one decision, the context, the options, and the consequences. ADRs are append-only — you don't edit history, you supersede.

## When to use this skill

- Choosing between two viable technical approaches.
- A decision is hard to reverse.
- A new library / framework is being adopted.
- An existing pattern is being challenged.
- `/architecture-decision` is invoked.

## The structure

Use `docs/templates/adr.md`. Required sections:

1. **Context and Problem Statement** — what's the situation, what's the question?
2. **Decision Drivers** — what criteria matter? (3–5 max)
3. **Considered Options** — list 2–4 options. Always include "do nothing" as a baseline.
4. **Decision Outcome** — the chosen option + 1-paragraph rationale.
5. **Positive Consequences** — what gets better.
6. **Negative Consequences** — what gets worse (be honest).
7. **Pros and Cons of the Options** — bulleted per option.
8. **Implementation** — link to story, PR, or brief plan.
9. **Links** — related ADRs, FDSDs, docs.

## Numbering

`ADR-0001`, `ADR-0002`, ... — sequential, zero-padded to 4 digits. Never reuse a number.

## Status lifecycle

- **Proposed** — drafted, not yet decided.
- **Accepted** — decision made, in effect.
- **Deprecated** — no longer the recommended approach.
- **Superseded by ADR-NNNN** — replaced by a newer decision; link to the successor.

## Output

Write to: `docs/adr/{{NNNN}}-{{short-slug}}.md`

Filename must match the ADR id in the frontmatter.

## Examples of decisions that warrant an ADR

- "We're using TanStack Query for server state" → ADR.
- "We're using CSS Modules over Tailwind" → ADR.
- "We're not using Redux" → ADR (a non-decision is still a decision).
- "We're splitting the bundle by route" → ADR.

## Examples that don't

- "Use `const` instead of `let`" — coding standard, not an ADR.
- "Add a `data-testid` to this button" — story, not an ADR.
- "Refactor this component" — refactor, not an ADR.

## Anti-patterns

- ADRs that only describe the chosen option with no alternatives.
- ADRs that re-justify themselves months later by editing. Write a new ADR that supersedes.
- ADRs with no clear date or deciders.
- "Architectural" decisions that are actually implementation details.
