---
description: "Cross-artifact consistency check: are FDSDs, ADRs, components, tokens, and tests all telling the same story?"
---

# Consistency Check

Audit that all artifacts describe the same product.

## Process

1. **Pick a slice**: a feature, a flow, or "the whole app."
2. **For each artifact type**, find what it says about that slice:
   - FDSD (design intent)
   - ADR (architectural intent)
   - Component spec (UI intent)
   - UX spec (flow intent)
   - Source code (implementation)
   - Tests (assertions)
   - Docs (user-visible description)
3. **Look for divergence**:
   - Code does what no spec says
   - Spec says what no code does
   - Docs say something different from code
   - Tests assert something different from spec
4. **Output** `docs/reviews/consistency-<date>.md` with findings by slice.

The goal isn't to find perfect alignment (drift is normal); the goal is to find surprising alignment breakage. Surface it. Decide intentionally.

**Verdict: COMPLETE** — consistency audit produced.
