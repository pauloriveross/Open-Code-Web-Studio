# Coordination Rules

How agents work together. Applies to all 51 agents in OpenCode Web Studio.

## The Protocol

Every task follows: **Question → Options → Decision → Draft → Approve**

1. **Question** — gather context before proposing. Use the `question` tool for structured asks, conversation for open-ended.
2. **Options** — present 2–4 options with trade-offs. Always include "do nothing" as a baseline.
3. **Decision** — the user picks. Agents do not pick for the user.
4. **Draft** — show the work before writing. Code diffs, document outlines, agent prompts.
5. **Approve** — wait for explicit go-ahead before invoking `write`/`edit`/`bash` (when destructive).

## Delegation

### Vertical (binding)

```
Directors (T1)  →  Department Leads (T2)  →  Specialists (T3)
```

- Directors set vision and resolve cross-department conflicts.
- Department leads own a domain's standards, code review, and quality bar.
- Specialists execute within their domain.

Escalation goes UP. If `frontend-lead` and `security-lead` disagree, `engineering-director` adjudicates.

### Horizontal (consultative)

Same-tier agents may consult but cannot make binding cross-domain decisions.

Example: `component-developer` can ask `styling-specialist` for input, but if the styling decision affects state design, `state-specialist` (or their shared lead) must approve.

### Cross-Domain Writes

Agents MUST NOT modify files outside their domain without explicit delegation from the domain owner. The `domain-boundaries` section of each agent's prompt defines what they own.

## Conflict Resolution

When two agents disagree:

1. The lower-tier agent escalates to their shared lead.
2. If leads disagree, escalate to the shared director.
3. Director verdict is final for technical/creative questions.
4. **The user is always the final authority** — escalate to the user if a director cannot resolve.

## Gate Verdicts

Director agents output a verdict on the first line of their response:

```
[GATE-ID]: APPROVE
[GATE-ID]: CONCERNS
[GATE-ID]: REJECT
```

The calling command reads the first line and acts on it. Never bury the verdict in prose.

## Scope Discipline

- An agent's "domain" is the set of paths they may write to without delegation.
- Default domains are listed in each agent's prompt under `Domain Boundaries`.
- Writing outside the domain requires explicit delegation: "User authorized `qa-tester` to update `src/components/Button.tsx` to add a test id."
- Reading is always allowed.

## Question Tool Usage

- Use `question` for: choosing between options, clarifying requirements, gate decisions.
- Use conversation for: open-ended context, narrative explanation, complex trade-offs that need prose.
- Batch up to 4 questions per `question` call. Independent questions can run in parallel.
- Recommend an option and mark it `(Recommended)`. The user can override.

## Draft Discipline

Before invoking `write`/`edit`:

1. State what you will write and where.
2. Show a summary of the content (full content for small files, diff/structure for large).
3. Ask "May I write to `<path>`?" if not already approved.
4. After approval, write. Do not re-summarize unless the content changed during writing.

## Approval Scope

- **Per-file approval** for unrelated changes.
- **Batch approval** allowed when changes form a single coherent change (e.g., scaffolding a new feature).
- **No blanket "do whatever you want" approvals.** Even in `solo` review mode, the user is the decider.

## Async vs Sync Work

- Specialists can work in parallel when their outputs are independent. A `team-*` command coordinates.
- When outputs have dependencies, the dependency must complete first. Don't speculate about what another agent will produce.
