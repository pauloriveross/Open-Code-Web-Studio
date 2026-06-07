---
name: component-spec
description: "Specify a reusable component for the design system. Use when designing a new component, formalizing an existing one, or when authoring a Storybook entry. Covers anatomy, props, variants, states, slots, a11y, and token usage."
license: MIT
---

# Component Spec

A component spec is the contract between design and engineering. It defines what the component does, what it doesn't do, and how it should be used.

## When to use this skill

- Designing a new component for the design system.
- Formalizing an existing component that has grown organically.
- Authoring a Storybook MDX page.
- Reviewing a PR that introduces a new component.

## Anatomy

Break the component into named parts. Every part has a purpose and a slot:

```
<Card>
  ├── Root (the wrapper)
  ├── Header (title, supporting text)
  ├── Media (image, video, icon)
  ├── Body (main content)
  ├── Actions (buttons)
  └── Footer (metadata)
</Card>
```

If you can't name the parts, the component is doing too much.

## Props

```ts
interface CardProps {
  // Required
  children: React.ReactNode

  // Optional with defaults
  variant?: 'elevated' | 'outlined' | 'filled'  // default: 'elevated'
  size?: 'sm' | 'md' | 'lg'                     // default: 'md'
  interactive?: boolean                          // default: false

  // Callbacks
  onClick?: (event: MouseEvent) => void
  onAction?: (id: string) => void

  // Composition (slots)
  media?: React.ReactNode
  header?: React.ReactNode
  footer?: React.ReactNode

  // Native attrs passthrough
  as?: 'div' | 'section' | 'article'
  className?: string
  style?: CSSProperties
}
```

Rules:
- **No `any`.** Typed.
- **No `React.FC`.** Destructure props.
- **Required props have no default.** Required means required.
- **One job per prop.** `onClick` clicks; `onAction` does business logic.

## Variants and sizes

Variants are visual styles that change meaning. Sizes are visual scales that don't.

| Variant | When | Visual |
|---|---|---|
| `elevated` | Default | drop shadow |
| `outlined` | Secondary surface | border only |
| `filled` | On-image or busy backgrounds | solid background |

| Size | When | Height |
|---|---|---|
| `sm` | Compact lists, dense tables | 32px |
| `md` | Default | 44px |
| `lg` | Hero sections, marketing | 56px |

A "primary blue button" is a variant + size. Not a separate component.

## States

Every interactive component has these states. Spec each:

- **Default** — at rest
- **Hover** — pointer over
- **Active** — pressed
- **Focus** — keyboard focused (visible ring required)
- **Disabled** — not interactive
- **Loading** — async action in flight
- **Error** — action failed
- **Success** — action completed (transient)

Non-interactive components may have fewer states, but at minimum: default and disabled (if applicable).

## Slots / composition

For complex components, use slots instead of config props:

```tsx
// GOOD: composition
<Card>
  <Card.Header title="Order #123" />
  <Card.Body>...</Card.Body>
  <Card.Actions>
    <Button>View</Button>
  </Card.Actions>
</Card>

// BAD: prop soup
<Card
  title="Order #123"
  body={...}
  primaryAction="View"
  showHeader
  showActions
  showFooter={false}
/>
```

Compound components encode relationships between parts. Consumers customize one slot without re-specifying the rest.

## Controlled vs uncontrolled

For stateful components, expose both:

```ts
interface TabsProps {
  value?: string              // controlled
  defaultValue?: string       // uncontrolled
  onValueChange?: (v: string) => void
}
```

Consumer picks. Warn in dev if both `value` and `defaultValue` are set.

## Accessibility

Every component spec must include:

- **Role** — what semantic role does it fulfill?
- **Keyboard** — Tab order, Enter/Space, Escape, arrow keys (as needed).
- **ARIA** — `aria-label`, `aria-controls`, `aria-expanded`, etc. Only what's needed.
- **Focus management** — where does focus go on open/close/activate?
- **Reduced motion** — what changes for users with reduced motion preference?

## Token usage

List the tokens the component depends on:

- `color.surface.primary` (background)
- `color.text.primary` (body text)
- `space.3` (padding)
- `radius.md` (corner radius)
- `motion.duration.fast` (hover transition)

A component that doesn't use tokens is misusing the design system.

## Output format

Write to: `design/components/<component-slug>.md` AND mirror as Storybook MDX at `.storybook/stories/<component-slug>.mdx`.

Use `docs/templates/component-spec.md` for the structure.
