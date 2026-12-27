# Flisk North Star

## The direction

Help a developer go from an idea or an existing codebase to a working, healthy
multi-service application with the least possible setup and maintenance effort.

## The metric

**Weekly active projects with a healthy Flisk-managed stack.**

A project counts once in a week when `flisk up` started it and every service
passed its health check. Stars, downloads and repository count are not the
metric.

Why this one: it measures value delivered, not interest. It includes the whole
core path (services found, dependencies wired, stack started, checks green),
and its four-week retention shows whether Flisk is still useful after the first
try.

## Targets

Set on 2026-12-27. Only projects outside the Flisk organisation count.

| By | Target |
| --- | --- |
| 15 January 2027 | 4 of 5 people new to Flisk reach a healthy stack without help |
| 31 January 2027 | 3 projects active in the same week |
| 31 March 2027 | 10 projects active in the same week |

If 20 people are asked and none runs Flisk on a project of their own, we find
out why before we build more.

npm downloads, stars, merged pull requests and the number of repositories are
not targets. They show interest or work done, not use.

## Who it is for

A developer or small team running several services (and often agents) on their
own laptop who does not want to hand-write Compose, Tilt or proxy config.

## Supporting measures

| Measure | Question it answers |
| --- | --- |
| Time to first healthy stack | How fast is the first success? |
| First-run success rate | How often does the first try work? |
| Weekly active projects | Is it used again? (the North Star) |
| Four-week retention | Is it still useful after the first try? |

## How repositories connect

Every repository in this organisation declares one measured headline metric in
`gel.json` under `north_star`, and says how it helps the metric above. The
[GEL](https://github.com/flisk-sh/gel) `north-star` guard checks that the metric
exists, that a result is recorded, and that it is fresh. GEL enforces the
evidence. It does not choose the direction; this file does.

## How we measure it

Two numbers, never added together and never estimated:

- **Confirmed by hand.** Projects whose own people told us that they ran
  `flisk up` that week and it was healthy. The targets above use this number
  while there are few users. A project is named in public only if its people
  agree.
- **Opt-in telemetry.** Flisk CLI 1.4.99 and later sends one weekly count of
  healthy stacks, only after the user says yes. It has no ID, so it cannot say
  which stacks are the same project or show four-week retention. It misses
  everyone who does not opt in, so it is a lower bound.

Until one of them has a result, the metric is reported as "not yet measured".

## What we deliberately do not build

- A production cluster orchestrator. Flisk is for the local inner loop.
- Kubernetes manifest generation (Helm, Kustomize, Flux and Argo stay with the
  user's own workflow).
- Anything whose success we can only claim, not measure.
