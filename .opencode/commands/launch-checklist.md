---
description: "Author the launch checklist: everything that has to be true on launch day, not just for the release itself."
---

# Launch Checklist

Beyond the release itself: marketing, support, comms, legal, and observability.

## Process

1. **Read** `docs/templates/launch-checklist.md`.
2. **For each item**, mark PASS / FAIL / N/A with evidence:
   - Marketing site updated
   - Landing pages live
   - Pricing and plans published (if applicable)
   - Email/newsletter sent (or scheduled)
   - Social posts scheduled
   - Press / blog post live
   - Support docs and FAQs updated
   - Support team trained
   - Status page configured
   - Dashboards and alerts configured
   - Error budget tracking enabled
   - On-call schedule live
   - Legal review (ToS, privacy, GDPR/CCPA)
   - Analytics and conversion tracking verified
   - A/B tests wired
3. **Output** to `production/launches/<launch>/checklist.md`.
4. **Output verdict** on the first line: `[LAUNCH]: GO` or `NO-GO` or `CONDITIONAL`.

The release can be green and the launch still fail. Cover both.

**Verdict: COMPLETE** — launch checklist delivered.
