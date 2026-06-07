---
description: "Run a performance profile on a specific flow or page. Identifies the dominant bottleneck. Output: ranked list of fixes."
---

# Perf Profile

Profile a specific page or flow to find the dominant bottleneck.

## Process

1. **Get the target**: a URL, a route, or a flow name.
2. **Profile**:
   - Network waterfall
   - JS parse/eval/execute time
   - Long tasks (>50ms)
   - Re-renders (React DevTools Profiler / Vue DevTools / etc.)
   - Layout thrash
   - Image and font loading
   - Cache hit rate
3. **Output** a ranked list of bottlenecks, each with:
   - What's slow (with numbers)
   - Why it's slow
   - Proposed fix
   - Estimated impact (% improvement)
4. **Append** the profile to `production/perf-history.md`.

The output should be actionable. Don't profile for profile's sake; pick a flow, find the bottleneck, fix it.

**Verdict: COMPLETE** — profile produced.
