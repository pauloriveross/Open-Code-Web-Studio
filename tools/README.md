# `tools/`

Build, pipeline, and developer-experience scripts. Anything that runs at build, test, lint, format, generate, or release time.

## What lives here

- Build scripts (esbuild, rollup, vite plugins)
- Code generators (scaffolding new components, pages, routes)
- Migration scripts (data, schema, codemods)
- Lint and format rules beyond the framework defaults
- CI helpers (upload coverage, post status checks)
- Release scripts (changelog generation, version bumping, tag-and-publish)

## What does *not* live here

- **Application source code** — that's `src/`
- **Documentation source** — that's `docs/` and `design/`
- **Configuration** — that's the root `package.json`, `tsconfig.json`, and the framework config files

## Rule of thumb

If a script:

- Runs as part of `npm run *` — it belongs here
- Is invoked by CI — it belongs here
- Generates files in `src/` (e.g., codemods, scaffolding) — it belongs here
- Is invoked manually for a one-off task — it can live here or in a `scripts/` subfolder

## Lifecycle

```
Add          →  new file in tools/ with a clear name and a header comment that explains its purpose
Document     →  update the top-level package.json scripts and the relevant docs (e.g., docs/coding-standards.md)
Test         →  tools/ scripts should have their own tests; they're code, not configuration
```
