# Coding Standards

Language-agnostic standards for OpenCode Web Studio projects. Path-scoped rules in `docs/rules/` extend these.

## Naming

- **Files:** kebab-case for source files (`user-profile.tsx`). PascalCase only for React/Vue/Angular component files where the framework convention demands it.
- **Folders:** kebab-case, one level deep where possible. Avoid `utils/`, `helpers/`, `misc/`.
- **Variables:** descriptive, no abbreviations. `userId` not `uid`. `isLoading` not `loading`.
- **Constants:** UPPER_SNAKE_CASE for module-level constants that represent configuration or magic numbers that need explanation.
- **Types:** PascalCase. Interfaces are NOT prefixed with `I` in TypeScript. Use type aliases when the shape is a union or intersection; use interfaces when the shape is an object that can be extended.
- **Functions:** verb-noun. `fetchUser`, not `user`. `handleClick`, not `clickHandler`.
- **Components:** PascalCase, noun-shaped. `UserCard`, not `DisplayUser`. Avoid `Container`, `Wrapper`, `Layout` suffixes unless they convey meaning.

## Functions

- Maximum ~50 lines, ~5 parameters. Past that, refactor.
- Pure functions by default. Side effects at the edges.
- One level of abstraction per function. If a function does "fetch the user AND render the avatar AND update the cache", split it.
- Return early. Avoid deep nesting.

## Modules

- One responsibility per file. A file exports one thing, plus its types.
- No barrel files (`index.ts` re-exports) except at the package boundary. They hurt tree-shaking and create circular-dependency traps.
- Import order: external → internal absolute → relative. Blank line between groups.
- No default exports. Named exports only. They survive renames and refactors.

## Types

- Strict TypeScript. `"strict": true`, `noUncheckedIndexedAccess: true`, `exactOptionalPropertyTypes: true`.
- No `any`. Use `unknown` and narrow. If you genuinely don't know the shape, document why with a comment.
- No non-null assertions (`!`) in production code. Test code only.
- Discriminated unions over enums for state machines. `enum` only for true runtime constants (e.g., storage keys).

## Errors

- Throw `Error` subclasses. Never throw strings, numbers, or plain objects.
- Catch only what you can handle. Don't swallow.
- Error messages are lowercase, no trailing punctuation: `"failed to fetch user"`, not `"Failed to fetch user."`.
- Use error boundaries in React, error handlers in Vue, error interceptors in Angular/Svelte.

## Comments

- WHY, not WHAT. The code shows what.
- TODO format: `// TODO(username): description — [issue/ticket]`.
- Avoid commented-out code. Delete it; git remembers.
- JSDoc only for public APIs and non-obvious behavior.

## Testing

- Test names describe behavior, not implementation: `"renders username when user is loaded"`, not `"calls render twice"`.
- One assertion concept per test. Multiple `expect` is fine if they verify the same concept.
- No snapshot tests for logic. Snapshots are for visual regression only.
- Tests must be deterministic. No `Date.now()`, no `Math.random()` without a seed.

## Commits

- Conventional Commits: `feat(scope): summary`. Imperative mood. 72 chars max for the summary.
- Body explains the why. Reference issues with `#123`.
- One logical change per commit. `git rebase -i` is your friend.

## File Organization

```
src/
  components/        # Composable UI primitives
  pages/             # Route-level compositions
  state/             # Stores, slices, selectors
  api/               # Network, data fetching
  routing/           # Route definitions, guards
  ui/                # Headless primitives (Button, Input)
  styles/            # Tokens, global styles
  core/              # Framework-agnostic business logic
  utils/             # Pure helpers (rare)
```

This is a template. Adapt to your project; the rule is "co-locate things that change together."

## Anti-Patterns

- Magic numbers in code. Name them, derive them, or pull from a token.
- `console.log` in production code. Use a logger.
- Catch-and-ignore (`catch (e) {}`). Either handle, rethrow, or remove the try.
- Mutation of function arguments. Treat arguments as immutable.
- Premature abstraction. Three is the right time to extract.
