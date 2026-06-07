# Design Tokens Standards

Applies to files matching `design/tokens/**` and any token references in `src/styles/**`.

## What Are Design Tokens?

Design tokens are the **named values** that represent design decisions: colors, typography, spacing, motion, elevation, radius, z-index, etc. They are the source of truth that flows from `design/tokens/` into CSS, JS, Swift, Kotlin, and any other platform.

## Rules

### 1. Tokens Are Hierarchical

```json
{
  "color": {
    "surface": { "primary": "...", "secondary": "...", "tertiary": "..." },
    "text": { "primary": "...", "muted": "...", "inverse": "..." },
    "border": { "default": "...", "strong": "..." }
  },
  "space": { "1": "4px", "2": "8px", "3": "12px", "4": "16px", "6": "24px", "8": "32px" },
  "radius": { "sm": "4px", "md": "8px", "lg": "16px", "full": "9999px" }
}
```

The hierarchy reflects intent. `color.text.muted` is more meaningful than `color.gray-500`.

### 2. Semantic, Not Literal

```json
// GOOD
{ "color": { "text": { "primary": "#0a0a0a" } } }

// BAD
{ "color": { "gray": { "900": "#0a0a0a" } } }
```

The semantic name is what consumers reference. The hex value can change without renaming. If you need a literal scale (e.g., for chart palettes), keep it separate from the semantic tokens.

### 3. Theme Variants Extend the Base

```json
{
  "color": {
    "text": {
      "primary": { "value": "#0a0a0a", "themes": { "dark": "#f5f5f5" } }
    }
  }
}
```

The same key resolves to different values per theme. Tools like Style Dictionary generate the platform outputs.

### 4. Numeric Scales Are 4px / 8px Based

Spacing, sizing, and typography follow a 4px or 8px scale. No `13px`, no `7px`. The scale is a tool, not a prison — when a design needs to break the scale, document why and add a token with a clear name (`space-3-5` if 14px is meaningful).

### 5. Motion Tokens Have Duration and Easing

```json
{
  "motion": {
    "duration": { "fast": "120ms", "base": "200ms", "slow": "320ms" },
    "easing": { "standard": "cubic-bezier(0.2, 0, 0, 1)", "decelerate": "cubic-bezier(0, 0, 0, 1)" }
  }
}
```

Component animations reference `motion.duration.base` and `motion.easing.standard`, not literal milliseconds.

### 6. Elevation and Shadow Tokens

```json
{
  "elevation": {
    "1": "0 1px 2px rgba(0,0,0,0.05)",
    "2": "0 4px 12px rgba(0,0,0,0.08)",
    "3": "0 12px 32px rgba(0,0,0,0.12)"
  }
}
```

Three levels is usually enough. More levels = visual chaos.

### 7. Tokens Are Generated, Not Authored Per Platform

Source: `design/tokens/*.json` (or `.ts`).

Generated: CSS variables (`src/styles/tokens.css`), TS constants (`src/styles/tokens.ts`), platform-specific formats if needed.

A pre-commit hook regenerates the platform outputs. Manual edits to generated files are reverted by the build.

### 8. Token Changes Require an ADR

A token is part of the design system. Renaming, splitting, or removing a token is a breaking change. The process:

1. Update the source token.
2. Run the codemod / build to update references.
3. Update the affected FDSDs and component specs.
4. Document the change in an ADR or design changelog.

### 9. Theme Toggles Don't Re-render the World

Switching themes is a `[data-theme]` attribute change on `<html>`. CSS variables flip. No re-mount, no flash of unstyled content.

```ts
document.documentElement.setAttribute('data-theme', next)
```

### 10. Tokens Are Accessible

Token pairs are checked for contrast at design time:

- `text.primary` on `surface.primary` ≥ 4.5:1
- `text.muted` on `surface.primary` ≥ 4.5:1
- `border.default` against its background ≥ 3:1

Failed pairs block the build.

## Anti-Patterns

- A `colors.json` with 200 hex values, no names.
- Two token systems (one for the design tool, one for code) drifting apart.
- Tokens that are never used. Audit quarterly.
- Hardcoded values in components: `color: #3b82f6;`. Always reference tokens.
- Renaming a token without a codemod. References break silently.
