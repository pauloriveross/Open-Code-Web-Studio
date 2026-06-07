---
release: {{version}}
date: {{YYYY-MM-DD}}
release-manager: {{name}}
status: Pre-release | Released | Rolled back
---

# Release Checklist — {{version}}

## Pre-Release (T-7 days)

- [ ] All stories in milestone marked Done
- [ ] No P0 or P1 bugs open
- [ ] Performance budget met (LCP, INP, CLS)
- [ ] Accessibility audit clean (no Critical/Serious issues open)
- [ ] Security audit clean (no Critical/High issues open)
- [ ] SEO checklist complete
- [ ] Browser support matrix tested
- [ ] Mobile device smoke test
- [ ] i18n: all enabled locales translated and reviewed
- [ ] Analytics: events verified in staging
- [ ] Error tracking: source maps uploaded
- [ ] Feature flags: rollout plan documented

## Pre-Release (T-1 day)

- [ ] Release branch cut
- [ ] Changelog drafted
- [ ] Release notes drafted
- [ ] Customer comms drafted (if user-facing)
- [ ] Support team briefed
- [ ] On-call rotation confirmed

## Release Day (T-0)

- [ ] Final smoke test in staging
- [ ] Deploy to production
- [ ] Verify production deploy
- [ ] Smoke test production
- [ ] Monitor error rate for 30 min
- [ ] Monitor performance for 30 min
- [ ] Update status page (if applicable)
- [ ] Send release notes (if user-facing)

## Post-Release (T+1, T+7)

- [ ] T+1: review error rate, performance, support tickets
- [ ] T+1: close milestone
- [ ] T+7: retrospective on release process

## Rollback Plan

- **Trigger:** {{metric-or-symptom}}
- **Decision-maker:** {{name}}
- **Steps:**
  1. {{step-1}}
  2. {{step-2}}
  3. {{step-3}}
- **Communication:** {{template-and-channel}}

## Notes

{{any-release-specific-notes}}
