# UI Primitives Standards

Applies to files matching `src/ui/**`.

## What Lives Here

The `src/ui/` directory holds **headless UI primitives** — components that:

- Render a single native element (or a small tree).
- Own no business state.
- Are 100% styled by the consumer (or unstyled by default).
- Expose a stable, typed prop API that mirrors the native element's API plus a small extension surface.

Examples: `Button`, `Input`, `Dialog`, `Popover`, `Tabs`, `Listbox`, `Tooltip`, `Toast`.

These are the building blocks that `src/components/` composes into product features.

## Rules

### 1. Headless by Default

`src/ui/Button` is not "the primary blue button in the design system." It is a button primitive that:

- Forwards ref to the native element.
- Accepts `variant?: 'primary' | 'secondary' | 'ghost'` and the design system maps variants to styles.
- Accepts `size?: 'sm' | 'md' | 'lg'` and similar.
- Has no hardcoded colors, sizes, or fonts.

The visual decisions live in the consuming application. The primitive is reusable across apps.

### 2. Composes Around Native Semantics

`<Dialog>` renders `<dialog>` (or the ARIA-equivalent role). `<Listbox>` renders `role="listbox"`. The primitive's job is to make the native semantics easy to use correctly.

### 3. Accessible by Default

- Keyboard navigation out of the box.
- ARIA attributes set correctly (label, description, expanded, controls, etc.).
- Focus management handled.
- Screen reader announcements when appropriate.
- Reduced-motion respected.

Consumers can extend, not have to fix.

### 4. Typed Props Mirror the Native API

```ts
type ButtonProps =
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>
  & {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
    size?: 'sm' | 'md' | 'lg'
    type?: 'button' | 'submit' | 'reset'  // narrowed, not native
  }
```

Everything you can do with a native button, you can do with this. Plus the extensions.

### 5. No Side Effects on Render

`src/ui/Tabs` doesn't navigate. `src/ui/Dialog` doesn't read from local storage. It exposes controlled/uncontrolled state APIs; the consumer decides.

### 6. Stateful Primitives Expose Controlled + Uncontrolled

```ts
type TabsProps = {
  value?: string                       // controlled
  defaultValue?: string                // uncontrolled
  onValueChange?: (value: string) => void
}
```

Either pattern works. The consumer picks. The primitive warns (in dev) if both are provided.

### 7. Forwards Refs

`forwardRef` (or framework equivalent). The ref points to the root element of the primitive.

### 8. Tested Without a Browser When Possible

- Keyboard navigation tested with `userEvent` and `fireEvent`.
- ARIA attributes tested with snapshot or role queries.
- Visual regression tested at the consumer level (Storybook + visual diff).

The primitive itself is small enough that 90% of behavior is testable with the testing-library equivalent in your framework.

## Anti-Patterns

- "I'll just style it inline in the primitive." — no, the primitive is unstyled; the consumer styles it.
- "It needs an icon prop." — primitives accept render-props / children for slot content.
- "It needs a fetch." — no, that's a feature, not a primitive.
- "I'll add a tooltip to the button." — that's a composition; consumers wrap with `<Tooltip><Button>...`.
- Primitives that depend on each other. `Tabs` should not require `Button`; the consumer composes them.
