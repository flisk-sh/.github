# ADR-0008: Product, design and security principles are written once, here

- Status: Accepted
- Date: 2026-12-24
- Source: [Boris Cherny's setup](https://x.com/bcherny/status/2135821781680509089), point 8

## Context

A model that does not know our principles fills the gap with its own. Without a threat model it assumes the worst and adds sign-ins, warnings and confirmations we do not want. The principles existed, spread over ADRs in several repositories. On 2026-12-24 no repository had a `docs/PRODUCT.md`, and 26 of more than 100 had an `AGENTS.md`.

## Decision

1. **Three documents here hold for every repository:** [PRODUCT.md](../PRODUCT.md), [DESIGN.md](../DESIGN.md) and [SECURITY.md](../SECURITY.md). They collect decisions already made and link to them.
2. **Every product repository points to them** from its `AGENTS.md`, in a short block that GEL writes (producer `principles`). The text is not copied, so it cannot go out of date.
3. **A repository's own document wins.** It is written only when a product differs.
4. **Templates, starters and examples do not get the block.** People copy those into their own projects, where our principles do not belong.
5. **A principle changes by pull request.** Changing what we protect or accept in the threat model needs a new ADR.

## Considered options

- **Three files in every repository,** as in Boris's post. Rejected: more than 300 files that say the same and drift apart. He works in a few large repositories, we have many small ones.
- **Only in the Project's instructions.** Rejected: contributors and sessions outside the Project would not see them.

## Consequences

- An agent has to open a link to read the principles. The block says when that is worth it.
- The threat model is public. It names no weakness that is not already visible in public code.
