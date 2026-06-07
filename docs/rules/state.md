# State Management Standards

Applies to files matching `src/state/**` and stores/reducers/slices/contexts in feature folders.

## Principles

1. **State is derived when possible.** If it can be computed from other state, compute it — don't store it.
2. **Immutability is mandatory.** Never mutate state in place. Always return a new reference for any update.
3. **Selectors are the API.** Components read state through selectors, never by reaching into the store directly.
4. **Updates are explicit.** All state mutations go through named actions/reducers/slices. No `store.set({ ... })` from a component.

## Rules

### 1. Single Source of Truth Per Domain

Each domain (user, cart, auth) has one slice. Don't split the same domain across files. Don't merge two domains in one slice.

### 2. Normalized Shape

For collections, use a normalized shape:

```ts
type UsersState = {
  byId: Record<UserId, User>
  allIds: UserId[]
  loading: boolean
  error: Error | null
}
```

Not:

```ts
type UsersState = User[]  // nightmare for updates
```

### 3. Selectors Are Pure

```ts
export const selectActiveUsers = (state: RootState): User[] =>
  state.users.allIds
    .map(id => state.users.byId[id])
    .filter(u => u.status === 'active')
```

- Selectors are pure functions of state.
- Memoize when the computation is non-trivial (reselect, createSelector, framework equivalent).
- Co-locate selectors with the slice.

### 4. Actions Have Names and Payloads

```ts
// GOOD
type CartAction =
  | { type: 'cart/addItem'; item: CartItem }
  | { type: 'cart/removeItem'; itemId: ItemId }
  | { type: 'cart/clear' }

// BAD
type CartAction = { type: string; payload: any }
```

Discriminated unions over generic payloads. The reducer becomes exhaustive by default.

### 5. Async Lives in Thunks / Queries / Effects

Don't put `fetch` calls in a reducer. Reducers are pure. Async orchestration lives in:

- Thunks (Redux Toolkit, Zustand actions with `set/get`)
- Query hooks (TanStack Query, SWR, Vue Query)
- Effects / stores (Pinia, NgRx Effects, Svelte stores with `$effect`)

### 6. No Cross-Slice Reads in Reducers

A reducer for `cart` must not read `state.auth` to compute its next state. If `cart` needs `auth`, compute the dependency in a selector or in a higher-level action that reads both slices.

### 7. Persistence Is a Side Effect, Not State

Sync state to storage via a plugin (redux-persist, zustand persist), not by writing in a reducer. Reducers stay pure.

### 8. Test Reducers Without a Store

```ts
test('cart/addItem adds item to empty cart', () => {
  const next = cartReducer({ items: [] }, { type: 'cart/addItem', item: itemA })
  expect(next.items).toEqual([itemA])
})
```

Pure reducer + pure action = trivial test. If your reducer test needs a store, fix the reducer.

## Anti-Patterns

- `useState` for state that two unrelated components need. Lift to a store.
- `useState` for derived state. Compute in render.
- Mutating state objects: `state.user.name = '...'`.
- Reading state in a child by passing the whole store down.
- Time-travel debugging defeating itself because of a non-pure reducer.
