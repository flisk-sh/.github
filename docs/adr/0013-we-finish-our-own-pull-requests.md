# ADR-0013: We finish our own pull requests, and questions do not go to the owner first

- Status: Accepted
- Date: 2026-12-25
- Adds to: [ADR-0007](0007-work-happens-in-projects-in-the-cloud.md) and [ADR-0009](0009-claude-reviews-and-the-merge-job-approves.md)

## Context

On 25 December the owner asked several times to merge, fix and deploy everything, and got lists back: what was merged, and what still had a conflict that "another thread" would solve. The owner then asked who is meant to fix these conflicts. Nobody had been named.

Threads also stopped with a question to the owner and waited for hours, although the answer was often known or easy to undo.

## Decision

1. **A merge conflict or a red check on the owner's own ready pull request is ours to fix,** in every repository, without asking. Whoever finds it fixes it, or hands it to the thread that is working on it and checks that it was done.
2. **"Merge all" means every ready pull request the owner opened.** Not included: drafts, the label `hold`, contributors' pull requests, and the repositories `ship` and `secrets`.
3. **The merge job still does the merging,** with green checks and no open review comments. If the pull request is stuck, we fix the reason and do not merge around it.
4. **Someone else's branch is handled with care.** Look at the last commits first, and wait if there was a push in the last minutes. Merge the base branch in, never force-push, and keep what both sides meant.
5. **A question goes to the project's coordinator, with a recommendation, and the thread carries on with other work.** The coordinator answers it or asks the coordinating project.
6. **These still need the owner's own yes:** permission prompts, going live where a pull request says that it waits for the owner, money, deleting, sign-ins and security.

## Considered options

- **Each pull request belongs only to the thread that opened it.** Rejected: threads end, and then nobody has it.
- **The owner decides on each conflict.** Rejected by the owner.
- **Merge by hand when the job is slow.** Rejected: on this day a pull request of Chat was merged without the job while its tests were still running. They passed later, but nothing had made sure of that.

## Consequences

- Two threads can start on one conflict. Point 4 and the coordinator keep that rare, not impossible.
- The coordinator answers more questions, and a wrong answer is found later than if the owner had been asked. That is why point 6 stays.
