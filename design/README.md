# `design/`

Authored design artifacts. This folder is the studio's source of truth for *intent* — what the product should be, what it should look like, and how it should behave. The source code in `src/` realizes this intent; the tests in `tests/` verify it; the docs in `docs/` describe it.

## Subdirectories

| Folder | What lives here | Authored by | When |
| --- | --- | --- | --- |
| `fdsd/` | Frontend System Design Docs (one per system) | `engineering-director` + `frontend-lead` | After concept, before code |
| `tokens/` | Design tokens: color, spacing, type, motion, elevation | `visual-design-lead` | After brand bible, before components |
| `brand/` | Brand bible: voice, tone, identity, anti-vision | `ux-director` | Once, early, then locked |
| `components/` | Component specs: API, states, a11y, motion, tests | `design-system-architect` | Before each component is built |
| `ux/` | UX specs for user flows (between FDSDs and component specs) | `product-designer` | When a flow is too detailed for an FDSD |
| `i18n/` | Per-locale UX deltas, glossary, voice notes | `i18n-lead` + `content-lead` | When adding a new locale |

## Rule of thumb

- **Design changes first.** Update an FDSD or component spec *before* the code. The docs lead; the code follows.
- **Specs are contracts.** A component spec is the agreement between designer, developer, and QA. Don't ship code that drifts from the spec silently.
- **Decisions live in ADRs.** Architectural decisions go in `docs/adr/`, not in FDSDs.

## Lifecycle

```
Concept     →  /brainstorm
              /design-bible            (writes design/brand/brand-bible.md)
              /map-features
              /design-system <x>       (writes design/fdsd/x.md)
              /component-spec <y>      (writes design/components/y.md)
              /ux-design <flow>        (writes design/ux/flow.md)
              /localize <locale>       (writes design/i18n/<locale>-ux-deltas.md)
```

When the system is well-defined, the source code in `src/` references these artifacts by path. The studio's path-scoped rules inject the relevant rule into the model context based on the file being edited.
