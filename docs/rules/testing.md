# Testing Standards

Applies to files matching `tests/**`, `**/*.test.ts`, `**/*.spec.ts`, `**/*.test.tsx`, `**/*.spec.tsx`.

## Principles

1. **Tests describe behavior, not implementation.** "renders the user's name" not "calls setState with name".
2. **One assertion concept per test.** Multiple `expect`s are fine if they verify the same thing.
3. **Deterministic, always.** No `Date.now()`, no `Math.random()` without a seed, no network.
4. **Fast, isolated, exhaustive.** Unit tests in ms, not seconds. Each test independent.
5. **No flaky tests.** A flaky test is worse than no test.

## Rules

### 1. Naming

```
<unit>.<scenario>.<expected>
```

Examples:

- `cart.addItem.emptyCart.itemAppears`
- `cart.addItem.existingItem.quantityIncrements`
- `cart.removeItem.lastItem.cartIsEmpty`

Framework convention may prepend describe/it (e.g., `describe('cart') > it('addItem when empty adds the item')`), but the underlying test concept follows this pattern.

### 2. File Location

Co-locate tests with source: `cart.ts` and `cart.test.ts` in the same folder. Exception: cross-cutting integration tests under `tests/integration/`.

### 3. No Implementation Details

```ts
// BAD: tests that the function was called
expect(spy).toHaveBeenCalledWith('hello')

// GOOD: tests the observable outcome
expect(screen.getByRole('alert')).toHaveTextContent('hello received')
```

If refactoring the implementation breaks the test, the test is testing the wrong thing.

### 4. Arrange, Act, Assert

Structure every test in three blocks. One blank line between them. No "Arrange" comments — the structure is self-evident.

### 5. Fixtures Are Realistic But Minimal

A user fixture with 200 fields is a liability. Build fixtures with only the fields the test cares about. Use a factory:

```ts
function makeUser(overrides: Partial<User> = {}): User {
  return { id: '1', email: 'a@b.c', name: 'Test', ...overrides }
}
```

### 6. Mocks Are Last Resort

Prefer:

- Real implementations (the function is pure — call it)
- Test doubles from the framework (e.g., `msw` for network)
- In-memory adapters (e.g., in-memory store instead of localStorage)

Mock with `vi.fn` / `jest.fn` only when the dependency is genuinely unavoidable. Each mock needs a comment explaining why.

### 7. Coverage Targets

- **Lines:** 80% for `src/core/**`, `src/api/**`, `src/state/**`.
- **Branches:** 75%.
- **Critical paths:** 100% — auth, permissions, payment, anything security-sensitive.

Coverage is a floor, not a goal. A test that doesn't assert anything meaningful is not coverage.

### 8. No Snapshot Tests for Logic

Snapshots are for:

- Visual regression (Storybook + visual diff)
- Serialized output of a stable, well-tested function

NOT for component trees with logic. Snapshot diffs are unreadable; the test passes for the wrong reason.

### 9. Async Tests Use Await

```ts
test('loads user', async () => {
  render(<User id="1" />)
  expect(await screen.findByText('Test User')).toBeInTheDocument()
})
```

Use `findBy*` for async assertions. Use `waitFor` for state changes.

### 10. Cleanup

Each test leaves the world as it found it. Use `beforeEach` / `afterEach` for setup/teardown. Frameworks usually clean up DOM, but timers, intervals, and global state need explicit cleanup.

### 11. E2E Tests Live in `tests/e2e/`

- One feature per file.
- Tag slow tests so they can be skipped in watch mode.
- E2E tests are the slowest, most expensive, and most flaky. Minimize. Cover the critical paths only.

## Anti-Patterns

- `test('it works', () => { ... })` — describes nothing.
- Testing private functions. Test the public API.
- `sleep(1000)` in tests. Use real events.
- Copy-paste tests with one variable changed. Use a parameterized test.
- Tests that depend on the order of execution.
- `expect(true).toBe(true)`. Yes, this happens.
