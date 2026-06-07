# OpenCode Web Studio — React + Vite Starter

A reference application that ships alongside the studio. It demonstrates:

- The studio's component pattern (`src/components/Button.tsx` with full type-safe props, 9 states, a11y attributes, and tests).
- The studio's token pattern (`src/styles/tokens.css` for design tokens, `src/styles/tokens.ts` for the typed mirror).
- The studio's testing pattern (Vitest + Testing Library; tests in `*.test.tsx` co-located with the component).
- The studio's a11y pattern (focus-visible styles, reduced-motion media query, dark mode support via `prefers-color-scheme`).
- The studio's quality bar (TypeScript strict mode, ESLint zero-warnings, no any, no unused locals/params).

## Quick start

```bash
cd src/react-vite
npm install
npm run dev
```

Then open <http://localhost:5173>.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server. |
| `npm run build` | Type-check and build to `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run typecheck` | Type-check only. |
| `npm run lint` | Lint with zero-warnings threshold. |
| `npm test` | Run the test suite once. |
| `npm run test:watch` | Run the test suite in watch mode. |

## File map

```
src/react-vite/
  index.html              App entry
  package.json
  tsconfig.json
  vite.config.ts
  vitest.setup.ts
  src/
    main.tsx              React root
    App.tsx               Top-level page
    components/
      Button.tsx
      Button.test.tsx
    styles/
      tokens.css          Design tokens (CSS variables)
      tokens.ts           Typed mirror of tokens
      global.css          Global resets and component primitives
```

## Studio integration

This starter is designed to be the place where:

- Component specs (`design/components/*.md`) become implementations.
- FDSDs (`design/fdsd/*.md`) become pages and routes.
- Tokens are extended and themed.
- Tests follow the AC of each story.
- Studio agents (`react-specialist`, `react-testing-specialist`, `accessibility-specialist`, etc.) do their work.

When you are ready to add a real app, do not fork this folder — extend it. Add your routes under `src/routes/`, your state under `src/state/`, your data layer under `src/data/`, and keep using the same tokens, tests, and types.
