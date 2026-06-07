---
description: "Audit i18n readiness: externalized strings, locale support, RTL, plural rules, font fallbacks, formatting. Output: pass/fail per check."
---

# I18n Audit

Audit the app for internationalization readiness.

## Process

1. **Scan** for hardcoded strings (not pulled from the i18n catalog).
2. **Check**:
   - All user-facing strings come from the catalog
   - Catalog covers all supported locales
   - Plural rules handled (CLDR, not naive `s` suffix)
   - Date/time/numeral formatting uses `Intl` (or framework equivalent)
   - Currency handling is locale-aware
   - RTL support (CSS logical properties, no `margin-left`)
   - Font fallback for non-Latin scripts
   - Layout accommodates ~30% text expansion (German) and ~30% contraction (Chinese)
   - No string concatenation for sentences (use ICU MessageFormat or similar)
   - Accessibility text (alt, aria-label) is localized
3. **Output** `docs/reviews/i18n-audit-<date>.md` with findings by severity.
4. **For each failure**, propose a fix.

i18n is expensive to retrofit. Build it in from the start; audit before every major release.

**Verdict: COMPLETE** — i18n audit produced.
