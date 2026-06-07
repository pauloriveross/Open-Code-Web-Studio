---
description: "Check that a change stays within the scope of its story. Verdict on first line. Catches scope creep early."
---

# Scope Check

Verify a diff or branch stays within the scope of its story.

## Process

1. **Get the diff** and the story.
2. **For each changed file**, classify:
   - **In scope**: directly serves an acceptance criterion in the story.
   - **Tangent**: touches the same area but not in scope (e.g., refactor of a nearby component).
   - **Out of scope**: unrelated to the story.
3. **Output verdict** on the first line: `[SCOPE-CHECK]: IN SCOPE` or `SCOPE CREEP` or `REJECT`.
4. **Below the verdict**, list each out-of-scope change with a recommendation:
   - Split into a new story
   - Defer to a refactor story
   - Explicitly expand the current story (and warn)

Don't merge code that violates scope. Scope creep is the leading cause of "we shipped late and buggy."

**Verdict: COMPLETE** — scope checked.
