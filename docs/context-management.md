# Context Management

How to keep opencode's context window productive as a session grows long.

## Why This Matters

opencode can lose coherence as the conversation grows. The model may forget earlier decisions, re-ask questions, or contradict itself. This doc defines the discipline that keeps a session useful from first prompt to merge.

## The Single Source of Truth

**Files are the source of truth. Conversation is scratch space.**

Anything important enough to be referenced twice must be written to a file. The session transcript is ephemeral; the files persist.

Categories of "important enough":

- Decisions (ADRs)
- Design (FDSDs, UX specs, component specs)
- State (production/stage.txt, production/review-mode.txt, production/sprint-plan.md)
- Standards (this file, coding-standards.md, rules/*.md)
- Audit trail (git log, .opencode/state/agent-audit.log)

## Stage File

`production/stage.txt` is one word:

- `Concept` — exploring, no FDSDs yet
- `Systems Design` — FDSDs exist, no architecture decisions
- `Technical Setup` — architecture exists, framework configured
- `Pre-Production` — epics exist, building vertical slice
- `Production` — sprinting on stories

The statusline plugin reads this to show your current phase. Update it after any major transition.

## Review Mode

`production/review-mode.txt` is one word: `full`, `lean`, or `solo`.

- `full` — every director gate runs at every step
- `lean` (default) — director gates at phase transitions only
- `solo` — no director gates

Set during `/start`. Override per-command with `--review solo`.

## When to Compact

opencode auto-compacts when context gets large. The `compact-guards` plugin preserves session-critical state across compactions. You do not need to manage this manually, but you should:

1. Run `/milestone-review` before expecting a compaction.
2. After compaction, the `post-compact` hook reminds the model to read `production/active.md` (if it exists) to restore state.
3. If a long session feels confused, manually ask opencode to compact and then explicitly re-state the current goal.

## Active Session Notes

`production/active.md` is the model's scratchpad during a session. It contains:

- Current stage and review mode
- Active epic/story
- Open questions
- Recent decisions not yet in an ADR

Created implicitly when needed. Archived by `session-lifecycle` plugin on session stop.

## Path-Scoped Rule Injection

The `path-scoped-rules` plugin reads the file being edited and injects the relevant `docs/rules/<area>.md` into the system prompt for that turn. This keeps the model focused on the standards for the area in front of it.

If a rule is missing or wrong:

1. Edit the rule in `docs/rules/`.
2. The plugin picks it up on the next file edit in that area.
3. The plugin hot-loads on session restart — restart opencode after structural changes.

## Long Sessions

Sessions longer than ~50 turns benefit from:

- A clear `active.md` summary of state
- Explicit stage markers after major transitions
- Periodic `/retrospective` to prune what worked vs. what didn't
- A fresh session per epic when possible

## Don't Repeat the Repo

Do not paste large file contents into the conversation. Use `read` with offsets, or reference the path. The model can re-read.

## Disclaimers and Hedging

The model should not spend tokens explaining what opencode is, what an agent is, or what TypeScript is. Assume the user knows. The only context that matters is the current task, the current file, and the project's standards.
