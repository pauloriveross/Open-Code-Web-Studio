---
name: code-review-frontend
description: "Conduct a frontend code review. Use when running `/code-review`, reviewing a PR, or establishing review standards. Covers correctness, performance, accessibility, security, test quality, and adherence to project rules."
license: MIT
---

# Code Review (Frontend)

A code reviewer's job is to catch what the author can't see, not to rewrite. Be specific, be kind, be brief. Approve when the code is "good enough for the team to own." Perfection is the enemy of shipping.

## When to use this skill

- Reviewing a PR.
- Establishing review standards for the team.
- Running `/code-review`.

## The review mindset

- **The author is the decision-maker.** You raise concerns; they decide.
- **Style nits are auto-fixed.** Linters and formatters handle them. Don't comment on them.
- **Question, don't command.** "Could we extract this into a helper?" not "Extract this into a helper."
- **Approve if the PR is a net improvement.** It doesn't have to be perfect.

## The checklist

Run through these. Skip categories that don't apply.

### Correctness

- [ ] Does it do what the PR description says?
- [ ] Are edge cases handled? (See FDSD §4 if it exists.)
- [ ] Is the data flow correct? No mutations, no race conditions, no leaks.
- [ ] Is error handling correct? Errors are typed, surfaced, and actionable.

### Performance

- [ ] No unnecessary re-renders or re-computations.
- [ ] Large lists are virtualized.
- [ ] Images have dimensions and lazy loading.
- [ ] Bundle impact is reasonable (no surprise imports of a large lib).
- [ ] No memory leaks (intervals, listeners, subscriptions cleaned up).

### Accessibility

- [ ] Interactive elements are buttons, links, or inputs (not divs with onClick).
- [ ] Form fields have labels.
- [ ] Images have alt text.
- [ ] Focus management is correct.
- [ ] Color contrast meets WCAG AA.
- [ ] Reduced motion is respected.

### Security

- [ ] No `dangerouslySetInnerHTML` or `v-html` with untrusted input.
- [ ] No secrets in code.
- [ ] User input is validated at the boundary.
- [ ] URLs in user-generated content are sanitized.
- [ ] Auth tokens are in headers, not URLs.

### Test quality

- [ ] Tests cover the happy path.
- [ ] Tests cover at least one error case.
- [ ] Tests cover at least one edge case.
- [ ] Test names describe behavior, not implementation.
- [ ] No flaky patterns (`Date.now`, `Math.random`, `sleep`).
- [ ] No snapshot tests for logic.

### Standards adherence

- [ ] Path-scoped rule for the file's directory was followed.
  (Open `docs/rules/<area>.md` and skim.)
- [ ] No `any`. (If it's truly necessary, comment why.)
- [ ] No `console.log`. (Use a logger.)
- [ ] No commented-out code.
- [ ] Conventional commit message in the PR title.

### Design system fit

- [ ] Uses tokens, not hardcoded values.
- [ ] Uses existing components where possible.
- [ ] If a new component is needed, it's been specced.

## How to leave a review

### Comment types

- **Question** — "What happens if the user is offline here?"
- **Concern** — "I'm worried this approach won't scale to 10k items."
- **Nit** — minor, optional, prefix with `(nit)`.
- **Praise** — "Nice use of the existing `useDebounced` here."
- **Blocking** — explicit "blocking:" prefix for must-fix.

### Tone

- Be direct but kind.
- "This is hard to follow" → "Could we extract the validation into a named helper?"
- "This is wrong" → "I think there's a subtle issue when X — am I reading this right?"

### Structure

- Start with overall: "Looks good overall, a few concerns below."
- Group comments by file.
- End with a verdict: approve, request changes, or comment.

## Reviewing your own PR

Before requesting review:

1. **Re-read the diff** with fresh eyes.
2. **Run the test suite locally.**
3. **Run the linter and formatter.**
4. **Self-review against this checklist.**
5. **Write a PR description** that explains the why, not just the what.

## Anti-patterns

- Approving without reading. Always read the diff.
- Bikeshedding. Not every variable name is worth a thread.
- "Drive-by refactoring" — fixing unrelated things in someone else's PR. File a follow-up.
- Reviewing 1000-line PRs. PRs should be small enough to review in 15 minutes.
- "LGTM" with no comments. The author deserves feedback, even if it's just praise.
