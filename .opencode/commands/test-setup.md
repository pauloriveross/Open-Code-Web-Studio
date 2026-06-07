---
description: "Scaffold test infrastructure: runners, fixtures, helpers, mocks, CI hooks."
---

# Test Setup

Bootstrap the test infrastructure.

## Process

1. **Detect** the framework and existing test setup.
2. **Read** `docs/rules/testing.md`.
3. **Scaffold**:
   - Test runner config
   - Setup file (jest.setup.ts / vitest.setup.ts)
   - Test utilities (render helpers, factories)
   - Mock strategy (MSW for network, vi.mock / jest.mock for modules)
   - Fixture strategy
   - Coverage thresholds
   - CI workflow
4. **Verify** with a sample test.
5. **Document** in `docs/qa/test-setup.md` with the rationale for each choice.

The setup is opinionated. Don't spread the config across many files; one place to change.

**Verdict: COMPLETE** — test setup ready.
