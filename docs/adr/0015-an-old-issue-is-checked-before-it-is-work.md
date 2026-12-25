# ADR-0015: An old issue is checked against today's code before it counts as work

- Status: Accepted by the owner on 2026-12-25
- Date: 2026-12-25

## Context

The organisation has about 1,750 open issues. 158 of them are calls to test a product ("Find 10 bugs in ..."). So "what is left?" has no useful answer.

On 2026-12-25 we checked two groups against the code on `main`. In flisk-sh/code, 10 of the 112 reports that no ADR covers were already fixed: 286, 341, 421, 430, 436, 456, 465, 545, 564 and 570. The other 102 still look open; most were checked by reading the code named in the report, not by running the app.

The other group was 18 reports in repositories that no project owns:

- 6 were already fixed: flisk-inference 41, 43 and 169, flisk-import 84, flisk-ecommerce-example 63 and homebrew-tap 6.
- 1 was not a bug: bot 95. The `$2` it reports is part of a script that makes links, not a link on the page.

At least 9 more ask for a `SECURITY.md`, a code of conduct or a pull request template. GitHub already shows the ones in this repository for every public repository without its own.

## Decision

1. **A pull request that fixes an issue says `Fixes #N`,** so that GitHub closes it.
2. **Before an issue older than two weeks is worked on, it is reproduced on `main`.** If it is fixed, it is closed as completed. If it was never a bug, it is closed as not planned.
3. **An issue that asks for a file this repository already gives to all is closed.**
4. **One sweep goes through the other 1,590 issues once,** repository by repository, and closes only what was checked. A contributor's issue gets a sentence that says why.
5. **"What is left" is then counted without the calls to test.**

## Considered options

- **Close everything older than a month.** Rejected: 5 of the 18 were real and small enough to fix the same day.
- **Leave them.** Rejected: sessions keep picking up work that is done.

## Consequences

- The sweep costs Claude usage, so it runs in small parts.
- A wrongly closed issue can be reopened.
