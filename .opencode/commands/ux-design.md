---
description: "Author a UX spec for a single user flow. Use when a flow is too detailed for an FDSD but not yet at the component level."
---

# UX Design

Author a UX spec for a user flow.

## Process

1. **Identify the flow.** Get the trigger (FDSD, story, or user request).
2. **Read** `docs/templates/ux-spec.md`.
3. **Define**:
   - User goal
   - Pre-conditions
   - Steps (happy path)
   - Branches (3-5 edge cases)
   - States per step (what the user sees, hears, can do)
   - Empty states
   - Error states and recovery
   - Success confirmation
   - Telemetry to capture
4. **Draft** at `design/ux/<flow-slug>.md`.
5. **Show the draft** to the user. Wait for approval.

This sits between FDSDs and component specs. Multiple component specs may reference one UX spec.

**Verdict: COMPLETE** — UX spec produced.
