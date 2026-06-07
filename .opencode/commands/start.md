---
description: "First-time onboarding — asks where you are, sets stage and review mode, routes to the right workflow."
---

# Start

Guided onboarding for a new project. Detects state, asks where the user is, sets `production/stage.txt` and `production/review-mode.txt`, and recommends the next command.

## Phase 1: Detect

Silently check:

- Is there code in `src/`?
- Are there FDSDs in `design/fdsd/`?
- Is a framework configured in `opencode.json` (any `react-*`, `vue-*`, `angular-*`, `svelte-*` agent)?
- Are there stories in `production/`?
- Does `production/stage.txt` exist?

## Phase 2: Ask

Use `question` with these options:

- **No idea yet** — explore the problem space first
- **Vague idea** — have a theme or audience, no specifics
- **Clear concept** — know the core idea, need to formalize
- **Existing work** — has code, designs, or plans to continue

## Phase 3: Route

- **A (no idea)** → suggest `/brainstorm open`
- **B (vague idea)** → suggest `/brainstorm <hint>`
- **C (clear concept)** → suggest `/brainstorm <concept>` or `/setup-framework`
- **D (existing work)** → suggest `/project-stage-detect` then `/adopt`

## Phase 4: Set state

Write:

- `production/stage.txt` — Concept | Systems Design | Technical Setup | Pre-Production | Production
- `production/review-mode.txt` — full | lean | solo (ask the user which)

## Phase 5: Hand off

Recommend one next command. Don't auto-run it.

**Verdict: COMPLETE** — user oriented, handed off.
