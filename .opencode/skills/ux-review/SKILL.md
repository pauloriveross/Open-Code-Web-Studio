---
name: ux-review
description: "Conduct a heuristic review of a frontend surface (page, flow, or component). Use when running `/ux-review`, `/design-review`, or before a release. Covers Nielsen heuristics, accessibility, mobile, and studio-specific patterns."
license: MIT
---

# UX Review

A structured review of a frontend surface against usability heuristics, accessibility, and project-specific patterns. Output is a list of findings with severity, evidence, and recommendations.

## When to use this skill

- Running `/ux-review` or `/design-review`.
- Before a major release.
- After usability testing (`/usability-test-report`).
- When a feature feels off and you want a fresh look.

## The 10 Nielsen heuristics (with translation)

1. **Visibility of system status** — the user always knows what's happening.
2. **Match between system and the real world** — speak the user's language, not jargon.
3. **User control and freedom** — undo, cancel, escape.
4. **Consistency and standards** — same words, same actions, same places.
5. **Error prevention** — make it hard to do the wrong thing.
6. **Recognition rather than recall** — show, don't make the user remember.
7. **Flexibility and efficiency of use** — accelerators for power users, simplicity for new users.
8. **Aesthetic and minimalist design** — no irrelevant information.
9. **Help users recognize, diagnose, and recover from errors** — plain language, suggest a fix.
10. **Help and documentation** — searchable, task-oriented, examples.

## Studio-specific patterns to check

Beyond Nielsen, our studio cares about:

### Loading

- Every async action has a loading state. No silent waits.
- Loading indicators appear within 100ms of the action.
- Skeleton loaders match the eventual content shape.

### Empty states

- Every list/table/grid has an empty state.
- Empty state explains what would go here and how to add the first item.
- Empty state has a primary CTA.

### Errors

- Errors are written in plain language.
- Errors include a recovery action.
- Form errors are inline, adjacent to the field.
- Network errors are not "Something went wrong" — they say "Can't reach the server. Check your connection."

### Mobile

- Touch targets ≥ 44×44px (Apple HIG) or 48×48dp (Material).
- Bottom-fixed navigation on mobile where appropriate.
- No horizontal scroll.
- Modals become full-screen sheets on mobile.

### Forms

- Labels are always visible (or in placeholder only if the field is also labeled).
- Required fields are marked, not unmarked.
- The submit button is reachable from any field (no scroll required to find it).
- Validation happens on blur, not on every keystroke.
- Submission shows progress, then success or error inline.

### Information architecture

- The user can answer "where am I?" within 1 second of landing.
- The primary action is visible without scrolling on desktop.
- The nav doesn't have more than 7 items in the primary level.

## Process

1. **Pick a surface.** A page, a flow, a component.
2. **Walk through the primary task.** Can you do it?
3. **Walk through the 10 heuristics.** Find issues.
4. **Walk through the studio patterns.** Find issues.
5. **Test on mobile.** Find issues.
6. **Test with keyboard only.** Find issues.
7. **Test with a screen reader.** Find issues.
8. **Score and prioritize.**

## Severity scale

- **Critical** — blocks the primary task. Fix now.
- **Serious** — significant friction. Fix before release.
- **Moderate** — workaround exists. Fix this sprint.
- **Minor** — polish. Backlog.
- **Praise** — exceptional pattern worth documenting.

## Output format

Write to: `docs/reviews/ux-{{surface-slug}}-{{date}}.md`

Use a structure like `docs/templates/a11y-audit.md` but adapted:

1. Summary (counts by severity)
2. Methodology
3. Findings (one per issue, with severity, evidence, recommendation)
4. Praise (notable patterns to keep)
5. Recommendations (prioritized)
6. Sign-off

## Anti-patterns

- Reviewing without the FDSD or component spec. The review should compare the implementation to the design.
- Severity inflation. Not every issue is Critical.
- "I would do it differently" is not a finding. Findings cite a heuristic, pattern, or principle.
- Reviewing only the happy path. The empty, error, and loading states are where the most issues live.
