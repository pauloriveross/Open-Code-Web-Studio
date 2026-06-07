---
description: "Break one epic into stories. Each story is small, testable, and independently shippable behind a feature flag."
---

# Create Stories

Decompose one epic into stories.

## Usage

`/create-stories <epic-slug>`

## Process

1. **Read** the epic and the relevant FDSDs.
2. **Read** `docs/templates/story.md`.
3. **Slice vertically**, not horizontally. A story ships a thin slice of the user flow end-to-end, even if limited.
4. **For each story**, draft:
   - Title and slug
   - User Story (As a…, I want…, so that…)
   - Acceptance Criteria (Given/When/Then or bullets)
   - Test Plan (unit, integration, e2e)
   - Definition of Done
   - Estimate (S/M/L or points)
   - Dependencies
5. **Order** stories by dependency, not by user-facing order.
6. **Output** to `production/stories/<story-slug>.md`.
7. **Show the drafts** to the user. Wait for approval.

Aim for stories that fit in 0.5-3 days. If a story is bigger, slice it again.

**Verdict: COMPLETE** — stories produced.
