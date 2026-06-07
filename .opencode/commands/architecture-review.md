---
description: "Review the architecture for coherence, lock-in risk, and alignment with the FDSD set. Verdict on first line."
---

# Architecture Review

Audit the architecture: ADRs, FDSDs, the control manifest, and the source tree's alignment.

## Process

1. **List** all ADRs in `docs/adr/`, all FDSDs in `design/fdsd/`, the control manifest, and the top-level files of `src/`.
2. **Apply** `engineering-director` lens:
   - Are ADRs consistent with each other?
   - Do FDSDs reference real ADRs?
   - Is the control manifest up to date?
   - Is the source tree aligned with the architecture (no surprise tech)?
3. **Output verdict** on the first line: `[ARCH-REVIEW]: APPROVE` or `CONCERNS` or `REJECT`.
4. **Below the verdict**, list concerns with file:line references.

If CONCERNS, list exactly which ADRs/FDSDs need to be revised. REJECT means the architecture has a blocking issue (e.g., a fundamental choice is being violated).

**Verdict: COMPLETE** — review delivered.
