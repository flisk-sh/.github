# AGENTS.md

This repository holds the organisation profile, the shared workflows and actions, and the decisions and principles that hold for every Flisk repository. A change here reaches all of them.

- Principles: `docs/PRODUCT.md`, `docs/DESIGN.md`, `docs/SECURITY.md`. Changing what the threat model protects or accepts needs an ADR.
- Decisions: `docs/adr/`. A decision about one repository goes in that repository.
- Tests: `node --test scripts/*.test.mjs`. Commits are signed off (`git commit -s`).

<!-- gel:principles:start -->
## Flisk principles

These hold for every Flisk repository. This repository's own documents win where they differ.

- Before you change what a person sees, or decide what to build: [product principles](https://github.com/flisk-sh/.github/blob/main/docs/PRODUCT.md) and [design principles](https://github.com/flisk-sh/.github/blob/main/docs/DESIGN.md).
- Before you add or judge a security measure: the [threat model](https://github.com/flisk-sh/.github/blob/main/docs/SECURITY.md). It says what we accept, too.
- Before you open a pull request: run `/code-review` on the change and check the result in the running product ([why](https://github.com/flisk-sh/.github/blob/main/docs/adr/0009-claude-reviews-and-the-merge-job-approves.md)).

GEL writes this block. Change it [in flisk-sh/gel](https://github.com/flisk-sh/gel/blob/main/lib/batch/principles.mjs).
<!-- gel:principles:end -->
