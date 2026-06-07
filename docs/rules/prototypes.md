# Prototype Standards

Applies to files matching `prototypes/**`.

## What Is a Prototype?

A prototype is a **throwaway** piece of code that:

- Validates a hypothesis quickly.
- Is expected to be deleted or rewritten before production.
- Is not part of the shipped product.

Common reasons to spin up a prototype:

- Test if a third-party API actually does what the docs claim.
- Compare two framework approaches side by side.
- Validate a UX pattern with a clickable demo.
- Spike a complex algorithm to confirm the math works.
- Try a build-tool configuration before committing.

## Rules

### 1. README Is Required

Every prototype directory must have a `README.md` with:

- **Hypothesis** — what are you trying to learn?
- **Approach** — what did you build to test it?
- **Result** — what did you learn? (filled in after the prototype is done)
- **Status** — `in-progress` / `concluded` / `abandoned`
- **Owner** — who's running this?

If a prototype has no README, it gets deleted.

### 2. Relaxed Coding Standards

The strict standards in `docs/coding-standards.md` are relaxed here:

- Hardcoded strings are fine (you'll throw it away).
- Untyped code is acceptable for short spikes.
- Tests are optional but encouraged for complex logic.
- Style is whatever gets to the answer fastest.

What is NOT relaxed:

- No secrets in source.
- No commits to the main branch from a prototype.
- No shared dependencies with production code. Prototypes are isolated.

### 3. Isolated

A prototype is a self-contained subdirectory:

```
prototypes/
  2026-06-07-compare-state-libs/
    README.md
    package.json
    src/
```

It has its own `package.json` (or `pyproject.toml`, etc.), its own dependencies, its own build. It does not import from `src/`.

### 4. Deadline

Every prototype has a deadline. The README's "Status" field is updated when the deadline hits:

- `concluded` — we learned what we needed, archived for reference.
- `abandoned` — hypothesis changed, no longer relevant.
- `extended` — promoted to a real project (move to `src/` or its own repo).

A prototype older than 2 weeks with status `in-progress` gets reviewed. If it has value, it graduates. If not, it's archived.

### 5. Conclusion Is Documented

When the prototype is done, update the README's "Result" section:

- What we learned.
- Which approach we picked (if applicable) and why.
- What we'd do differently.
- Link to the FDSD / ADR that incorporates the conclusion.

A prototype with no "Result" section is incomplete. Treat it like a story without "Done" criteria.

### 6. No Production Code in Prototypes

You will be tempted to copy a clever bit of prototype code into `src/`. Resist. Rewrite it to production standards. The prototype is a learning artifact, not a source.

If the prototype code is good enough, the conclusion should be "promote to `src/`" and a follow-up story does the rewrite.

## Anti-Patterns

- "It's just a prototype" used as an excuse to skip the README. The README is the deliverable.
- Prototypes that grow into the actual product. They become unmaintainable.
- A prototype directory with no clear owner.
- Hypotheses without falsifiability. "I want to see if this looks nice" is not a hypothesis.
