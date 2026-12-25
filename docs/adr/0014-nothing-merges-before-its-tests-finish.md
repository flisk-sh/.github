# ADR-0014: Nothing merges before its own tests finish

- Status: Proposed. It changes who can merge, so it needs the owner's yes.
- Date: 2026-12-25
- Adds to: [ADR-0009](0009-claude-reviews-and-the-merge-job-approves.md)

## Context

GitHub can refuse a merge until named checks pass. Most of our repositories name one check, `gel / GEL guards`. The tests are not named, so GitHub merges without them.

The rule also does not hold for the owner's account, which may always bypass it. Every Claude session works with that account, so in practice the rule binds only outside contributors and bots.

On 2026-12-25 we read the last merged pull requests of 12 repositories, up to 12 in each, 144 in all:

- 10 were merged while a test, scan or guard was still running: code 616, 621, 622 and 623, pages 410, 411 and 412, flisk-inference 245, flisk-import 188 and founder 207.
- 2 were merged with a red check: flisk-inference 237 and 238.

**Auto-merge does not help by itself.** It waits only for the checks that the rule requires, so for the guards and not for the tests. On the same day learn 216 and badges 53 were merged this way: auto-merge was on, `gel / GEL guards` passed, and `browser` (learn) and `test` (badges) finished after the merge. All of them passed in the end.

On the same day chat 1198 was merged with failing tests, and chat.flisk.si got no updates for almost an hour.

## Decision

1. **Each repository with tests gets one last job, `CI passed`.** It waits for all test jobs and fails if one failed or was cancelled. A job that was skipped on purpose counts as passed. `pages` already has it.
2. **`CI passed` and `gel / GEL guards` are both required on `main`.**
3. **Nobody bypasses these two, the owner's account included.** In an emergency the owner switches the rule off in the repository's settings, which leaves a record.
4. **A workflow that pushes to `main` by itself** (a formula or a version) keeps its right through its own app, not through the owner's account.
5. **Order:** code, flisk-inference, founder and flisk-import first, then learn and badges, which use auto-merge, then the rest, one repository at a time. chat does its own.

## Considered options

- **Ask sessions to wait.** This is the rule today, and the numbers above are the result.
- **Require every test job by name.** Rejected: renaming a job then blocks every merge until someone changes the settings.
- **Switch auto-merge off.** Not needed: with `CI passed` required, it waits for the tests too.
- **Leave it to the merge job.** It waits for green, but a session can merge around it.

## Consequences

- A merge waits for the slowest test. With no free machine at GitHub, nothing merges, urgent fixes included.
- A flaky test now blocks. It has to be fixed, not skipped.
