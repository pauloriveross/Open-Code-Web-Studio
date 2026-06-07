# Routing Standards

Applies to files matching `src/routing/**` and route configuration in `src/pages/`.

## Principles

1. **Routes are a contract.** Changing a route is a breaking change. Document and version.
2. **Lazy load everything non-critical.** The initial bundle pays for the route shell and the home page only.
3. **Code split per route.** Each route is a separate chunk; webpack/Vite/Rollup names them deterministically.
4. **No secrets in URLs.** Tokens, PII, internal IDs go in headers or body, not path or query.

## Rules

### 1. Route Definition Is Data

Routes are a typed tree, not a bunch of `<Route>` components scattered across the file system. One file owns the tree:

```ts
// routing/routes.ts
export const routes = [
  { path: '/', lazy: () => import('@/pages/home') },
  { path: '/users/:id', lazy: () => import('@/pages/user-detail') },
  { path: '*', component: NotFound },
] as const
```

Type the params explicitly.

### 2. Lazy by Default

Every page module is lazy-loaded. The only synchronous imports in the route tree are the 404/error shells.

```ts
{ path: '/dashboard', lazy: () => import('@/pages/dashboard') }
```

### 3. Guards Are Explicit

Authenticated, role-gated, or feature-flagged routes declare their guard up front:

```ts
{
  path: '/admin',
  lazy: () => import('@/pages/admin'),
  guard: requireRole('admin'),
}
```

Guards are pure functions that take the current session and return a verdict. They never navigate — they return a value; the router decides.

### 4. Nested Routes Map to Nested Layouts

```tsx
<Route path="/settings" component={SettingsLayout}>
  <Route path="profile" component={Profile} />
  <Route path="security" component={Security} />
  <Route path="billing" component={Billing} />
</Route>
```

Layouts render `<Outlet />` (or framework equivalent). Children inherit the layout's data loaders, not the other way around.

### 5. Data Loaders Live With the Route

```ts
{ path: '/users/:id', lazy: ..., loader: ({ params }) => fetchUser(params.id) }
```

The loader runs before the component mounts. The component can assume the data is available — no `loading` flag at the route level. (Loading indicators may still exist for above-the-fold areas.)

### 6. Error Boundaries Per Route

A route that fails to load shows a route-scoped error UI, not the whole-app white screen.

### 7. URLs Are Stable

- No `?` query parameters for things that should be path segments.
- No `#` fragments for routing logic. Reserve them for in-page anchors.
- Trailing slashes are consistent. Pick one (the framework default) and stick to it; redirect the other.
- No `/index.html` or framework internals leaking into URLs.

### 8. SSR / SSG Awareness

If the framework supports SSR/SSG, declare per route:

- **SSR** — render on every request
- **SSG** — render at build, cache
- **ISR / on-demand revalidation** — cache with TTL
- **CSR** — render in browser only

Document the choice in the route definition.

### 9. URL Parameters Are Validated

```ts
const params = z.object({ id: z.string().uuid() }).parse(rawParams)
```

Don't trust the URL. A guard that says "this route is a UUID" is enforced by the parser, not by hope.

### 10. Search Params Have a Type

```ts
const searchSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  sort: z.enum(['newest', 'oldest']).default('newest'),
})
```

Coerce strings to numbers, validate, default sensibly. Never `parseInt(searchParams.get('page') ?? '1')` in 5 different files.

## Anti-Patterns

- `window.location.href = '/foo'` for navigation. Use the router.
- Importing all page modules synchronously in a single barrel. Defeats code-splitting.
- Hiding state in the URL that should be in a store (and vice versa).
- `/users/:id/edit` when `/users/:id` already has an edit mode. Pick a model.
