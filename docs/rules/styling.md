# Styling Standards

Applies to files matching `src/styles/**` and any global stylesheets, token files, or theme definitions.

## Principles

1. **Tokens over hardcoded values.** Every color, size, font, duration, easing, z-index, and shadow is a named token. No magic numbers in component code.
2. **No `!important`.** Ever. If specificity is wrong, fix specificity.
3. **Theming-friendly.** All values resolve through tokens that can be overridden per theme.
4. **Reduced motion is mandatory.** Animations respect `prefers-reduced-motion`.
5. **Dark mode is mandatory.** All components must work in both light and dark mode without per-component overrides.

## Rules

### 1. Tokens Live in `design/tokens/`

The token source of truth is `design/tokens/*.json` or `*.ts`. Generated CSS variables, TS constants, or framework-specific formats flow from there.

```ts
// design/tokens/colors.ts
export const colors = {
  surface: {
    primary: 'var(--color-surface-primary)',
    secondary: 'var(--color-surface-secondary)',
  },
  text: {
    primary: 'var(--color-text-primary)',
    muted: 'var(--color-text-muted)',
  },
  // ...
}
```

### 2. CSS Variables for Runtime Theming

```css
:root {
  --color-surface-primary: #ffffff;
  --color-text-primary: #0a0a0a;
}

[data-theme='dark'] {
  --color-surface-primary: #0a0a0a;
  --color-text-primary: #f5f5f5;
}
```

Components reference variables, never literals.

### 3. No Hardcoded Values in Component Styles

```css
.button {
  /* BAD */
  background: #3b82f6;
  padding: 12px 16px;

  /* GOOD */
  background: var(--color-action-primary);
  padding: var(--space-3) var(--space-4);
}
```

### 4. No `!important`

Specificity should be expressible. If you need `!important`, you have a selector problem. Fix the selector.

### 5. Animations Respect `prefers-reduced-motion`

```css
.fade-in {
  animation: fade-in 200ms ease-out;
}

@media (prefers-reduced-motion: reduce) {
  .fade-in {
    animation: none;
  }
}
```

Or in JS with a media query listener.

### 6. Z-Index Is Tokenized

`z-index: 9999` is a code smell. Use semantic layers:

```ts
export const zIndex = {
  base: 0,
  dropdown: 10,
  sticky: 20,
  modal: 100,
  toast: 200,
  tooltip: 300,
}
```

### 7. Spacing Is a Scale

`margin: 13px` is wrong. Use a 4px or 8px scale (`space-1` through `space-12`).

### 8. Typography Is a System

```ts
export const typography = {
  body: { fontFamily: 'var(--font-sans)', fontSize: 'var(--text-base)' },
  heading: { fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xl)', fontWeight: 600 },
  // ...
}
```

No per-component font sizes.

### 9. Color Contrast Enforced

The token system should include contrast-checked pairs:

```ts
export const pairs = {
  textOnSurface: { foreground: 'text.primary', background: 'surface.primary', ratio: 16.0 },
  // ...
}
```

CI checks token pairs against WCAG AA (4.5:1 for text, 3:1 for UI).

### 10. No Inline Styles for Theming

Inline styles bypass the cascade and the theme. Use class names.

## Anti-Patterns

- A `colors.scss` with 200 hex values, half of which are duplicates.
- Two themes that ship different component trees.
- Z-index wars.
- Animations that ignore user preferences.
- Hardcoded breakpoints in components. Use the responsive token system.
