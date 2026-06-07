---
name: fdsd-authoring
description: "Author a Frontend System Design Doc (FDSD). Use when starting a new MVP system, when scope is unclear, or when `/design-system` is invoked. Covers the 8 required sections, formula format, and edge-case enumeration."
license: MIT
---

# FDSD Authoring

A Frontend System Design Doc captures the design of a single system before code is written. One FDSD per system. A "system" is a coherent slice of functionality (auth, search, checkout, notifications).

## When to use this skill

- You're starting a new system and need to spec it out.
- An existing system is changing scope and needs re-spec.
- `/design-system` or `/gate-check` is invoked.

## The 8 required sections

Every FDSD has these 8 sections, in this order. Skipping a section is a defect; mark it `TBD` with reason.

1. **Overview** — one paragraph: what, who, why.
2. **Goals and Non-Goals** — 3–5 specific goals; 2–4 explicit non-goals.
3. **API Contract** — TypeScript types, HTTP endpoints, WebSocket events, component props.
4. **States and Edge Cases** — load, empty, error, stale, partial, rate-limited, offline, permission denied, concurrent.
5. **Dependencies** — other systems, libraries, services, storage.
6. **Performance Budget** — latency percentiles, bundle sizes, memory, network, Core Web Vitals.
7. **Accessibility** — keyboard, screen reader, focus, contrast, motion, ARIA.
8. **Open Questions** — blocking items with owner and date.

## Formula format

Describe calculations and heuristics as formulas, not prose:

```
deliveryEstimate(distance, traffic) =
  baseTime(distance)
  × trafficMultiplier(traffic)
  + handoverBuffer(zone)
```

Adjectives ("fast", "reasonable") are not specs. Formulas are testable.

## Edge cases are first-class

For every state in §4, the FDSD must describe behavior. The state table is a contract, not a wishlist. If a state is undecided, say so explicitly and explain why.

## Lifecycle

1. **Draft** — `Status: Draft` in frontmatter. Free to iterate.
2. **Review** — `ux-director` for product/UX, `engineering-director` for technical. Verdict on first line: `[GATE-ID]: APPROVE|CONCERNS|REJECT`.
3. **Active** — `Status: Active`. Implementation underway.
4. **Shipped** — `Status: Shipped`. Reconcile diff against implementation.
5. **Deprecated** — `Status: Deprecated`. Name the successor.

## Output format

Write to: `design/fdsd/<system-slug>.md`

```markdown
---
title: "{{system-name}}"
status: Draft
owner: "{{owner}}"
created: "{{date}}"
last-updated: "{{date}}"
---
```

Body follows the 8-section template (`docs/templates/fdsd.md`).

## Examples

- "Auth system FDSD" → `design/fdsd/auth.md`
- "Search system FDSD" → `design/fdsd/search.md`
- "Notifications system FDSD" → `design/fdsd/notifications.md`

## Anti-patterns

- 10-page prose FDSDs. Use the structured sections.
- "We'll figure it out as we build" — defeats the purpose.
- Multiple systems in one FDSD.
- Stale FDSDs that don't reflect shipped reality.
