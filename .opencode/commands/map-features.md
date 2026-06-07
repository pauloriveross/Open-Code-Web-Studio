---
description: "Decompose the product concept into a feature map. Group features by system, surface dependencies, and prioritize."
---

# Map Features

Take `design/concept.md` (or the agreed concept) and produce a feature map.

## Process

1. **Read the concept.** Identify the core flow.
2. **List every feature** needed to deliver that flow. Use the user's input to expand.
3. **Group features by system** (auth, content, search, billing, etc.). Each group becomes a candidate FDSD.
4. **Map dependencies** between systems (e.g., search depends on content).
5. **Prioritize** with the user using a simple M0/M1/M2 framework:
   - **M0** — must ship for the first usable version
   - **M1** — first iteration after launch
   - **M2** — future
6. **Output** to `design/feature-map.md` with the system grouping, dependencies, and M0/M1/M2 labels.

Don't write FDSDs yet. Get the map agreed first.

**Verdict: COMPLETE** — feature map produced.
