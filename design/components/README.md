# `design/components/`

Component specs — one per component. The contract between designer, developer, and QA.

## When to write a spec

Write a spec *before* you build a new component. The spec is the agreement. Without it, the implementation will drift and the tests will be vague.

If you're adopting an existing codebase without specs, run `/reverse-document` to generate specs from code (marked `Status: Inferred`).

## What a spec contains

See `docs/templates/component-spec.md` for the full template. The required sections are:

1. **Name and purpose**
2. **Props** (typed)
3. **Slots** (composition)
4. **States** (default, hover, focus, active, disabled, loading, error, success, empty)
5. **Keyboard interactions**
6. **Screen reader text**
7. **Motion** (durations, easings, reduced-motion fallback)
8. **Test cases** (one per state and per interaction)
9. **Token references** (which tokens this component consumes)

## File naming

`<component-slug>.md`. Use kebab-case. Match the component file name: `Button.tsx` ↔ `button.md`.

## Status frontmatter

```yaml
---
title: "Button"
status: Draft | In Review | Approved | Implemented | Deprecated
owner: "@frontend-lead"
last_reviewed: 2026-06-07
---
```

## Lifecycle

```
Draft         →  /component-spec <name>
Reviewed      →  /ux-review /design-review
Approved      →  implemented in src/components/<Name>.tsx
Live          →  /component-audit (drift check)
```

## Drift

A spec and its implementation will drift. That's normal. The question is whether the drift is *intentional* (spec updated, code follows) or *unintentional* (code changed, spec didn't). `/component-audit` finds the unintentional kind.
