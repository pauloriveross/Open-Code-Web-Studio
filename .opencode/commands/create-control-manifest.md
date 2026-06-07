---
description: "Author or update the control manifest: the index of FDSDs, ADRs, tokens, and components with their dependencies and status."
---

# Create Control Manifest

The control manifest is the project's source of truth for "what exists, what's pending, and what depends on what."

## Process

1. **Read** the current state:
   - `design/fdsd/` (existing FDSDs)
   - `docs/adr/` (existing ADRs)
   - `design/tokens/` (existing token sets)
   - `design/components/` (existing component specs)
   - `src/` (implemented components, hooks, routes)
2. **For each artifact**, record: name, status (drafted | approved | implemented), dependencies, dependents.
3. **Identify gaps** between planned and existing.
4. **Output** at `docs/architecture/control-manifest.md` as a markdown table.
5. **Show the manifest** to the user. Wait for approval.

This manifest is the first thing every director and lead reads at session start. Keep it current.

**Verdict: COMPLETE** — manifest produced or updated.
