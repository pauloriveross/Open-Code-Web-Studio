---
title: "{{system-name}}"
status: Draft
owner: "{{owner}}"
created: "{{date}}"
last-updated: "{{date}}"
---

# {{system-name}}

## 1. Overview

{{one-paragraph-description}}

## 2. Goals and Non-Goals

### Goals

- {{goal-1}}
- {{goal-2}}
- {{goal-3}}

### Non-Goals

- {{non-goal-1}}
- {{non-goal-2}}

## 3. API Contract

### Types

```ts
// {{type-descriptions}}
```

### Methods / Endpoints

```
{{method}} {{path}}
  request: {{request-shape}}
  response: {{response-shape}}
  errors: {{error-cases}}
```

### Events

```
{{event-name}}
  payload: {{payload-shape}}
```

### Component Props

```ts
interface {{Component}}Props {
  // ...
}
```

## 4. States and Edge Cases

| State | Trigger | User-visible behavior |
|---|---|---|
| Loading | Initial mount, refetch | {{behavior}} |
| Empty | Zero results | {{behavior}} |
| Error | Network / validation | {{behavior}} |
| Stale | Cached data past staleTime | {{behavior}} |
| Partial | Some dependencies failed | {{behavior}} |
| Rate-limited | 429 response | {{behavior}} |
| Offline | navigator.onLine = false | {{behavior}} |
| Permission denied | 401 / 403 | {{behavior}} |
| Concurrent edit | Optimistic conflict | {{behavior}} |

## 5. Dependencies

- {{other-systems}}
- {{third-party-libraries}}
- {{backend-services}}
- {{storage}}

## 6. Performance Budget

- **Latency:** p50 ≤ {{X}}ms, p95 ≤ {{Y}}ms
- **Bundle size:** initial ≤ {{A}}kb, lazy chunks ≤ {{B}}kb
- **Memory:** heap ≤ {{M}}mb
- **Network:** ≤ {{N}} requests per page, payload ≤ {{P}}kb
- **Core Web Vitals:** LCP ≤ {{L}}s, INP ≤ {{I}}ms, CLS ≤ {{C}}

## 7. Accessibility

- **Keyboard:** {{interactions}}
- **Screen reader:** {{announcements}}
- **Focus management:** {{strategy}}
- **Color & contrast:** {{pairs}}
- **Motion:** {{reduced-motion-story}}
- **ARIA:** {{usage}}

## 8. Open Questions

- [ ] {{question}} — owner: {{name}} — due: {{date}}
- [ ] {{question}} — owner: {{name}} — due: {{date}}
