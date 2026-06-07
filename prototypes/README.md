# `prototypes/`

Throwaway prototypes. Code that exists to validate a single risky decision and is then abandoned.

## Why prototypes

A prototype is for *learning*, not for shipping. It answers one question: "Will this approach work?" The answer is binary: yes or no. Once the answer is known, the prototype is done.

## When to prototype

Use `/prototype` when you face a risky decision that is:

- **Hard to estimate** without trying (e.g., "can we get 60fps on this animation?")
- **Architecturally significant** (e.g., "should we use WebGL or CSS for this background?")
- **User-facing and novel** (e.g., "does this gesture feel natural?")

Do *not* prototype things that are well-understood. Don't prototype to delay decisions.

## What a prototype looks like

A prototype is:

- **One folder** in `prototypes/<risk-slug>/`
- **Self-contained** — its own `package.json` if it needs one
- **Hardcoded data** — no fixtures, no factories, no auth
- **No tests** — speed of learning > test coverage
- **A README** with: the risk, how to run, what to look for, pass/fail criteria

A prototype is *not*:

- A spike that becomes the production code
- A demo for stakeholders (use Storybook for that)
- A "minimal viable product" (that's a sprint plan, not a prototype)

## Lifecycle

```
Build       →  /prototype
Evaluate    →  user runs it, answers the question
Decide      →  ship the approach, kill the prototype, or iterate
Document    →  record the decision in an ADR (docs/adr/) and the result in production/active.md
```

Prototypes live forever in git history. They never get merged into `src/`. They are a record of what we tried.
