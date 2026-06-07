---
name: security-frontend
description: "Identify and prevent frontend security issues. Use when running `/security-audit`, reviewing a PR with auth/user-input, or authoring an FDSD. Covers XSS, CSRF, CSP, secrets, dependencies, and token handling."
license: MIT
---

# Frontend Security

The frontend is the part of the app the user controls. Treat every input as hostile, every output as escape-required, and every secret as radioactive.

## When to use this skill

- Authoring an FDSD (§5 Dependencies, §7 Accessibility, or new Security section).
- Reviewing a PR with user input, auth, or network code.
- Running `/security-audit`.
- Setting CSP, CORS, or auth headers.

## Threat model (frontend-specific)

| Threat | Likelihood | Impact | Where it lands |
|---|---|---|---|
| XSS (reflected) | M | H | Search fields, URL params rendered |
| XSS (stored) | L | H | User-generated content |
| CSRF | M | H | State-changing requests |
| Token theft | M | H | localStorage, URL params |
| Open redirect | M | M | `?redirect=` params |
| Clickjacking | L | M | Sensitive actions |
| Supply chain | M | H | npm dependencies |
| Dependency vuln | H | varies | Outdated packages |
| Prototype pollution | L | M | Deep merges with user input |
| Subdomain takeover | L | M | Unused DNS records |

## XSS prevention

### Don't

- `dangerouslySetInnerHTML` with user input.
- `v-html` with user input.
- `bypassSecurityTrustHtml` with user input.
- `innerHTML = userInput`.

### Do

- Render text as text. JSX does this by default. Trust the framework.
- Sanitize HTML if you must render it. Use DOMPurify or framework equivalent. Don't roll your own.
- Validate input at the boundary (Zod, Valibot, etc.).
- Use a strict CSP that disallows inline scripts.

## CSRF prevention

- Use SameSite=Lax or SameSite=Strict cookies.
- For state-changing requests, require a custom header (X-Requested-With) the browser can't set cross-origin.
- For double-submit cookies, send the token in a header AND a cookie; reject if they don't match.
- Never rely on GET for state changes.

## Content Security Policy

A reasonable starter:

```
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'nonce-{NONCE}';
  style-src 'self' 'nonce-{NONCE}';
  img-src 'self' data: https:;
  font-src 'self';
  connect-src 'self' https://api.example.com;
  frame-ancestors 'none';
  base-uri 'self';
  form-action 'self';
  object-src 'none';
  upgrade-insecure-requests;
```

Adjust to your app. Run the policy through Google's CSP Evaluator.

## Token handling

- **Storage:** `httpOnly` cookies are best. localStorage exposes tokens to XSS. sessionStorage is slightly better but still exposed.
- **Transport:** Authorization header, not URL query string. URLs leak via referer, server logs, and browser history.
- **Lifetime:** short access tokens (5–15min), refresh tokens via secure cookie or PKCE flow.
- **Rotation:** rotate on privilege change, on suspected compromise, and on logout.

## Secrets

- Never commit `.env` files. The `path-scoped-rules` plugin blocks reads of `**/.env*`.
- Use a `.env.example` with empty values for documentation.
- Validate env vars at startup with a schema (Zod, Valibot, envalid). Fail fast.
- Never log secrets. Redact in any logger.

## Dependencies

- Pin exact versions in `dependencies` (no `^` or `~`).
- Run `npm audit` (or `pnpm audit`) in CI.
- Enable Dependabot or Renovate.
- For high-stakes apps, use `npm ci` (not `npm install`) in CI for reproducible builds.
- Consider Socket, Snyk, or GitHub Advanced Security for supply-chain monitoring.

## Input validation

Trust nothing. Validate at the boundary, transform in the app.

```ts
import { z } from 'zod'

const UserInputSchema = z.object({
  email: z.string().email().max(254),
  name: z.string().min(1).max(100),
  age: z.number().int().min(0).max(150),
})

export function parseUserInput(raw: unknown): UserInput {
  return UserInputSchema.parse(raw)
}
```

Validation throws on bad input. Catch and return a typed error to the user.

## Open redirects

If you have `?redirect=/some/path`:

- Validate the path is on your origin.
- Use a whitelist of allowed paths.
- Strip control characters and URL encoding tricks.

## Clickjacking

- Set `X-Frame-Options: DENY` (or CSP `frame-ancestors 'none'`).
- For legacy support, `X-Frame-Options: SAMEORIGIN`.

## Subresource Integrity

For third-party scripts loaded from a CDN, use SRI:

```html
<script src="https://cdn.example.com/lib.js" integrity="sha384-..." crossorigin="anonymous"></script>
```

A compromised CDN can't inject malicious code if the hash doesn't match.

## Output format

Write to: `docs/audits/security-{{target-slug}}-{{date}}.md`

Use `docs/templates/security-audit.md` for the structure.

## Anti-patterns

- "It's just frontend, server validates" — frontend is the user's first line. Don't make the server do all the work.
- Storing tokens in localStorage because it's "easy." It's also XSS-stealable.
- Disabling CSP because it "breaks things." Fix the code that breaks, not the policy.
- Trusting npm packages without review. `npm install` is a supply-chain attack vector.
