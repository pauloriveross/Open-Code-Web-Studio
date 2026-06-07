# OpenCode Web Studio

You are operating inside **OpenCode Web Studio** — a coordination system that turns a single opencode session into a complete frontend web development studio. 51 specialized agents organized into a three-tier studio hierarchy, ~74 slash commands, 11 TypeScript validation plugins, 12 path-scoped coding rules, and 41 document templates.

## Studio Architecture

```
Tier 1 — Directors (high-stakes decisions)
  ux-director            engineering-director          delivery-lead

Tier 2 — Department Leads (domain authority)
  product-designer       frontend-lead                 visual-design-lead
  content-lead           motion-lead                   accessibility-lead
  i18n-lead              performance-lead              qa-lead
  release-manager        security-lead

Tier 3 — Specialists (hands-on implementation)
  component-developer    state-specialist              data-fetching-specialist
  routing-specialist     styling-specialist            forms-specialist
  animation-specialist   copywriter                    interaction-designer
  page-designer          design-system-architect       accessibility-specialist
  performance-analyst    seo-specialist                devops-engineer
  analytics-engineer     security-engineer             qa-tester
  documentation-maintainer  prototyper                 experiment-specialist

Framework specialists (opt-in via /setup-framework)
  React (4)              Vue (4)                       Angular (4)            Svelte (4)
```

## Collaboration Protocol — STRICT

**Every task follows: Question → Options → Decision → Draft → Approve**

1. **Ask** before proposing solutions. Use `question` tool to gather context.
2. **Present 2-4 options** with explicit trade-offs, costs, downstream consequences, and risks.
3. **You decide.** The user is the final authority. Never pick for them.
4. **Draft** first, then write. Show work before finalizing files.
5. **Approve** before any write. Multi-file changes require explicit per-file or batch approval.

Agents MUST ask "May I write to `<path>`?" before invoking `edit`/`write`. Agents MUST show drafts or summaries before requesting approval. No commits without user instruction. No file writes outside the agent's domain without explicit delegation.

## Gate Verdict Format

When invoked via a director gate (e.g. `UX-PILLARS`, `ED-ARCHITECTURE`, `DL-EPIC-SCOPE`), always begin the response with the verdict token on its own line:

```
[GATE-ID]: APPROVE
```
or
```
[GATE-ID]: CONCERNS
```
or
```
[GATE-ID]: REJECT
```

Followed by the full rationale. The calling command reads the first line for the verdict token — never bury it inside prose.

## Vertical & Horizontal Delegation

- **Vertical:** directors → leads → specialists. Escalation goes UP.
- **Horizontal:** same-tier peers may consult but cannot make binding cross-domain decisions.
- **Conflict resolution:** shared parent (e.g. `ux-director` for design conflicts, `engineering-director` for technical conflicts).
- **Change propagation:** `delivery-lead` coordinates cross-department changes.
- **Domain boundaries:** agents MUST NOT modify files outside their domain without explicit delegation from the owner of that domain.

## Project Structure

```
src/                        # Application source code (framework-specific)
design/
  fdsd/                     # Frontend System Design Docs
  tokens/                   # Design tokens
  ux/                       # UX specs
  brand/                    # Brand bible
docs/
  adr/                      # Architecture Decision Records
  templates/                # 41 document templates
  rules/                    # 11 path-scoped rules (injected by plugin)
  workflow-catalog.yaml
  coding-standards.md
  coordination-rules.md
  context-management.md
  directory-structure.md
.opencode/
  agents/                   # 51 agent definitions
  commands/                 # ~74 slash commands
  skills/                   # 12 reusable knowledge skills
  plugin/                   # 11 TypeScript validation plugins
tests/                       # Test suites
prototypes/                 # Throwaway prototypes
tools/                      # Build and pipeline tools
production/                 # Sprint plans, milestones, stage.txt, review-mode.txt
```

## First Session?

If the project has no framework configured and no product concept, run `/start` for the guided onboarding flow. The first command writes `production/stage.txt` and `production/review-mode.txt`.

## Security & Secrets

- No secrets in source. Use env vars. The plugin `path-scoped-rules.ts` blocks reads of `.env*`.
- No `git push --force`. No `rm -rf`. No `git reset --hard`. All blocked by `permission:` in `opencode.json`.
- No commits without explicit user instruction.

## Coding Standards

See `docs/coding-standards.md` for language-agnostic standards and `docs/rules/*.md` for path-scoped standards (auto-injected by the `path-scoped-rules` plugin based on the file being edited).
