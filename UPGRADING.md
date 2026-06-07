# Upgrading Guide

This document tracks breaking changes between major versions of the OpenCode Web Studio template and provides migration paths.

## 1.0.0 — Initial release

- 51 agents (3 directors, 11 leads, 21 agnostic specialists, 16 framework specialists)
- ~74 slash commands
- 11 TypeScript validation plugins
- 12 knowledge skills
- 11 path-scoped rules
- 41 document templates
- Live starter: React 19 + Vite 5 + TypeScript 5

## Upgrade Procedure

When a new major version is released:

1. **Read the CHANGELOG section** of the new release for the full list of changes.
2. **Back up your customization layer.** Anything you changed in `AGENTS.md`, `opencode.json`, `.opencode/agents/`, or `.opencode/plugin/` is yours to keep — but the template may have new defaults.
3. **Apply the diff.** Use `git diff v1.0.0 v2.0.0 -- .opencode/ docs/` to see what changed upstream.
4. **Re-apply your customizations** on top of the new defaults.
5. **Validate.** Run `npm run typecheck` in the repo root and `npm run build` in the starter.

## Safe to Overwrite

These files are safe to overwrite with the new version (you should not have edited them by hand):

- `docs/templates/**` (unless you added new templates — those go in a separate folder)
- `docs/rules/**` (unless you added new rules)
- `.opencode/skills/**` (unless you added new skills)
- The skeleton of `.opencode/commands/**` and `.opencode/agents/**`

## Files You Own

These are project-specific and should not be overwritten:

- `production/stage.txt`
- `production/review-mode.txt`
- `src/**` (your application code)
- `design/fdsd/**` (your design docs)
- `docs/adr/**` (your ADRs)
- Any local-only `.opencode/agent/*.local.md` (we do not define this convention, but you may use it)
- `opencode.json` field overrides (compare carefully)

## Schema Changes

When the opencode config schema evolves, this template tracks it. Check the [opencode config schema](https://opencode.ai/config.json) before upgrading.

## Plugin API Changes

Plugins depend on `@opencode-ai/plugin`. If a new version of the plugin API breaks compatibility, this template pins the version in `package.json`. Run `npm install` after upgrading.

## Need Help?

Open a [GitHub Discussion](../../discussions) for migration questions.
