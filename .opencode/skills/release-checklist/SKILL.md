---
name: release-checklist
description: "Run a release pre-flight and ship a version. Use when running `/release-checklist` or `/launch-checklist`. Covers pre-release T-7 and T-1 days, release day smoke test, and post-release monitoring."
license: MIT
---

# Release Checklist

A release is a contract with users. If you break things, users notice. The checklist exists to make breaking things less likely.

## When to use this skill

- Running `/release-checklist` or `/launch-checklist`.
- Cutting a version.
- Releasing to staging, production, or both.

## T-7 days: Pre-release

- [ ] All stories in the milestone marked Done
- [ ] No P0 or P1 bugs open
- [ ] Performance budget met (LCP, INP, CLS)
- [ ] Accessibility audit clean (no Critical/Serious issues open)
- [ ] Security audit clean (no Critical/High issues open)
- [ ] SEO checklist complete
- [ ] Browser support matrix tested
- [ ] Mobile device smoke test
- [ ] i18n: all enabled locales translated and reviewed
- [ ] Analytics: events verified in staging
- [ ] Error tracking: source maps uploaded to error tracker
- [ ] Feature flags: rollout plan documented

## T-1 day: Pre-release

- [ ] Release branch cut
- [ ] Changelog drafted
- [ ] Release notes drafted
- [ ] Customer comms drafted (if user-facing)
- [ ] Support team briefed
- [ ] On-call rotation confirmed

## T-0: Release day

- [ ] Final smoke test in staging
- [ ] Deploy to production
- [ ] Verify production deploy (health check, key URLs)
- [ ] Smoke test production (use the smoke test plan template)
- [ ] Monitor error rate for 30 min
- [ ] Monitor performance for 30 min
- [ ] Update status page (if applicable)
- [ ] Send release notes (if user-facing)

## T+1: Day after

- [ ] Review error rate
- [ ] Review performance
- [ ] Review support tickets
- [ ] Close milestone
- [ ] Note any follow-up items

## T+7: Week after

- [ ] Retrospective on the release process
- [ ] Capture lessons learned

## Rollback plan

Every release needs a known rollback path:

- **Trigger:** metric or symptom (error rate, latency, support volume)
- **Decision-maker:** on-call + release manager
- **Steps:** the exact commands or UI clicks to roll back
- **Communication:** status page template, customer comm

If you can't roll back, you can't safely release.

## Roll-forward plan

For some changes (data migrations, irreversible schema), rollback isn't possible. The release must include a roll-forward plan: "if this fails, we fix forward by doing X."

## Feature flags

Use feature flags for risky changes:

- **Default off in production.** Turn on for internal users first.
- **Gradual rollout:** 1% → 10% → 50% → 100%.
- **Kill switch:** the flag is reachable in the admin UI, not buried in config.
- **Cleanup:** once a flag is 100% on and stable, remove the flag in a follow-up release.

## Hotfix path

For P0 / P1 production issues:

1. Branch from `main` named `hotfix/{{id}}-{{slug}}`.
2. Minimal change. Don't sneak in unrelated fixes.
3. Test in staging (fast smoke only).
4. Deploy to production.
5. Forward-merge to `main` (or the release branch) to prevent regression.
6. Write a hotfix doc (`docs/templates/hotfix.md`).
7. Schedule a postmortem if P0 or P1 > 1h.

## Output

For each release, write to: `production/releases/{{YYYY-MM-DD}}-{{version}}.md`

Use `docs/templates/release-checklist.md` for the structure.

## Anti-patterns

- "It's just a small change, skip the checklist." Small changes cause outages too.
- Skipping the staging smoke test because "staging is the same as prod." It's not.
- Rolling back without telling anyone. Always communicate.
- Leaving a feature flag at 10% forever. Cleanup is part of the release.
