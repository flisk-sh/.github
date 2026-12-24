# ADR-0007: Work with Claude happens in a Project, in the cloud, in auto mode

- Status: Accepted
- Date: 2026-12-24
- Source: [How Boris Cherny uses Claude Code](https://x.com/bcherny/status/2135821781680509089) (Dec 23, 2026), points 1, 2, 3, 6, 7 and 12. The owner asked for his setup across the whole organisation.

## Context

flisk-sh has more than 100 repositories. The work was spread over many single sessions, and each one had to learn the organisation again. A standing session answered the questions of the others. It can no longer be found, and what it knew was not written down.

Much of the setup Boris describes was already here:

| His point | Here before this ADR |
|---|---|
| 4. Claude can check its work | Browser tests, `Site watch`, and deploys that roll back |
| 5. Routines | GEL's scheduled jobs and the claude.ai cloud tasks |
| 9. Automated approval and merging | CodeQL, SonarCloud, GEL guards and the merge job |
| 10. Optimising | `ci-trim` and the batch branch for CI minutes |

What was missing is one place to start work, written principles, weekly upkeep, and a review of the change itself ([ADR-0009](0009-claude-reviews-and-the-merge-job-approves.md)).

## Decision

1. **One Project, "flisk.si", is where work starts.** One thread per goal. Its instructions and memory hold what a new thread must know.
2. **Work runs in the cloud.** A session on the owner's computer is for what only exists there: Docker and Tilt runs of the CLI, Mac apps, a browser that is signed in.
3. **Auto mode is on.** Hard limits are not left to its judgement: they are in rulesets, the required checks and the merge job. `autoMode` rules are read from the user's own settings and not from a repository, so none are committed here.
4. **A request names the result, not the steps.** Good: "Fix the root causes of our flaky tests. Use the CI data. Do it weekly."
5. **Ask for the bigger version.** Not "fix this test", but "fix every flaky test and keep them fixed". The owner decides on architecture and on anything that cannot be undone.
6. **Claude gets the tools we use.** GitHub, Linear and the Flisk connectors are on. A new one is added when a session went wrong because it could not see something.
7. **A decision goes into an ADR,** in the repository it is about, or here when it is about several.

## Considered options

- **One session per repository.** Rejected: most work crosses repositories.
- **A standing session that answers the others.** This is what we had. It ends, and its knowledge is not written down.
- **`autoMode` rules in every repository.** Not possible: Claude Code ignores them there, so that a repository cannot give itself rights ([docs](https://code.claude.com/docs/en/auto-mode-config.md)).

## Consequences

- A new thread starts with context and needs fewer questions.
- Cloud sessions reach only the hosts their environment allows. A live site that is not on that list cannot be checked from there.
- The Project belongs to one account. Contributors do not see it, so anything they need must be in a repository.
