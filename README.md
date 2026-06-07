# OpenCode Web Studio

Turn a single opencode session into a full frontend web development studio. 51 agents, ~74 slash commands, 11 validation plugins, 12 knowledge skills, 11 path-scoped rules, 41 document templates — all coordinated through a three-tier studio hierarchy.

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![51 Agents](https://img.shields.io/badge/agents-51-blueviolet)](.opencode/agents)
[![74 Commands](https://img.shields.io/badge/commands-74-green)](.opencode/commands)
[![11 Plugins](https://img.shields.io/badge/plugins-11-orange)](.opencode/plugin)
[![12 Skills](https://img.shields.io/badge/skills-12-red)](.opencode/skills)
[![11 Rules](https://img.shields.io/badge/rules-11-yellow)](docs/rules)
[![Built for opencode](https://img.shields.io/badge/built%20for-opencode-f5f5f5?logo=opencode)](https://opencode.ai)

---

## Why This Exists

Scaling a frontend codebase with AI often turns into a race against technical debt. While raw code generation is fast, a standard chat interface lacks the institutional discipline required for production-ready engineering. Without guardrails, there is nothing stopping an LLM from ignoring design tokens, bypassing semantic HTML, omitting component test suites, or compounding state management anti-patterns.

OpenCode Web Studio introduces engineering governance to your AI workspace. It replaces the single, generic chatbot with an interconnected network of 51 domain-specific agents modeled after high-performing product engineering organizations. Distributed across a three-tier operational hierarchy, these roles range from strategic Directors protecting UX fidelity to specialized engineering subagents focused entirely on localized performance, compliance, and framework patterns.

Every line of code and architectural decision remains under your absolute control. However, instead of writing scripts in isolation, you operate alongside an automated development lifecycle that continuously enforces quality gates, challenges suboptimal implementations, and keeps the entire workspace structurally sound from inception to deployment.

---

## What's Included

| Category       | Count | Description |
|----------------|-------|-------------|
| Agents         | 51    | Subagents across UX, engineering, design, content, QA, security, performance, i18n, and four framework specializations (React, Vue, Angular, Svelte) |
| Commands       | ~74   | Slash commands for every workflow phase (`/start`, `/brainstorm`, `/design-system`, `/create-epics`, `/dev-story`, `/story-done`, etc.) |
| Plugins        | 11    | TypeScript validations on commits, pushes, component writes, skill changes, session lifecycle, gap detection, compact guards, and path-scoped rule injection |
| Skills         | 12    | Reusable knowledge: FDSD authoring, ADR, perf budget, a11y audit, i18n, motion spec, etc. |
| Rules          | 11    | Path-scoped coding standards enforced when editing components, state, data, routing, UI, styles, etc. |
| Templates      | 41    | Document templates for FDSDs, UX specs, ADRs, sprint plans, component specs, motion specs, a11y audits, perf reports, release checklists, and more |

---

## Studio Hierarchy

```
Tier 1 — Directors
  ux-director              engineering-director          delivery-lead

Tier 2 — Department Leads
  product-designer         frontend-lead                 visual-design-lead
  content-lead             motion-lead                   accessibility-lead
  i18n-lead                performance-lead              qa-lead
  release-manager          security-lead

Tier 3 — Specialists (framework-agnostic)
  component-developer      state-specialist              data-fetching-specialist
  routing-specialist       styling-specialist            forms-specialist
  animation-specialist     copywriter                    interaction-designer
  page-designer            design-system-architect       accessibility-specialist
  performance-analyst      seo-specialist                devops-engineer
  analytics-engineer       security-engineer             qa-tester
  documentation-maintainer prototyper                    experiment-specialist

Framework specialists (opt-in)
  React / Vue / Angular / Svelte — 4 each
```

---

## Getting Started

### Prerequisites

- [opencode](https://opencode.ai) installed
- Node.js 20+ (for the React + Vite starter)
- Git

### Setup

1. **Clone or use as template:**

   ```bash
   git clone https://github.com/<your-org>/OpenCode-Web-Studio.git my-app
   cd my-app
   ```

2. **Install dependencies for the live starter:**

   ```bash
   cd src/react-vite
   npm install
   ```

3. **Open opencode and start a session:**

   ```bash
   opencode
   ```

4. **Run `/start`** — the system asks where you are (no idea, vague concept, clear design, existing work) and guides you to the right workflow. No assumptions.

   Or jump directly to a specific command if you already know what you need:
   - `/brainstorm` — explore product ideas from scratch
   - `/setup-framework react` — configure the framework
   - `/project-stage-detect` — analyze an existing project

---

## Project Structure

```
HOLAALOO/
├── opencode.json                  # Master config
├── AGENTS.md                      # Master instructions (this file's sibling in spirit)
├── README.md
├── CONTRIBUTING.md
├── LICENSE                        # MIT
├── SECURITY.md
├── UPGRADING.md
├── package.json                   # Workspace root
├── tsconfig.json                  # For the plugins
├── .opencode/
│   ├── agents/                    # 51 agent definitions
│   ├── commands/                  # ~74 slash commands
│   ├── skills/                    # 12 knowledge skills
│   └── plugin/                    # 11 TypeScript plugins + index.ts
├── design/
│   ├── fdsd/                      # Frontend System Design Docs
│   ├── tokens/                    # Design tokens
│   ├── ux/                        # UX specs
│   └── brand/                     # Brand bible
├── docs/
│   ├── adr/                       # Architecture Decision Records
│   ├── templates/                 # 41 document templates
│   ├── rules/                     # 11 path-scoped rules
│   ├── workflow-catalog.yaml
│   ├── coding-standards.md
│   ├── coordination-rules.md
│   ├── context-management.md
│   └── directory-structure.md
├── src/
│   └── react-vite/                # Live starter (React 19 + Vite 5 + TS)
├── tests/
├── prototypes/
├── tools/
└── production/
    ├── stage.txt
    └── review-mode.txt
```

---

## Slash Commands (overview)

**Onboarding & Navigation** `/start` `/help` `/project-stage-detect` `/setup-framework` `/adopt`

**Product & UX** `/brainstorm` `/map-features` `/design-system` `/quick-design` `/review-all-designs` `/propagate-design-change`

**Design & Brand** `/design-bible` `/component-spec` `/component-audit` `/ux-design` `/ux-review` `/prototype`

**Architecture** `/create-architecture` `/architecture-decision` `/architecture-review` `/create-control-manifest`

**Stories & Sprints** `/create-epics` `/create-stories` `/dev-story` `/sprint-plan` `/sprint-status` `/story-readiness` `/story-done` `/estimate`

**Reviews & Analysis** `/design-review` `/code-review` `/perf-budget-check` `/content-audit` `/scope-check` `/perf-profile` `/tech-debt` `/gate-check` `/consistency-check` `/security-audit` `/seo-audit` `/a11y-audit`

**QA & Testing** `/qa-plan` `/smoke-check` `/regression-suite` `/test-setup` `/test-helpers` `/test-evidence-review` `/test-flakiness` `/visual-diff` `/skill-test` `/skill-improve`

**Production** `/milestone-review` `/retrospective` `/bug-report` `/bug-triage` `/reverse-document` `/usability-test-report`

**Release** `/release-checklist` `/launch-checklist` `/changelog` `/patch-notes` `/hotfix` `/day-one-patch`

**Content & Localization** `/onboard` `/localize` `/i18n-audit`

**Team Orchestration** `/team-feature` `/team-component` `/team-page` `/team-release` `/team-polish` `/team-content` `/team-experimentation` `/team-qa`

---

## How It Works

### Agent Coordination

Agents follow a structured delegation model:

1. **Vertical delegation** — directors delegate to leads, leads delegate to specialists.
2. **Horizontal consultation** — same-tier agents can consult each other but cannot make binding cross-domain decisions.
3. **Conflict resolution** — disagreements escalate up to the shared parent.
4. **Change propagation** — cross-department changes are coordinated by `delivery-lead`.
5. **Domain boundaries** — agents don't modify files outside their domain without explicit delegation.

### Collaborative, Not Autonomous

This is **not** an auto-pilot system. Every agent follows a strict collaboration protocol:

1. **Ask** — agents ask questions before proposing solutions.
2. **Present options** — agents show 2–4 options with pros/cons.
3. **You decide** — the user always makes the call.
4. **Draft** — agents show work before finalizing.
5. **Approve** — nothing gets written without your sign-off.

### Automated Validation

**Plugins** run automatically on every session:

| Plugin | Trigger | Purpose |
|---|---|---|
| `validate-commit` | PreToolUse (bash) | Conventional Commits, no secrets, scope check |
| `validate-push` | PreToolUse (bash) | Branch protection warning |
| `validate-component` | PostToolUse (write/edit) | Component contracts, a11y attrs, exports |
| `validate-skill-change` | PostToolUse (write/edit) | Advises running `/skill-test` after skill changes |
| `session-lifecycle` | event (session_start/stop) | Branch + recent commits, archive state |
| `gap-detector` | event (session_start) | Detect missing framework config, design docs |
| `compact-guards` | experimental.compacting | Preserve session progress notes |
| `notify` | event (notification) | Cross-platform desktop notification |
| `agent-audit` | event (subagent_start/stop) | Audit trail for subagent invocations |
| `path-scoped-rules` | chat.system.transform | Inject path-scoped rule into system prompt |
| `studio-coordinator` | event | Track stage, framework, review mode |

### Path-Scoped Rules

Coding standards are auto-injected into the system prompt based on the file being edited:

| Path | Injects |
|---|---|
| `src/components/**` | Component purity, typed props, a11y-first |
| `src/core/**` | Zero deps, stable API, framework-agnostic |
| `src/state/**` | Immutability, selector-based derivation |
| `src/api/**` | Typed contracts, error handling, retry/backoff |
| `src/routing/**` | Code-split per route, no secrets in URLs |
| `src/ui/**` | No business state, i18n-ready, reduced-motion |
| `src/styles/**` | Tokens over hardcoded values, no `!important` |
| `design/fdsd/**` | 8 required sections, formula format, edge cases |
| `tests/**` | Test naming, coverage, fixture patterns |
| `prototypes/**` | Relaxed standards, README required |
| `i18n/**` | Catalog, pluralization, RTL-safe |

---

## Customization

This is a **template**, not a locked framework. Everything is meant to be customized:

- **Add/remove agents** — delete agent files you don't need, add new ones for your domains.
- **Edit agent prompts** — tune agent behavior, add project-specific knowledge.
- **Modify commands** — adjust workflows to match your team's process.
- **Add rules** — create new path-scoped rules in `docs/rules/` and reference them in `path-scoped-rules.ts`.
- **Tune plugins** — adjust validation strictness, add new checks in `.opencode/plugin/`.
- **Pick your framework** — use the React, Vue, Angular, or Svelte agent set (or none).
- **Set review intensity** — `full`, `lean`, or `solo`. Set during `/start` or edit `production/review-mode.txt`.

---

## License

MIT License. See [LICENSE](LICENSE) for details.
