---
description: "Localize strings for a target locale. Use when adding a new language. Output: a translation file and a list of locale-specific UX changes."
---

# Localize

Localize the app for a new locale.

## Usage

`/localize <locale>` (e.g., `es-ES`, `fr-FR`, `ja-JP`)

## Process

1. **Read** the current i18n catalog (`src/i18n/<base-locale>.json` or equivalent).
2. **Read** `docs/rules/i18n.md` and `docs/templates/i18n-catalog.md`.
3. **For each string**, produce a translation. Flag any that need cultural adaptation (not just translation):
   - Date/time formats
   - Number formats
   - Currency
   - Plural rules
   - Truncation and length (German is longer; Chinese is shorter)
   - Reading direction (RTL support)
   - Cultural color meaning (red ≠ danger everywhere)
4. **Output** to `src/i18n/<locale>.json` (or framework equivalent).
5. **Produce a locale UX delta** at `design/i18n/<locale>-ux-deltas.md` listing every visual or flow change the locale requires.
6. **Show the user** a sample of the translated UI on a key page.
7. **Hand off** to the framework specialist for wiring.

Never auto-translate without review. Translation is design, not just string substitution.

**Verdict: COMPLETE** — locale added.
