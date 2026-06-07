---
description: "Author a component spec: API contract, states, slots, a11y, motion, tests. The contract every component-developer must follow."
---

# Component Spec

Author the spec for a single component.

## Process

1. **Ask the user**: which component? If unclear, suggest from `design/fdsd/` or recent `production/stories/`.
2. **Read** `docs/templates/component-spec.md` and `docs/rules/components.md`.
3. **Gather**:
   - Component name and purpose
   - Props (typed)
   - Slots
   - 9 states (default, hover, focus, active, disabled, loading, error, success, empty)
   - Keyboard interactions
   - Screen reader text
   - Motion (durations, easings)
   - Test cases
4. **Draft** at `design/components/<component-slug>.md`.
5. **Show the draft** to the user. Wait for approval.
6. **Hand off** to `component-developer` for implementation.

**Verdict: COMPLETE** — component spec produced.
