---
baseline-id: {{id}}
target: {{component-or-page}}
date: {{date}}
tool: Chromatic | Percy | Playwright + pixelmatch
branch: {{branch}}
commit: {{commit}}
---

# Visual Regression Baseline — {{target}}

## Components Captured

| Story | Viewport | Theme | Notes |
|---|---|---|---|
| {{story}} | {{viewport}} | {{theme}} | {{notes}} |
| {{story}} | {{viewport}} | {{theme}} | {{notes}} |

## Viewports

- Mobile: 375×667
- Tablet: 768×1024
- Desktop: 1280×800
- Wide: 1920×1080

## Themes

- Light
- Dark

## States Captured

For each story:

- [ ] Default
- [ ] Hover (where applicable)
- [ ] Active / pressed
- [ ] Focus
- [ ] Disabled
- [ ] Loading
- [ ] Error
- [ ] Empty

## Locale Variants

- [ ] en
- [ ] es
- [ ] pseudo (en-XA)

## Reduced Motion

- [ ] Captures with `prefers-reduced-motion: reduce`

## Threshold

- **Pixel diff threshold:** {{X}}%
- **Anti-aliasing diff:** ignored

## Approval

- [ ] {{name}}, {{date}}
- [ ] Snapshots stored in {{location}}
