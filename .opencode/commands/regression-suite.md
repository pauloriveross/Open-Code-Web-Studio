---
description: "Author or update the regression suite: the canonical set of tests that must always pass."
---

# Regression Suite

Maintain the regression suite.

## Process

1. **List** existing test files and what they cover.
2. **Identify**:
   - Gaps in critical flows (e.g., auth, checkout, search, save)
   - Tests that overlap
   - Tests that are flaky (consult `test-flakiness` log)
   - Tests that take too long
3. **For each gap**, draft a test (or a test plan if too large).
4. **Output** `docs/qa/regression-suite.md` with:
   - Test ID
   - What it covers
   - Where it lives
   - Who owns it
   - Last run status
5. **Recommend** an owner for orphan tests.

The regression suite is a contract. Don't add flaky tests to it; quarantine them and fix them first.

**Verdict: COMPLETE** — regression suite updated.
