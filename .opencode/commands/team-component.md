---
description: "Run a team-style workflow to deliver a single component. Designs, builds, tests, reviews, and adds to the design system."
---

# Team Component

Run a team workflow for one component.

## Process

1. **Get the component** (name and purpose).
2. **Read** the existing component spec (or start from the template).
3. **Stage the team**:
   - `design-system-architect` (placement, naming, API)
   - `component-developer` (implementation)
   - `accessibility-specialist` (a11y)
   - `motion-specialist` (if there's motion)
   - `interaction-designer` (micro-interactions)
   - `qa-tester` (test plan and execution)
   - Framework testing specialist (e.g., `react-testing-specialist`)
4. **For each lens**, produce the contribution:
   - Architect: API shape, naming, slot composition
   - Developer: file structure, props, render logic
   - A11y: keyboard, ARIA, focus, contrast
   - Motion: durations, easings, reduced-motion fallback
   - Interaction: states, transitions, feedback
   - QA: unit, integration, a11y, visual, storybook story
5. **Consolidate** into the component spec and implementation.
6. **Build** and **test** in the framework.
7. **Add a storybook story** (or framework equivalent).
8. **Hand off** to `/code-review` and `/a11y-audit`.

Components are the atoms of the design system. Each one must be exemplary.

**Verdict: COMPLETE** — component shipped.
