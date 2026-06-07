---
component: {{ComponentName}}
status: Draft | Approved | Shipped
owner: {{name}}
created: {{date}}
last-updated: {{date}}
---

# {{ComponentName}}

## Purpose

{{one-sentence-purpose}}

## Visual

{{screenshot-or-figma-link}}

## Anatomy

- **Root:** {{root-element}}
- **Parts:** {{list-of-named-parts}}

## Props

```ts
interface {{ComponentName}}Props {
  // Required
  // Optional with defaults
  // Callbacks
  // Slot props
}
```

## Variants

| Variant | When to use | Visual |
|---|---|---|
| `{{variant-1}}` | {{when}} | {{screenshot}} |
| `{{variant-2}}` | {{when}} | {{screenshot}} |

## Sizes

| Size | Dimensions | Use case |
|---|---|---|
| `{{size-1}}` | {{dimensions}} | {{use-case}} |

## States

| State | Visual | When |
|---|---|---|
| Default | {{screenshot}} | {{when}} |
| Hover | {{screenshot}} | {{when}} |
| Active | {{screenshot}} | {{when}} |
| Focus | {{screenshot}} | {{when}} |
| Disabled | {{screenshot}} | {{when}} |
| Loading | {{screenshot}} | {{when}} |
| Error | {{screenshot}} | {{when}} |

## Behavior

- {{behavior-1}}
- {{behavior-2}}

## Slots / Composition

- `{{slot-name}}` — {{purpose}}
- `{{slot-name}}` — {{purpose}}

## Controlled vs Uncontrolled

- **Controlled:** {{api}}
- **Uncontrolled:** {{api}}
- **Default:** {{which-and-when}}

## Accessibility

- **Role:** {{role}}
- **Keyboard:** {{interactions}}
- **ARIA:** {{usage}}
- **Focus management:** {{strategy}}
- **Reduced motion:** {{strategy}}

## i18n

- All strings in catalog under key `{{prefix}}`.
- Pluralization: {{where}}
- RTL: {{considerations}}

## Responsive

- **Mobile:** {{layout}}
- **Tablet:** {{layout}}
- **Desktop:** {{layout}}

## Token Usage

- `{{token-1}}` for {{purpose}}
- `{{token-2}}` for {{purpose}}

## Storybook

- Stories: Default, {{variant-1}}, {{variant-2}}, Disabled, Loading
- Docs: this file linked via MDX

## Open Questions

- [ ] {{question}} — owner: {{name}}
