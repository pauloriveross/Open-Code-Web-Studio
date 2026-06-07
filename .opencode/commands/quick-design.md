---
description: "Rapidly sketch a system design without the full FDSD ceremony. Use for small, well-understood systems or when time is short."
---

# Quick Design

A lighter version of `/design-system`. For when the system is small or well-understood.

## Process

1. **Ask the user** 4-5 questions:
   - What does the system do?
   - What's in scope? What's NOT?
   - What are the inputs and outputs?
   - What can go wrong?
   - What are the non-functional requirements (latency, bundle, a11y)?
2. **Produce a one-page design** at `design/fdsd/<system-slug>.md` with the 8 FDSD sections, but terse (one paragraph each, not tables of 9 states).
3. **Tag it** as `Status: Quick` in the frontmatter.
4. **Recommend**: when this grows beyond 1 page, run `/design-system` to expand it to full FDSD.

**Verdict: COMPLETE** — quick design produced.
