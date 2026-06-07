# Component Standards

Applies to files matching `src/components/**` and `src/ui/**`.

## Definition

A **component** is a reusable, composable UI element that:

- Receives all behavior and appearance from props.
- Renders deterministically given the same props and context.
- Does not own business state, network, or persistence.

## Rules

### 1. Pure When Possible

Components must be functions of `(props, context) → JSX`. Side effects (data fetching, storage, subscriptions) live in hooks, the data layer, or a parent — not in the component body.

### 2. Props Must Be Typed

```ts
interface UserCardProps {
  user: User
  onSelect?: (id: UserId) => void
  variant?: 'compact' | 'full'
  className?: string
}
```

No `any`. No `React.FC` (it hides generic props and adds implicit `children`). Use explicit destructuring.

### 3. Composition Over Configuration

Prefer:

```tsx
<Card>
  <Card.Header title="..." />
  <Card.Body>...</Card.Body>
</Card>
```

Over:

```tsx
<Card title="..." body={...} showHeader showFooter footer={...} />
```

Compound components encode relationships between parts and let consumers customize one slot without re-specifying the rest.

### 4. Accessibility Is Non-Negotiable

- Every interactive element is a real `<button>`, `<a>`, `<input>`, or `role="button"`.
- Every form control has a `<label>` (visible or `aria-label`).
- Images have `alt` (or `alt=""` for decorative).
- Focus management: visible focus ring, no `outline: none` without a replacement.
- Color contrast 4.5:1 (text) and 3:1 (UI).

### 5. No Hardcoded Strings

- All user-visible strings come from a copy source (i18n catalog or component spec).
- Numbers (sizes, durations, colors) come from tokens, not literals.

### 6. No Business Logic in Render

```tsx
// BAD: logic in render
function Price({ cents, currency }) {
  const formatted = new Intl.NumberFormat('en', { style: 'currency', currency }).format(cents / 100)
  return <span>{formatted}</span>
}

// GOOD: extracted helper
import { formatMoney } from '@/core/format'
function Price({ cents, currency }) {
  return <span>{formatMoney(cents, currency)}</span>
}
```

The render is a layout decision. The formatting is a business decision.

### 7. No Direct DOM Manipulation

If you need to imperatively manipulate the DOM (focus, scroll, measure), use a `ref`. Never `document.querySelector` from inside a component.

### 8. No Global Event Listeners

`window.addEventListener` from a component creates leaks. Use a hook that cleans up on unmount, or hoist the listener to a module boundary.

### 9. Default Props Carefully

Prefer required props over default props. Defaults hide what the component actually needs. Exception: `variant = 'primary'`-style visual defaults are fine.

### 10. Forward Refs When Wrapping Native Elements

If the component renders a single native element under the hood, forward the ref. Otherwise, type the ref as `{ root: HTMLElement | null }`.

## Anti-Patterns

- `useEffect` for derived state. Compute during render or use `useMemo`.
- Fetching in `useEffect` with no cleanup. Use a data-fetching library.
- Storing previous props in state. Use a ref if you need to compare.
- Prop drilling 4+ levels. Use context, composition, or a store.
