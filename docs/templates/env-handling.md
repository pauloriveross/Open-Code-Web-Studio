# Environment Variables — Handling Guide

## Rules

1. **No secrets in source.** Use env vars. The `path-scoped-rules` plugin blocks reads of `.env*`.
2. **Schema-validate at startup.** Use a schema validator (`zod`, `valibot`, `envalid`).
3. **Document every variable** in `.env.example`.
4. **Fail fast.** If a required variable is missing, the app should not start.
5. **Never log secrets.** Redact in any logger output.

## .env.example format

```
# {{one-line-description}}
# Required | Optional (default: {{default}})
{{VARIABLE_NAME}}={{example-value-or-empty}}
```

## Loading order

1. `.env.local` (gitignored) — developer overrides
2. `.env.{{environment}}` (gitignored) — environment-specific
3. `.env` (gitignored) — shared secrets
4. `.env.example` (committed) — documentation

## Validation

```ts
import { z } from 'zod'

const envSchema = z.object({
  API_URL: z.string().url(),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  SENTRY_DSN: z.string().url().optional(),
})

export const env = envSchema.parse(import.meta.env)
```

## Server vs Client

- Variables prefixed `VITE_` (Vite) or `NEXT_PUBLIC_` (Next.js) are exposed to the client.
- All other variables are server-only.
- Never put a secret in a client-exposed variable.

## CI

- CI sets env vars in the runner config, not in committed files.
- Use secret managers (GitHub Actions secrets, Vercel env, etc.).
