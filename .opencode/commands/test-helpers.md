---
description: "Author shared test helpers: render wrappers, factories, network mocks, matchers, fixtures. Use to keep tests consistent."
---

# Test Helpers

Build the shared test helper library.

## Process

1. **Inventory** what tests currently repeat (boilerplate, factories, mocks).
2. **Read** existing test files to find duplication.
3. **For each pattern**, author a helper:
   - Render with providers (router, query, theme, i18n, auth)
   - Factory functions for domain objects
   - Network mocks (MSW handlers)
   - Custom matchers (e.g., `toHaveNoA11yViolations`)
   - Date/time helpers
   - Form helpers
4. **Place** in `tests/helpers/` (or framework-appropriate location).
5. **Document** each helper in `docs/qa/test-helpers.md`.
6. **Add** a smoke test for each helper.

Helpers reduce the cost of writing tests. The cheaper tests are to write, the more there will be.

**Verdict: COMPLETE** — helpers ready.
