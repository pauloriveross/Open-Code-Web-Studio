# `design/i18n/`

Per-locale artifacts: UX deltas, glossaries, voice notes, and locale-specific design decisions.

## When to write here

When you `/localize <locale>`, the command produces two outputs:

1. `src/i18n/<locale>.json` (the translated strings)
2. `design/i18n/<locale>-ux-deltas.md` (the visual and flow changes the locale requires)

The UX deltas are critical: translation alone is not localization. A locale may require:

- Layout changes (German is longer; Arabic reads right-to-left)
- Date/time/numeral formatting changes
- Cultural color and icon changes (red is danger in some cultures, celebration in others)
- Plural rule changes
- Text expansion or contraction (plan for ±30%)
- Font fallbacks for non-Latin scripts

## File layout

```
design/i18n/
  README.md
  es-es-ux-deltas.md
  fr-fr-ux-deltas.md
  ja-jp-ux-deltas.md
  ar-sa-ux-deltas.md          (RTL)
  glossary.md                  (project-specific terms and their canonical translations)
```

## Glossary

`glossary.md` is shared across locales. It defines the canonical translation of project-specific terms so every locale uses the same word for "workspace," "project," "billing," etc. Glossaries are living documents; update them as the product vocabulary grows.

## Lifecycle

```
Plan           →  /i18n-audit (readiness check)
Localize       →  /localize <locale>        (writes design/i18n/<locale>-ux-deltas.md)
Maintain       →  /i18n-audit (re-audit on changes)
```
