# FDSD Format Standards

Applies to files matching `design/fdsd/**`.

## What Is an FDSD?

A **Frontend System Design Doc** is the frontend equivalent of an architectural decision record. It captures the design of a single system or feature area before code is written. One FDSD per system. Not per component, not per story — per system.

A "system" is a coherent slice of functionality: authentication, search, checkout, notifications, etc.

## Required Sections

Every FDSD MUST have these 8 sections in this order. Skipping a section is a defect; mark it `TBD` and explain why.

### 1. Overview

One paragraph: what this system is, who uses it, why it exists. The "elevator pitch" of the system.

### 2. Goals and Non-Goals

- **Goals** — 3–5 specific, testable outcomes.
- **Non-Goals** — explicit out-of-scope items. Equally important as goals; they prevent scope creep.

### 3. API Contract

The external surface: types, methods, events, props the system exposes.

- TypeScript types.
- HTTP endpoints (request/response schemas).
- WebSocket / SSE event names and payloads.
- Component prop signatures if the system includes a primary component.

### 4. States and Edge Cases

For every input, what is the output? Tabulate:

- Loading
- Empty
- Error
- Partial / degraded
- Stale / out-of-sync
- Rate-limited
- Offline
- Permission denied
- Concurrent edits

For each, describe the user-visible behavior.

### 5. Dependencies

- Other systems this depends on (and in what direction).
- Third-party libraries.
- Backend services and their SLAs.
- Storage and persistence.

### 6. Performance Budget

- **Latency** — p50, p95, p99 target.
- **Bundle size** — initial + lazy chunks affected.
- **Memory** — heap usage target.
- **Network** — request count, payload sizes.
- **Core Web Vitals** — LCP, INP, CLS targets for the page(s) that use this system.

Numbers, not adjectives.

### 7. Accessibility

- Keyboard interactions.
- Screen reader behavior.
- Focus management.
- Color and contrast.
- Motion (reduced-motion story).
- ARIA usage.

### 8. Open Questions

Items that block or shape the design but aren't yet answered. Each with an owner and a deadline (or "decide before X").

## Formula Format

When describing a calculation, transformation, or heuristic, use a formula:

```
deliveryEstimate(distance, traffic) =
  baseTime(distance)
  × trafficMultiplier(traffic)
  + handoverBuffer(zone)
```

Formulas are testable. Adjectives ("fast", "reasonable") are not.

## Edge Cases

Edge cases are first-class. For every state in §4, the FDSD must describe the behavior. "TBD" with an explanation is acceptable; silence is not.

## Lifecycle

1. **Draft** — created in `design/fdsd/<system>.md` with `Status: Draft` in the frontmatter.
2. **Review** — director-gated. `ux-director` for product/UX decisions, `engineering-director` for technical ones. Verdict on first line: `[GATE-ID]: APPROVE|CONCERNS|REJECT`.
3. **Active** — implementation underway. Status updated to `Active`.
4. **Shipped** — system is in production. Status updated to `Shipped`.
5. **Deprecated** — system is no longer the recommended path. Status updated to `Deprecated` and a successor is named.

## Anti-Patterns

- FDSDs that are 10 pages of prose. Use the structured sections.
- "We'll figure it out as we build" — that defeats the purpose.
- Mixing multiple systems in one FDSD.
- Stale FDSDs that don't reflect shipped reality. The "Active" → "Shipped" transition requires a diff against the implementation.
