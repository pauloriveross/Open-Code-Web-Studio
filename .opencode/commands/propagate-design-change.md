---
description: "Propagate a design change to all dependent artifacts (FDSDs, tokens, components, tests, docs). Use after a breaking change to the design system."
---

# Propagate Design Change

When a design change cascades, drive the update through all dependent artifacts.

## Usage

`/propagate-design-change <fdsd-or-token>`

## Process

1. **Identify the change.** Read the file the user pointed to and detect what changed.
2. **Find dependents** by:
   - Grep for references in other FDSDs.
   - Grep for imports in `src/`.
   - Grep for token names in `design/tokens/`.
   - Grep for component prop names in tests.
3. **List impacts** in 4 buckets:
   - **FDSDs** — which other systems reference this?
   - **Code** — which components, hooks, routes use it?
   - **Tests** — which test files cover it?
   - **Docs** — which user-facing docs mention it?
4. **For each impact**, draft the update. Show the user. Wait for approval.
5. **Update `production/active.md`** with a note about the propagating change.

Don't make code changes outside the user's explicit scope. If the change is breaking, recommend a migration story.

**Verdict: COMPLETE** — change propagated.
