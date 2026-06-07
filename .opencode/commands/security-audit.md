---
description: "Security audit for a frontend: XSS, CSP, secrets, dependencies, auth, input handling. Verdict on first line."
---

# Security Audit

Run a security audit of the frontend.

## Process

1. **Scan** for common frontend vulnerabilities:
   - `dangerouslySetInnerHTML`, `v-html`, `.innerHTML =`, `bypassSecurityTrust*` without sanitization
   - `eval`, `Function(...)`, `setTimeout(string, ...)`
   - Secrets in source (API keys, tokens, passwords)
   - Insecure dependencies (`npm audit` / `pnpm audit`)
   - Missing or weak CSP headers
   - Missing or weak SRI on third-party assets
   - Tokens in `localStorage` for auth (prefer httpOnly cookies)
   - Open redirects (unchecked `redirect` params)
   - Unvalidated URLs in anchors
   - File upload paths without type checks
   - Excessive permissions on iframe sandbox
2. **Run** dependency audits and report counts by severity.
3. **Output** `docs/reviews/security-audit-<date>.md` with findings by severity.
4. **Output verdict** on the first line: `[SEC-AUDIT]: APPROVE` or `CONCERNS` or `REJECT`.

Security is a release gate. REJECT means the build cannot ship. CONCERNS are time-bounded (e.g., "must be fixed within sprint N").

**Verdict: COMPLETE** — security audit produced.
