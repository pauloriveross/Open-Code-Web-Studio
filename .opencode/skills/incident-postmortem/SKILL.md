---
name: incident-postmortem
description: "Write a blameless postmortem after a P0 or extended P1 incident. Use within 5 business days of the incident. Covers timeline, root cause, contributing factors, action items, and lessons learned."
license: MIT
---

# Incident Postmortem

A postmortem is a learning artifact, not a blame artifact. We assume everyone involved was acting in good faith with the information they had. We improve systems, not people.

## When to use this skill

- A P0 happened.
- A P1 lasted longer than 1 hour.
- An incident had a non-obvious root cause.
- The same class of incident has happened before.

## When NOT to use this skill

- A routine bug (use the bug report template).
- A P3 or P4 that was self-resolved.

## The blameless mindset

- **Focus on systems and signals**, not individuals. "The on-call engineer didn't notice X" → "The alert threshold was set high enough that X didn't trigger."
- **Assume good intent.** The person who caused the incident didn't know they were causing it.
- **Document everything, even if uncomfortable.** A postmortem that hides the cause is useless.
- **No names in the root cause section.** Use roles ("the on-call", "the deployer", "the user who reported").
- **Names belong in the timeline** as facts of who-did-what-when.

## The structure

Use `docs/templates/postmortem.md`. Required sections:

1. **Summary** — what happened, who was affected, how long.
2. **Impact** — duration, users, revenue, severity.
3. **Timeline** — minute-by-minute events, all in the same timezone.
4. **Root cause** — one paragraph (or a fishbone).
5. **Contributing factors** — 3–5 things that made it worse.
6. **What went well** — what worked, what we want to repeat.
7. **What went wrong** — what didn't, what we want to change.
8. **Where we got lucky** — what could have been worse.
9. **Action items** — concrete, owned, dated. (See below.)
10. **Lessons learned** — one paragraph.
11. **Appendix** — logs, dashboards, related incidents.

## Action items

The postmortem is incomplete without action items. Each one needs:

- **What** — a specific change
- **Who** — a single owner (not "the team")
- **When** — a due date
- **Why** — which contributing factor it addresses

Action items go in the tracker as separate tickets, linked to the postmortem doc. The postmortem owner follows up.

**Bad action items:**

- "Be more careful with deploys." (Not actionable, not a system change.)
- "Improve monitoring." (Which alerts? What threshold?)
- "Document the process." (What process? Where?)

**Good action items:**

- "Add an alert for X metric breaching Y threshold, owned by @alice, due 2026-07-01."
- "Refactor the deploy script to require a 2-person approval for prod, owned by @bob, due 2026-06-20."
- "Add a runbook entry for the X failure mode, owned by @carol, due 2026-06-15."

## The timeline

The timeline is the spine of the postmortem. It should be:

- **In one timezone** (UTC usually, or the company's primary timezone).
- **Minute-by-minute** for the acute phase; hourly for the recovery.
- **Sourced from logs and chat**, not memory. Pull from incident channel, status page, deploy logs.
- **Include alerts that fired** (and alerts that didn't).

## Root cause analysis

Pick a method:

- **5 Whys** — ask "why" five times. Good for simple linear causes.
- **Fishbone (Ishikawa)** — categorize contributing factors (people, process, technology, environment). Good for complex incidents with multiple causes.
- **Swiss cheese model** — when multiple defenses all failed at once.

The "root cause" is rarely a single thing. The incident required multiple failures to align.

## Severity for action items

- **P0 action items** ship within 2 weeks. No exceptions.
- **P1 action items** ship within the quarter.
- **P2 action items** go in the backlog with the postmortem linked.

## Review and approval

- **Author** drafts.
- **Reviewers:** the on-call(s), the incident commander, an engineering lead.
- **Approval:** the director whose org was impacted.
- **Distribution:** engineering team, leadership (if P0).
- **Archive:** `production/postmortems/{{YYYY-MM-DD}}-{{incident-id}}.md`

## Anti-patterns

- **Blaming an individual.** "Alice pushed a bad deploy" — the system should prevent bad deploys.
- **No action items.** "We'll be more careful" is not an action.
- **Action items without owners.** "The team" is not an owner.
- **Postmortem theater.** Writing a doc, never reading it, never acting on it. Track action items.
- **Delaying the postmortem.** Memory fades. 5 business days max.
