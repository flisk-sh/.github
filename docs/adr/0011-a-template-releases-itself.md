# ADR-0011: A template releases itself, and flisk-cli follows it

- Status: Accepted
- Date: 2026-12-24
- Follows: [ADR-0010](0010-a-template-is-a-working-app.md), [ADR-0001](0001-release-and-rollback.md) point 6

## Context

After ADR-0010 the five templates were merged, and the owner was asked to press "Publish release" five times, then to wait for a pull request in flisk-cli. They answered: do it, or make a system that does it. The same clicks would come back with every later change.

## Decision

1. **A template releases itself after each merge that changes what a person gets.** Its `verify` workflow tests the app and starts it with `flisk up` on `main`, and then calls [`template-release.yml`](../../.github/workflows/template-release.yml) here. The commits since the last tag set the version: `feat` is a minor release, a breaking change a major one, anything else a patch.
2. **Upkeep is not a release.** GEL pins, workflows, `docs/` and the documents about the repository are left out ([`UPKEEP`](../../scripts/template-auto-release.mjs)).
3. **Only the tested commit is released.** When `main` has moved on, the run of the newer commit releases both.
4. **The version is the tag.** `package.json` keeps the version of the app a person starts with, so nothing is pushed to `main` and the repository's own `GITHUB_TOKEN` is enough.
5. **GEL moves the versions in flisk-cli.** The `template-tags` producer of `Batch org changes` in flisk-sh/gel writes the newest releases into `examples/byo/templates.json`. flisk-cli's checks do not start the templates, so the producer takes only a release whose commit passed `flisk up` in the template's repository.

## Considered options

- **Extend [`action-release.yml`](../../.github/workflows/action-release.yml).** It stamps a version into a Python file and runs Python tests. The version rules are shared, the rest is not.
- **Let flisk-cli read the default branch.** Then a merge in a template can turn flisk-cli red with no change in flisk-cli.
- **Release on a schedule.** Fewer releases, but a finished fix waits, and a second workflow has to prove that the commit is green.

## Consequences

- A merged dependency update is a patch release. GEL collects them, so flisk-cli gets at most one pull request every 6 hours.
- A bad release is undone by the next one (ADR-0001). A tag is never moved.
