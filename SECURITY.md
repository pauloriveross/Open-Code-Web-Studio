# Security Policy

## Supported Versions

| Version | Supported          |
|---------|--------------------|
| 1.x.x   | :white_check_mark: |

## Reporting a Vulnerability

**Please do not file public issues for security vulnerabilities.**

Email security concerns to the maintainers via GitHub Security Advisories:

1. Go to the **Security** tab of this repository.
2. Click **Report a vulnerability**.
3. Provide a clear description and reproduction steps.

You should receive an acknowledgment within 72 hours. We will work with you to understand the scope and coordinate disclosure.

## What This Template Does to Protect You

- **No secrets in source.** The `path-scoped-rules` plugin blocks reads of `**/.env*`.
- **No destructive operations.** `rm -rf`, `git push --force`, `git reset --hard`, and `git clean -f*` are denied in `opencode.json`.
- **No accidental publishes.** `git push*` requires user approval (`ask`).
- **Commit validation.** The `validate-commit` plugin checks for hardcoded secrets, conventional commit format, and valid scope before allowing `git commit`.
- **Component validation.** The `validate-component` plugin checks for required accessibility attributes and typed exports after writes.

## Threat Model

This is a developer template. The threat model is:

- **Out of scope:** production runtime security, server-side auth, network policy.
- **In scope:** developer-machine accidents (force-push to main, leaked `.env`, destructive deletes), accidental secret commits, supply-chain via plugin dependencies.

## Dependencies

The plugin package depends on `@opencode-ai/plugin` and `typescript` (dev only). Both are pinned. Run `npm audit` periodically.
