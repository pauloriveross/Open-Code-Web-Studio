---
name: a11y-audit
description: "Conduct a WCAG-based accessibility audit of a frontend page, component, or feature. Use when running `/a11y-audit`, before a release, or when authoring an FDSD. Covers WCAG 2.1 AA checklist, keyboard audit, screen reader walkthrough, and color contrast."
license: MIT
---

# Accessibility Audit

A structured walkthrough of a frontend surface against WCAG 2.1 AA, with reproducible findings and prioritized recommendations.

## When to use this skill

- Before a release (per the release checklist).
- After a major feature ships.
- When authoring an FDSD (§7 Accessibility).
- When `/a11y-audit` is invoked.

## Quick checks (run first)

1. **Automated scan** — axe DevTools, Lighthouse, or `axe-core` in CI.
2. **Keyboard only** — unplug the mouse. Can you reach and operate everything?
3. **Zoom to 200%** — does the layout still work?
4. **Color contrast** — sample every text/background pair.
5. **Forms** — every input has a label.

## The four principles (POUR)

### Perceivable

- Text alternatives for non-text content (1.1.1).
- Captions and transcripts for media (1.2.x).
- Content is presentable in different ways without losing meaning (1.3.x).
- Distinguishable: 4.5:1 contrast for text, 3:1 for UI components (1.4.x).

### Operable

- Keyboard accessible (2.1.x). No keyboard traps.
- Enough time: no timeouts without warnings, pause/stop for moving content (2.2.x).
- Seizure-safe: no content flashes more than 3 times/sec (2.3.x).
- Navigable: skip links, descriptive titles, visible focus (2.4.x).
- Input modalities: pointer cancellation, target size ≥ 24×24 (recommended 48×48) (2.5.x).

### Understandable

- Readable: language declared, unusual words explained (3.1.x).
- Predictable: consistent navigation, no surprise context changes (3.2.x).
- Input assistance: error identification, labels, suggestions (3.3.x).

### Robust

- Compatible with current and future assistive tech (4.1.x). Valid HTML, proper ARIA, status announcements.

## Keyboard audit (manual)

For each interactive element on the page:

| Element | Reachable via Tab | Activates with | Result |
|---|---|---|---|
| Skip link | first focus | Enter | jumps to main |
| Nav items | yes | Enter | navigates |
| Form fields | yes | type | editable |
| Buttons | yes | Space/Enter | activates |
| Custom widgets | check | check | check |

Look for:
- Focus order matches visual order.
- Focus is always visible.
- No keyboard traps (can you tab out?).
- Modals trap focus and return it on close.

## Screen reader walkthrough

Test with at least one: VoiceOver (macOS/iOS), NVDA (Windows), Orca (Linux), TalkBack (Android).

For each screen:
1. Page load announcement — title, landmarks.
2. Headings — proper hierarchy (h1 → h2 → h3, no skipping).
3. Landmarks — `<header>`, `<nav>`, `<main>`, `<footer>` present.
4. Forms — labels announced, errors announced, required state announced.
5. Live regions — toasts, validation errors announced.

## Color contrast

| Pair | FG | BG | Ratio | Required | Status |
|---|---|---|---|---|---|
| Body text | #0a0a0a | #ffffff | 19.5:1 | 4.5:1 | Pass |
| Muted text | #6b7280 | #ffffff | 4.83:1 | 4.5:1 | Pass |
| UI element | #3b82f6 | #ffffff | 3.6:1 | 3:1 | Pass |

Use WebAIM Contrast Checker or Stark.

## Severity scale

- **Critical** — blocks access for a group of users. Fix immediately.
- **Serious** — significant barrier. Fix before release.
- **Moderate** — workaround exists but is non-obvious. Fix this sprint.
- **Minor** — polish. Backlog.

## Output format

Write to: `docs/audits/a11y-{{target-slug}}-{{date}}.md`

Use `docs/templates/a11y-audit.md` as the structure.
