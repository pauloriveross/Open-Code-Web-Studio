---
spec-name: "{{token-group}}"
status: Draft | Approved | Shipped
owner: {{name}}
created: {{date}}
last-updated: {{date}}
---

# {{token-group}} Tokens

## Purpose

{{one-paragraph-purpose}}

## Source

Authored in: `{{path}}`

Generated to:

- `{{output-1}}` (CSS variables)
- `{{output-2}}` (TS constants)

## Hierarchy

```
{{token-group}}
  ├── {{sub-group-1}}
  │     ├── {{token}}
  │     └── {{token}}
  └── {{sub-group-2}}
        └── {{token}}
```

## Tokens

### {{sub-group-1}}

| Token | Value | Type | Theme variants |
|---|---|---|---|
| `{{token}}` | `{{value}}` | {{color/number/etc}} | {{none / light:..., dark:...}} |

### {{sub-group-2}}

...

## Usage

```ts
import { {{token-group}} } from '@/styles/tokens'

const x = {{token-group}}.{{token}}
```

```css
.my-element {
  color: var(--{{token-group}}-{{token}});
}
```

## Accessibility

- Contrast ratios verified for all color pairs: {{link-to-audit}}
- Reduced motion alternatives: {{list}}

## Migration

- **From:** {{old-name}} — replaced in {{version}}
- **To:** `{{new-name}}`
- **Codemod:** `{{codemod-command}}`
