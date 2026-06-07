# `design/fdsd/`

**Frontend System Design Docs** — one FDSD per system. The FDSD is the design contract that bridges the high-level architecture (ADRs) and the implementation (code + tests).

## When to write an FDSD

Write an FDSD when a system is:

- Non-trivial (more than a single component)
- Has a clear API contract (props, events, endpoints, types)
- Has user-visible states (loading, error, empty, success, etc.)
- Has non-functional requirements (perf budget, a11y, security)
- Will be worked on by more than one person

If a system is small and well-understood, use `/quick-design` and tag the result `Status: Quick` in the frontmatter. Promote to a full FDSD when it grows beyond one page.

## Required sections

An FDSD has 8 required sections (see `docs/rules/fdsd-format.md`):

1. **Overview** — one paragraph
2. **Goals and Non-Goals** — what we will and will not do
3. **API Contract** — types, props, endpoints, events
4. **States and Edge Cases** — exhaustive table of states
5. **Dependencies** — what this system needs and what needs it
6. **Performance Budget** — concrete numbers, not aspirations
7. **Accessibility** — concrete requirements, not "we'll be accessible"
8. **Open Questions** — what we don't know yet

## File naming

`<system-slug>.md`. Use kebab-case. Examples: `auth.md`, `checkout.md`, `notifications.md`, `search-results.md`.

## Lifecycle

```
Draft     →  /design-system <x>          (writes the FDSD)
Reviewed  →  /design-review              (cross-FDSD consistency check)
Approved  →  /create-stories             (decomposes into stories)
Live      →  /propagate-design-change    (when the system changes)
```

## Status frontmatter

Every FDSD uses frontmatter to declare its state:

```yaml
---
title: "Notifications"
status: Draft | In Review | Approved | Live | Deprecated
owner: "@frontend-lead"
last_reviewed: 2026-06-07
---
```

The control manifest (`docs/architecture/control-manifest.md`) tracks all FDSDs and their status.
