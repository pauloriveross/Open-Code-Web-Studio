---
description: "Author a Frontend System Design Doc (FDSD) for one system. Use when starting a new MVP system or when scope is unclear."
---

# Design System

Author an FDSD for one system.

## Usage

`/design-system <system-name>`

## Process

1. **Confirm the system.** If `/map-features` was run, the user picks a system from the map. Otherwise, the user names it.
2. **Read** `docs/templates/fdsd.md` and `docs/rules/fdsd-format.md`.
3. **Ask the user** clarifying questions to fill the 8 sections:
   - Overview (1 paragraph)
   - Goals and Non-Goals
   - API Contract (types, endpoints, events, props)
   - States and Edge Cases (table of 9+ states)
   - Dependencies
   - Performance Budget (numbers)
   - Accessibility
   - Open Questions
4. **Draft the FDSD** to `design/fdsd/<system-slug>.md`.
5. **Show the draft** to the user. Wait for approval.
6. **Update** `production/stage.txt = Systems Design` if this is the first FDSD.

Don't write code. Don't write component specs. One system at a time.

**Verdict: COMPLETE** — FDSD written, awaiting director review.
