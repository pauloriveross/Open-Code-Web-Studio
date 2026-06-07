---
description: "Opt in to framework specialists (React, Vue, Angular, Svelte) by registering their agent files in opencode.json. Use when you know the framework."
---

# Setup Framework

Register a framework's specialist agents in `opencode.json` so they're available for invocation.

## Usage

`/setup-framework [react|vue|angular|svelte]`

## Phase 1: Validate

Confirm the agent files exist under `.opencode/agents/tier-3-frameworks/<framework>/`.

If not, list what's available and ask the user to pick.

## Phase 2: Read

Read `.opencode/agents/tier-3-frameworks/<framework>/*.md` to confirm the agent names and intended frontmatter.

## Phase 3: Edit

In `opencode.json`, add the four specialist agents under `agent:`:

```json
"react-specialist":             { "mode": "subagent" },
"react-server-components-specialist": { "mode": "subagent" },
"react-state-specialist":       { "mode": "subagent" },
"react-testing-specialist":     { "mode": "subagent" }
```

(Substitute the framework's prefix.)

## Phase 4: Confirm

Show the user the diff before writing. Ask "May I update `opencode.json`?"

## Phase 5: Restart note

Tell the user: "Restart opencode for the new agents to load."

**Verdict: COMPLETE** — framework set up, restart required.
