---
name: i18n
description: "Set up and audit internationalization for a frontend app. Use when planning multi-locale support, adding a new locale, or running `/i18n-audit`. Covers catalog structure, pluralization, gender, RTL, and lazy loading of locales."
license: MIT
---

# i18n

Internationalization is the engineering work that lets the app be translated and adapted to different locales without code changes. Localization is the actual translation.

## When to use this skill

- Planning multi-locale support for a new app.
- Adding a new locale.
- Auditing existing i18n health (`/i18n-audit`).
- Authoring an FDSD with a Localization section.

## Catalog structure

Use ICU MessageFormat. JSON, nested:

```json
{
  "cart": {
    "title": "Cart",
    "items": "{count, plural, =0 {No items} one {# item} other {# items}}",
    "checkout": "Checkout",
    "errors": {
      "empty": "Your cart is empty"
    }
  }
}
```

Keys: `<feature>.<component>.<slot>`. Once shipped, keys are public API.

## Pluralization

Always use the ICU `plural` form, never hand-rolled:

```json
"items": "{count, plural, =0 {No items} one {# item} other {# items}}"
```

Languages with more than two plurals (e.g., Russian, Polish, Arabic) require ICU — `count === 1` logic breaks them.

## Gender and selects

```json
"greeting": "{gender, select, male {Hello, sir} female {Hello, madam} other {Hello}}"
```

Use `select` for any case where the translation depends on a non-plural category.

## Numbers, dates, and currencies

Never hardcode `'en-US'` or `'DD/MM/YYYY'`. Use the platform's locale-aware formatters:

```ts
new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount)
new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(d)
new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(-1, 'day')
```

## RTL support

- Use logical CSS properties: `margin-inline-start`, not `margin-left`.
- Test with `dir="rtl"`.
- Icons that point (arrows, chevrons) need RTL variants or `transform: scaleX(-1)`.
- Avoid images with baked-in text direction.

## Lazy loading locales

Don't ship 50 locales in the initial bundle. Load on demand:

```ts
async function loadMessages(locale: Locale) {
  const messages = await import(`./locales/${locale}.json`)
  i18n.addResourceBundle(locale, 'translation', messages.default)
}
```

## Fallback chain

```
user-preference → accept-language → app default → "translation key" (dev only)
```

- In **dev**, surface missing keys (key itself) so the developer notices.
- In **prod**, surface the source-language string so users see something coherent.

## Pseudolocale for testing

Add `en-XA` (accented) and/or `en-XB` (longer with padding) to expose:

- Hardcoded strings (will show in the pseudo-translation).
- Layout issues (longer strings break grids).
- Direction assumptions (combining with `dir="rtl"` test).

Run visual regression on the pseudolocale in CI.

## Adding a new locale

1. Generate the catalog from source (run `i18n:extract`).
2. Create `locales/<new-locale>.json` with all keys at empty string (or fallback to source).
3. Send to translation.
4. Import the translation.
5. Add `<new-locale>` to the locale switcher.
6. Test the new locale in QA (visual regression + manual).
7. Update the FDSD to mark the locale as supported.

## Output format

- Catalog: `locales/<locale>.json` or `src/locales/<locale>.json`
- Extraction: `npm run i18n:extract`
- Validation: `npm run i18n:validate` (fails if keys are missing per enabled locale)

## Anti-patterns

- `t('Hello, ' + name)`. Translation needs word-order flexibility.
- Hardcoded locale (`'en-US'`).
- Translating in JSX. Strings go in the catalog.
- Pseudo-locale that doesn't catch real issues.
- Adding locales without a translation pipeline. The infrastructure without content is theater.
