# `production/`

The studio's planning and delivery artifacts. Everything that has to do with *what we're shipping and how it's going*.

## What lives here

| File / Folder | What it contains |
| --- | --- |
| `stage.txt` | The current project stage: Concept \| Systems Design \| Technical Setup \| Pre-Production \| Production |
| `review-mode.txt` | The current review mode: full \| lean \| solo |
| `active.md` | The single most important file. A living summary of what's in flight, what's blocked, and what's about to ship. Updated continuously. |
| `feature-map.md` | Output of `/map-features`: systems, dependencies, M0/M1/M2 labels |
| `epics/` | Output of `/create-epics`: one file per epic |
| `stories/` | Output of `/create-stories`: one file per story |
| `sprint-plan-<n>.md` | Output of `/sprint-plan`: a sprint's plan |
| `sprint-status.md` | Output of `/sprint-status`: the live snapshot of the current sprint |
| `bugs/` | Output of `/bug-report` and `/bug-triage` |
| `releases/<version>/` | Per-release artifacts: checklist, changelog, patch notes, runbook |
| `launches/<launch>/` | Per-launch artifacts: checklist, comms plan, asset links |
| `experiments/<id>.md` | Per-experiment spec and results |
| `retros/<date>-retro.md` | Per-retro notes |
| `milestones/<milestone>-review.md` | Per-milestone reviews |
| `qa/` | Test plans, regression suite index, flakiness log, evidence |
| `perf-history.md` | Append-only log of perf profile and budget check results |
| `archive/` | Completed sprints, retired stories, deprecated artifacts |

## `active.md` — the file every lead reads first

`active.md` is the studio's heartbeat. It answers, in one page:

- What's in flight right now
- What's blocked and why
- What's about to ship and what's gating it
- What changed since last update
- Who owns what

`active.md` is updated:

- At the end of every work session
- After every story DONE
- After every bug report
- After every release
- After every retro

If you don't know what's happening, read `active.md`. If `active.md` is stale, fix it.

## Lifecycle of a story

```
/create-stories  →  production/stories/<slug>.md           Status: TODO
/sprint-plan     →  production/sprint-plan-<n>.md          picked
/dev-story       →  Status: IN PROGRESS
/story-done      →  Status: DONE → production/archive/<sprint>/
                  active.md updated
```

## Lifecycle of a release

```
/release-checklist  →  production/releases/<v>/checklist.md
/changelog          →  production/releases/<v>/changelog.md
/launch-checklist   →  production/launches/<launch>/checklist.md
/hotfix             →  production/releases/<v>/hotfix.md + production/releases/<v>/postmortem.md (TBD)
/day-one-patch     →  production/releases/day-one/
```

## What does *not* live here

- **Design artifacts** — that's `design/`
- **Architecture decisions** — that's `docs/adr/`
- **Test code** — that's `tests/` and `src/`
- **Source code** — that's `src/`

`production/` is the artifact layer that *describes the work*, not the work itself.
