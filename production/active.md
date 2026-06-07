# Active

The studio's living summary. Updated continuously. If you're catching up, read this first.

## Status

- **Stage**: Concept
- **Review mode**: solo
- **Last updated**: 2026-06-07

## In flight

*(nothing yet — awaiting first concept)*

## Blocked

*(nothing)*

## About to ship

*(nothing)*

## What changed

- 2026-06-07 — Studio scaffolded and verified:
  - 51 agents (3 directors, 11 leads, 21 agnostic specialists, 16 framework specialists across React/Vue/Angular/Svelte)
  - 74 slash commands grouped by category
  - 11 TypeScript plugins (single entry point at `.opencode/plugin/index.ts`)
  - 12 knowledge skills
  - 11 path-scoped rules (auto-injected via `experimental.chat.system.transform`)
  - 41 document templates
  - React 19 + Vite 5 + TypeScript 5 starter at `src/react-vite/`
  - All empty directories seeded with README explaining what goes there
- 2026-06-07 — Verification passed:
  - `npm install` (root): 28 packages, no errors
  - `npm run typecheck` (root plugins): clean
  - `npm install` (starter): 287 packages, no errors
  - `npm run typecheck` (starter): clean
  - `npm run build` (starter): 37 modules, 813ms
  - `npm test` (starter): 6/6 Button tests passed

## Owners

- **Studio maintainer**: (you)
