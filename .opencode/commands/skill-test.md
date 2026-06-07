---
description: "Exercise a skill: ask the user to give it a real task, observe the result, capture feedback. Used to validate new skills before publishing."
---

# Skill Test

Test a skill.

## Process

1. **Get the skill name** (or list all skills if "all").
2. **Read** the skill's `SKILL.md` to know what it claims to do.
3. **Ask the user** for a real task that exercises the skill.
4. **Invoke** the skill with the task.
5. **Observe**:
   - Did the skill load? (yes/no)
   - Did the user have to repeat the description? (yes/no, signal of unclear description)
   - Did the skill produce the right shape of output? (yes/no)
   - Did anything fail or surprise the user?
6. **Log** to `docs/qa/skill-test-log.md` with the verdict.
7. **Recommend** improvements to the skill's `description` and `SKILL.md` if needed.

A skill is only as good as its discoverability and clarity. Test both.

**Verdict: COMPLETE** — skill tested.
