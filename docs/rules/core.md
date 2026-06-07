# Core Standards

Applies to files matching `src/core/**`.

## What Lives Here

The `src/core/` directory holds **framework-agnostic business logic**. The same `src/core/` module should be importable from a React component, a Vue component, a Node script, and a test — without any framework dependency.

Examples:

- `core/format/money.ts` — `formatMoney(cents, currency)`
- `core/validation/email.ts` — `isValidEmail(s): boolean`
- `core/permissions/policy.ts` — `can(user, action, resource)`
- `core/pricing/discount.ts` — `applyDiscount(price, rule)`

## Rules

### 1. Zero Framework Dependencies

`src/core/**` must not import from:

- `react`, `react-dom`, `vue`, `svelte`, `@angular/*`
- `next`, `nuxt`, `@sveltejs/kit`, `vite`
- Any framework-specific package

It may import from:

- Standard library (`Array`, `Promise`, `Date`, etc.)
- Pure utility libraries (`date-fns`, `zod`, `valibot`, `rambda` — but not React Hook Form)
- Other `src/core/` modules

### 2. API Stability

Anything in `core/` is public API. Once exported, breaking changes require an ADR. Internal callers can refactor freely.

### 3. Pure Functions Preferred

`core/` functions should be pure. Side effects (logging, time, randomness) are injected, not invoked.

```ts
// BAD
function expiresAt(ticket: Ticket): Date {
  return new Date(Date.now() + ticket.ttlMs)
}

// GOOD
function expiresAt(ticket: Ticket, now: number): Date {
  return new Date(now + ticket.ttlMs)
}
```

The second version is testable, deterministic, and reusable in a server worker.

### 4. Errors as Values

For expected failure modes, return a discriminated union. Reserve `throw` for programmer errors and unexpected runtime failures.

```ts
type ParseResult<T> =
  | { ok: true; value: T }
  | { ok: false; error: ParseError }
```

### 5. No I/O

`core/` does not read files, hit the network, or touch storage. I/O happens at the edge (`src/api/`, the server, the worker). This keeps `core/` testable without mocks.

### 6. Documented Contracts

Each module exports a contract. Use JSDoc for non-obvious preconditions, postconditions, and units.

```ts
/**
 * Apply a discount rule to a price.
 * @param priceInCents - Price in integer cents (avoid float)
 * @param rule - The discount rule to apply
 * @returns The discounted price in cents, rounded to the nearest cent
 */
export function applyDiscount(priceInCents: number, rule: DiscountRule): number
```

### 7. Tree-Shakable

Avoid index re-exports inside `core/`. Importers should pull specific modules: `import { formatMoney } from '@/core/format/money'`. This keeps bundles small and refactors safe.

## Anti-Patterns

- Reaching for `localStorage` from a core module.
- Logging via `console.log` from a pure function.
- Importing a UI library (e.g., `dayjs` plugin that depends on `moment` locale data).
- "Just put it in core" — if it has a side effect, it doesn't belong here.
