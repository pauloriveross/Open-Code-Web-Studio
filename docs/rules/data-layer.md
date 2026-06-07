# Data Layer Standards

Applies to files matching `src/api/**` and any data fetching, caching, or sync code.

## Scope

The data layer handles:

- HTTP requests to backend services
- WebSocket / SSE connections
- Caching, invalidation, optimistic updates
- Request/response type contracts
- Error mapping
- Auth header injection
- Retry and backoff

## Rules

### 1. Typed Contracts

Every request and response has a TypeScript type. No `any` at the boundary.

```ts
// api/users/types.ts
export interface GetUserRequest { id: UserId }
export interface GetUserResponse { user: User }
```

Generated types from an OpenAPI schema are preferred. Hand-written types must have a corresponding schema.

### 2. Validation at the Edge

Treat the network as untrusted. Validate every response before it enters the app.

```ts
import { z } from 'zod'

const UserSchema = z.object({ id: z.string(), email: z.string().email() })

export async function fetchUser(id: UserId): Promise<User> {
  const res = await api.get(`/users/${id}`)
  return UserSchema.parse(res.data)  // throws on mismatch
}
```

### 3. Errors Are Typed

Don't `throw new Error('Network failed')`. Define error classes:

```ts
export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string, public cause?: unknown) {
    super(message)
  }
}
export class NetworkError extends Error {}
export class ValidationError extends Error { constructor(public issues: z.ZodIssue[]) { super('validation failed') } }
```

Components catch `ApiError` and render a useful message. The data layer translates HTTP / network / parse failures into the right type.

### 4. Idempotency Keys for Mutations

`POST` / `PATCH` / `DELETE` accept an `Idempotency-Key` header. Generate one per logical user action (not per retry).

```ts
const key = `${userId}:${action}:${targetId}`
```

### 5. Retry and Backoff Are Configurable

- Retry transient failures (5xx, network) with exponential backoff.
- Don't retry 4xx (except 408, 429).
- Surface 429 with a `Retry-After` hint.
- Cap total retries to avoid runaway loops (default 3).

### 6. Optimistic Updates Are Explicit

When applying an optimistic update:

1. Snapshot the relevant state.
2. Apply the optimistic value.
3. On failure, roll back to the snapshot.
4. On success, replace with the server's canonical value.

Don't optimistic-update if the canonical value is likely to differ significantly from the input.

### 7. Caching Has a Strategy

For each query, decide:

- **staleTime** — how long cached data is considered fresh
- **gcTime** — how long unused data stays in memory
- **refetchOn** — `mount`, `focus`, `reconnect`, `interval`?
- **invalidation** — which mutation(s) invalidate this query?

Document these decisions in a comment block at the top of the query file. Defaults are not enough.

### 8. No Secrets in URLs

Tokens in query strings leak via referer headers and server logs. Use headers.

```ts
// BAD
fetch(`/api/users?token=${token}`)

// GOOD
fetch('/api/users', { headers: { Authorization: `Bearer ${token}` } })
```

### 9. Cancellation on Unmount

Use `AbortController` so an in-flight request doesn't `setState` on an unmounted component.

### 10. Server-Sent and WebSocket Data Use the Same Types

Real-time events share the response schema of the equivalent REST call. If `GET /messages` returns `Message[]`, the WebSocket `message:new` event payload is `Message`. Same Zod schema validates both.

## Anti-Patterns

- `useEffect(() => fetch(...).then(setData), [])` for non-trivial fetches. Use a query library.
- Swallowing errors with `.catch(() => null)`. Always surface.
- Caching the entire app state in one big context. Use query-keyed caching.
- Mixing business logic into the data layer. The data layer is transport; the transformation is `core/`.
