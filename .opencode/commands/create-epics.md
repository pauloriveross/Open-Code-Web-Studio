---
description: "Group user-facing capabilities into epics. Use after FDSDs are approved and before stories."
---

# Create Epics

Decompose the system into epics. Epics are coherent chunks of user value, not technical layers.

## Process

1. **Read** the feature map (`design/feature-map.md`) and the FDSD set.
2. **Cluster** capabilities into 5-10 epics. An epic should be:
   - Independently demoable
   - Roughly 1-4 weeks of work
   - Cuts across multiple components/systems
3. **For each epic**, draft:
   - Title
   - Vision (1 sentence)
   - Goals and Non-Goals
   - Success Metrics (3-5 measurable outcomes)
   - Stories (placeholder list, refined in `/create-stories`)
4. **Output** to `production/epics/<epic-slug>.md`.
5. **Show the drafts** to the user. Wait for approval.

Don't write code. Don't write stories yet. Epics are the unit of planning; stories are the unit of execution.

**Verdict: COMPLETE** — epics produced.
