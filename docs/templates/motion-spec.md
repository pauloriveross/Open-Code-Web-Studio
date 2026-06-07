---
spec-name: "{{motion-name}}"
status: Draft | Approved | Shipped
owner: {{name}}
created: {{date}}
---

# {{motion-name}}

## Purpose

{{what-this-motion-communicates}}

## Trigger

{{what-causes-the-motion}}

## Properties

| Property | Value | Token |
|---|---|---|
| Duration | {{ms}} | `motion.duration.base` |
| Easing | {{easing-curve}} | `motion.easing.standard` |
| Delay | {{ms}} | — |
| Direction | {{forward | reverse | both}} | — |
| Fill mode | {{forwards | backwards | both}} | — |

## Curve

```
{{ascii-or-link-to-curve-visualization}}
```

## Sequence

```
{{timeline-of-property-changes}}
```

## Reduced Motion

When `prefers-reduced-motion: reduce`:

- Strategy: {{disable | crossfade | opacity-only | instant}}
- Fallback duration: {{ms}}

## Accessibility

- Announced to screen readers: {{yes/no, why}}
- Disables on focus: {{yes/no, why}}

## Token Dependencies

- `motion.duration.{{token}}`
- `motion.easing.{{token}}`

## Open Questions

- [ ] {{question}} — owner: {{name}}
