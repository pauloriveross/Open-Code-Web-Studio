---
description: "Triage flaky tests: identify the root cause, decide quarantine vs fix-now, log to the flakiness log."
---

# Test Flakiness

Triage flaky tests.

## Process

1. **Scan** the last 30 days of test runs for tests that failed at least once and passed at least once.
2. **Rank** by frequency.
3. **For each flaky test**:
   - Read the test and surrounding code
   - Hypothesize the root cause (timing, network, order, shared state, async, time, locale)
   - Reproduce locally if possible
4. **Decide**:
   - **Fix now**: low effort, high impact, blocks release
   - **Quarantine**: mark as `.skip` (or equivalent) and file a ticket
   - **Delete**: if the test is no longer meaningful
5. **Append** the triage to `docs/qa/flakiness-log.md`.
6. **Block** the release if any unquarantined flakies exist above a threshold.

Flaky tests erode trust. Either fix or quarantine, never ignore.

**Verdict: COMPLETE** — flakiness triaged.
