---
name: motion-spec
description: "Specify and review motion / animation in the design system. Use when designing a new transition, defining the motion language, or reviewing an implementation. Covers duration/easing tokens, reduced-motion handling, and accessibility for motion."
license: MIT
---

# Motion Spec

Motion communicates: it directs attention, shows relationships, expresses state. It also harms when it ignores user preferences, runs too long, or fires when it shouldn't.

## When to use this skill

- Designing a new transition or animation.
- Authoring a `motion-spec.md` for a key component.
- Reviewing an implementation for motion quality.
- Documenting the motion language for the design system.

## The five questions for any motion

1. **What does it communicate?** (attention, relationship, state, status)
2. **What triggers it?** (mount, focus, click, route change, data load)
3. **How long does it run?** (duration)
4. **How does it accelerate and decelerate?** (easing)
5. **What happens with reduced motion?** (fallback)

If you can't answer all five, the motion isn't specified.

## Tokens, not literals

Motion uses tokens from the design system. No `200ms` literals in component code:

```ts
motion.duration.fast   // 120ms
motion.duration.base   // 200ms
motion.duration.slow   // 320ms
motion.easing.standard // cubic-bezier(0.2, 0, 0, 1)
motion.easing.decelerate
motion.easing.accelerate
```

## Duration guidelines

| Use | Duration |
|---|---|
| Hover, focus | 100–150ms |
| State change (small) | 150–200ms |
| State change (medium) | 200–300ms |
| Page / route transition | 250–400ms |
| Decorative (background) | 400ms+ |

Past 500ms, motion becomes an interruption. Use sparingly.

## Easing guidelines

| Use | Easing |
|---|---|
| Elements appearing | decelerate (ease-out) |
| Elements disappearing | accelerate (ease-in) |
| Position changes | standard (ease-in-out) |
| Spring / playful | spring physics |

Decelerate feels like the element is "arriving." Accelerate feels like "leaving." Symmetric easings for repositioning.

## Reduced motion

`prefers-reduced-motion: reduce` is a media query and an OS-level setting. Honor it.

Strategies (pick one per motion):

- **Disable** — the motion doesn't run. The state change still happens.
- **Crossfade** — opacity-only, no transform.
- **Instant** — no transition, just snap.
- **Duration only** — keep the motion, drop the duration to ~0.

Reduced motion is not a feature flag to opt out of consideration. It's a default for users who get nauseous, dizzy, or distracted by motion.

## What motion should NOT do

- **Distract from content.** Motion is communication, not decoration.
- **Block interaction.** A user should be able to dismiss or interrupt a motion.
- **Auto-play endlessly.** Loops should be obvious and dismissible.
- **Animate large areas of the screen.** Layout shifts and large parallax are not OK.

## Accessibility considerations

- **Focus indicators** must not depend on motion. A static focus ring is still required.
- **Status changes** announced to screen readers should be paired with non-motion feedback (color, text).
- **Vestibular disorders** — no parallax, no auto-rotating carousels, no large scaling.
- **Cognitive load** — too many simultaneous animations overwhelm. Pick the most important motion and let the rest be instant.

## Output format

Write to: `docs/motion/<motion-slug>.md`

Use `docs/templates/motion-spec.md` for the structure. Required sections:

- Purpose
- Trigger
- Properties (duration, easing, delay, direction, fill mode) — with token names
- Curve
- Sequence (timeline)
- Reduced motion
- Accessibility
- Token dependencies

## Reviewing an implementation

When reviewing motion in a PR, check:

- [ ] Durations are tokens, not literals.
- [ ] Easing is appropriate for the action.
- [ ] `prefers-reduced-motion: reduce` is handled.
- [ ] No auto-playing loops.
- [ ] No large layout shifts triggered by motion.
- [ ] Focus management is not broken by the motion.
- [ ] Long durations (>500ms) are justified.
