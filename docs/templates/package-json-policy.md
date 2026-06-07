# package.json Policy

## Scripts (required)

- `dev` — start the dev server
- `build` — production build
- `test` — run all tests
- `lint` — lint
- `typecheck` — typecheck
- `format` — format

## Scripts (recommended)

- `test:unit` — unit tests only
- `test:e2e` — e2e tests
- `test:visual` — visual regression
- `audit` — `npm audit`
- `outdated` — `npm outdated`
- `storybook` — start Storybook
- `build-storybook` — build Storybook

## Dependencies

- Pin exact versions in `dependencies` (no `^` or `~` in production deps).
- Allow caret ranges in `devDependencies` for fast iteration.

## Engines

- `node`: `>={{version}}`
- `npm`: `>={{version}}` (or pnpm/yarn)

## No

- No `postinstall` scripts that hit the network.
- No bundled binaries.
- No private registry auth in source.
