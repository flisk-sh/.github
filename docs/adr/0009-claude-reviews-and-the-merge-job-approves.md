# ADR-0009: Claude reviews before the push, and the merge job approves

- Status: Accepted
- Date: 2026-12-24
- Source: [Boris Cherny's setup](https://x.com/bcherny/status/2135821781680509089), points 4 and 9

## Context

About 4,300 pull requests were merged in the organisation in the week to 2026-12-24, so a person cannot read them all. On a pull request, CodeRabbit comments, CodeQL and SonarCloud scan, the GEL guards and the tests run, and the [merge job](https://github.com/flisk-sh/gel/blob/main/docs/adr/0006-a-job-merges-green-agent-pull-requests.md) lands it when all is green. No review by Claude was found on any of them.

Anthropic's hosted Code Review [needs a Team or Enterprise plan](https://code.claude.com/docs/en/code-review.md). Claude in GitHub Actions needs an API key that is billed per use. The `/code-review` command works in a session on any plan.

## Decision

1. **The session that wrote the change runs `/code-review` before it opens the pull request:** `medium` by default, `high` for sign-in, payments, person data, secrets, a workflow with write access, or a migration. `low` is enough for text. It fixes what it finds first.
2. **It checks the result, not only the tests:** it opens the page, runs the command or calls the endpoint, and writes in the pull request what it saw.
3. **It stays with the pull request until it lands:** it fixes red checks and answers review comments. A comment is resolved by a change or by a reason, never by closing it silently.
4. **The merge job is the approval.** This ADR adds no new right to merge. A pull request that needs the owner is a draft or carries the label `hold`.
5. **Security findings follow the [threat model](../SECURITY.md).**

## Considered options

- **Hosted Code Review on every pull request.** Reopen this when the account is on a plan that has it. At this number of pull requests, limit it to the repositories that matter most.
- **Claude in CI with an API key.** Rejected for now: most pull requests here are small and made by rules, and each run would cost money.
- **A person approves every pull request.** Rejected in gel ADR 0006.

## Consequences

- The session that wrote the code also starts its review. CodeRabbit and the scanners stay as the second opinion.
- Nothing forces the command to run. If bugs that it would have found keep landing, make it a check.
- Contributors' pull requests keep their own rules ([gel ADR 0032](https://github.com/flisk-sh/gel/blob/main/docs/adr/0032-approved-contributor-pull-requests-merge-by-themselves.md)).
