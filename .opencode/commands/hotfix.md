---
description: "Coordinate a hotfix: scope the fix, ship a patched release, document the incident, schedule the postmortem."
---

# Hotfix

Coordinate a hotfix from triage to shipped patch.

## Process

1. **Get the incident** (S0/S1 bug or security CVE).
2. **Read** `docs/templates/hotfix.md` and `docs/templates/postmortem.md`.
3. **Scope the fix tight.** Smallest possible change. Disable the feature flag if that ships faster than a fix.
4. **Branch** from the current production tag.
5. **Test**: write a regression test that fails on main and passes on the fix.
6. **Review**: expedited code review (one approver is fine, but the review must still happen).
7. **Ship**: cut a patch release, deploy, verify with smoke.
8. **Communicate**: post an incident note (status page, internal channel).
9. **Schedule** the postmortem within 5 business days.
10. **Open** a follow-up story to remove the bypass, refactor, or improve test coverage.

Speed matters, but never skip the regression test. Hotfixes without tests become recurring incidents.

**Verdict: COMPLETE** — hotfix shipped, follow-up filed.
