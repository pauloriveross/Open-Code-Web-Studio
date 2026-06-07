# `design/tokens/`

Design tokens — the named, semantic values for color, spacing, typography, motion, elevation, and other design decisions.

## Why tokens

Tokens make the design system **changeable**. To rebrand, edit the token files; the rest of the app follows. To dark-mode, swap the token values; components don't change.

## Token categories

| File | What it contains |
| --- | --- |
| `color.json` (or `.css` / `.ts`) | Color palette, semantic colors, theme variants |
| `spacing.json` | Spacing scale (4px grid by default) |
| `typography.json` | Font families, sizes, weights, line heights |
| `motion.json` | Durations, easings |
| `elevation.json` | Shadows, z-index scale |
| `radius.json` | Border radius scale |
| `breakpoints.json` | Responsive breakpoints |
| `index.json` | The aggregated token set |

## File formats

The studio supports any one of these formats; pick one and be consistent:

- **CSS variables** (preferred for web) — `tokens.css`
- **JSON** — language-agnostic, easy to consume
- **TypeScript** — typed mirror for autocomplete (see `src/react-vite/src/styles/tokens.ts`)

If you have both CSS and TS, the CSS is the source of truth and the TS file is generated.

## Token naming

Use semantic names, not literal values:

- `color.fg.primary` — not `color.gray.900`
- `space.gutter` — not `space.16`
- `motion.duration.base` — not `motion.200ms`

Semantic names survive re-themes. Literal names don't.

## Lifecycle

```
Draft     →  /design-system <x>            (FDSD references tokens)
Live      →  /propagate-design-change      (when tokens change)
Audit     →  /consistency-check            (verify all components use tokens)
```
