# `tests/`

Test infrastructure: runners, fixtures, helpers, mocks, baseline snapshots, and shared utilities.

## What lives here

| Subfolder | Contents |
| --- | --- |
| `helpers/` | Render wrappers, factories, network mocks, matchers, form helpers |
| `fixtures/` | Static fixture data (JSON, images, etc.) |
| `mocks/` | MSW handlers, module mocks, time/locale mocks |
| `setup/` | Test runner setup files |
| `visual/` | Visual regression baselines (if not co-located) |
| `e2e/` | End-to-end test specs (Playwright, Cypress) |
| `a11y/` | Accessibility test helpers and assertions |
| `perf/` | Performance test helpers and scenarios |

## What does *not* live here

- **Component unit and integration tests** — co-located with the component as `*.test.tsx`. Co-location makes the test impossible to forget when the component changes.
- **Storybook stories** — co-located with the component as `*.stories.tsx`.

Co-located tests are a forcing function. The test is right next to the code it covers.

## How to bootstrap

Run `/test-setup` to scaffold the test infrastructure for the first time. Run `/test-helpers` to add shared utilities as duplication emerges.

## Lifecycle

```
Bootstrap    →  /test-setup
Add helpers  →  /test-helpers
Triage       →  /test-flakiness
Review       →  /test-evidence-review
Visual       →  /visual-diff
```
