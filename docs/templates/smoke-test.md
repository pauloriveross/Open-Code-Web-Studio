---
target: {{url-or-build}}
date: {{date}}
owner: {{name}}
---

# Smoke Test Plan — {{target}}

## Pre-conditions

- [ ] {{precondition-1}}
- [ ] {{precondition-2}}

## Critical Paths

The minimum set of actions to verify the app is functional.

### Path 1 — {{flow-name}}

1. {{step-1}} — expected: {{result}}
2. {{step-2}} — expected: {{result}}
3. {{step-3}} — expected: {{result}}

### Path 2 — {{flow-name}}

1. {{step-1}} — expected: {{result}}
2. {{step-2}} — expected: {{result}}

## Authentication

- [ ] Log in with test user
- [ ] Log out
- [ ] Log in with wrong password → error shown
- [ ] Session persists across refresh

## Core Features

- [ ] {{feature-1}} — does it load and respond?
- [ ] {{feature-2}} — does it load and respond?
- [ ] {{feature-3}} — does it load and respond?

## API Health

- [ ] {{endpoint-1}} returns 2xx
- [ ] {{endpoint-2}} returns 2xx
- [ ] No 5xx in last 10 minutes (check error tracker)

## Visual

- [ ] Home page renders without layout shift
- [ ] No console errors on load
- [ ] No missing assets (404s)

## Performance

- [ ] LCP < 2.5s on home
- [ ] Initial bundle within budget

## Accessibility

- [ ] Tab order works on home page
- [ ] Screen reader announces page title

## Sign-off

- [ ] {{name}}, {{date}}, result: Pass / Fail
