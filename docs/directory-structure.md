# Directory Structure

This is the canonical layout. Path-scoped rules and plugins assume these paths exist.

```
.
├── opencode.json                  # Master config
├── AGENTS.md                      # Master instructions
├── README.md
├── CONTRIBUTING.md
├── LICENSE
├── SECURITY.md
├── UPGRADING.md
├── package.json                   # Repo root (scripts: typecheck, build)
├── tsconfig.json                  # For the plugins
│
├── .opencode/
│   ├── agents/
│   │   ├── tier-1/                # Directors (3)
│   │   ├── tier-2/                # Department Leads (11)
│   │   ├── tier-3-agnostic/       # Specialists (21)
│   │   └── frameworks/            # Framework specialists
│   │       ├── react/             # 4
│   │       ├── vue/               # 4
│   │       ├── angular/           # 4
│   │       └── svelte/            # 4
│   ├── commands/                  # Slash commands
│   ├── skills/                    # Reusable knowledge (SKILL.md)
│   └── plugin/                    # TypeScript plugins
│
├── design/
│   ├── fdsd/                      # Frontend System Design Docs (one per system)
│   ├── tokens/                    # Design tokens (CSS vars, JSON, TS)
│   ├── ux/                        # UX specs, user flows, wireframes
│   └── brand/                     # Brand bible, voice, tone
│
├── docs/
│   ├── adr/                       # Architecture Decision Records
│   ├── templates/                 # 41 document templates
│   ├── rules/                     # 11 path-scoped rules
│   ├── workflow-catalog.yaml
│   ├── coding-standards.md
│   ├── coordination-rules.md
│   ├── context-management.md
│   └── directory-structure.md     # This file
│
├── src/                           # Application source
│   ├── components/                # Composable components
│   ├── pages/                     # Route-level compositions
│   ├── state/                     # State management
│   ├── api/                       # Data fetching layer
│   ├── routing/                   # Route definitions
│   ├── ui/                        # Headless primitives
│   ├── styles/                    # Tokens, global styles
│   ├── core/                      # Framework-agnostic business logic
│   └── assets/                    # Static assets
│
├── tests/                         # Cross-cutting test utilities
│
├── prototypes/                    # Throwaway prototypes
│
├── tools/                         # Build and pipeline tools
│
└── production/
    ├── stage.txt                  # Concept / Systems / Tech / Pre-Prod / Prod
    ├── review-mode.txt            # full / lean / solo
    ├── active.md                  # Current session scratchpad
    ├── sprint-plan.md
    └── milestones/                # One file per milestone
```

## Path Ownership

| Path | Owner | Notes |
|---|---|---|
| `AGENTS.md` | delivery-lead | Master instructions |
| `opencode.json` | delivery-lead + engineering-director | Shared config |
| `docs/coding-standards.md` | frontend-lead | Cross-cutting |
| `docs/coordination-rules.md` | delivery-lead | Protocol |
| `docs/context-management.md` | delivery-lead | Session discipline |
| `docs/adr/**` | engineering-director | Records of decisions |
| `docs/templates/**` | delivery-lead | Shared with all |
| `docs/rules/**` | frontend-lead | Coding standards per area |
| `design/fdsd/**` | ux-director | System design |
| `design/tokens/**` | visual-design-lead | Tokens |
| `design/ux/**` | product-designer | Flows, IA |
| `design/brand/**` | visual-design-lead + content-lead | Brand |
| `.opencode/agents/**` | delivery-lead | Coordination |
| `.opencode/commands/**` | delivery-lead | Workflow |
| `.opencode/skills/**` | delivery-lead | Knowledge |
| `.opencode/plugin/**` | engineering-director | Validations |
| `src/**` | frontend-lead | Code (with delegation to specialists) |
| `tests/**` | qa-lead | Tests |
| `prototypes/**` | prototyper | Throwaway |
| `tools/**` | devops-engineer | Build infra |
| `production/**` | delivery-lead | Sprint, milestones |

Specialists writing outside their owned path must get explicit delegation.
