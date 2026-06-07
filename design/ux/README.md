# `design/ux/`

UX specs — one per user flow. Lives between FDSDs (system intent) and component specs (atomic intent).

## When to write a UX spec

A UX spec is the right level when:

- The flow crosses multiple components
- The flow has 3+ steps with state changes
- The flow has branches (edge cases, errors, recovery)
- Multiple components need to coordinate to deliver the flow

A flow is too small for a UX spec if it's a single screen with no state. A flow is too large for a UX spec if it spans multiple systems (use an FDSD instead).

## What it contains

See `docs/templates/ux-spec.md`. The required sections are:

1. **User goal**
2. **Pre-conditions**
3. **Steps (happy path)**
4. **Branches** (3-5 edge cases)
5. **States per step** (what the user sees, hears, can do)
6. **Empty states**
7. **Error states and recovery**
8. **Success confirmation**
9. **Telemetry to capture**

## File naming

`<flow-slug>.md`. Use kebab-case. Examples: `onboarding.md`, `password-reset.md`, `checkout.md`, `empty-inbox.md`.

## Status frontmatter

```yaml
---
title: "Onboarding"
status: Draft | In Review | Approved | Implemented | Deprecated
owner: "@product-designer"
last_reviewed: 2026-06-07
---
```

## Lifecycle

```
Draft     →  /ux-design <flow>
Reviewed  →  /ux-review
Approved  →  stories in production/stories/
Live      →  /usability-test-report (validates with real users)
```
