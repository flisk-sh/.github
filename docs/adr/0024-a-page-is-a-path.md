# ADR-0024: A page is a path, not a query

- Status: Accepted by Kate on 2026-12-31, who asked for routing to be in the glossary, with rules and automatic fixes
- Date: 2026-12-31
- Adds to [ADR-0019](0019-one-address-for-one-kind-of-page.md)

## Context

ADR-0019 gave one address to each kind of page, but let `/keys` and `/usage` redirect to a query such as `/?section=keys` or `/console?section=keys`. So the address a person sees still differs from site to site. Inference, Fleet, Host, Flisk Model and Chat's settings name their pages this way.

## Decision

1. **Every page a person can open has its own path.** The rules are in [docs/GLOSSARY.md](../GLOSSARY.md#page-addresses).
2. **`?section=`, `?tab=`, `?page=` and `?view=` do not name pages.** A query only narrows what a path shows.
3. **Old addresses redirect,** so links in other places go on working.
4. **GEL checks and fixes.** It fails a new page named by a query, and changes old links to other Flisk sites to the new path.

## Considered options

- **Keep `?section=` and only redirect the short address to it.** Cheaper, and it is what was in place: people still see two shapes of address.
- **`/console/<name>`.** It keeps a second word in front of every address, and `/usage` and `/keys` would still redirect.

## Consequences

- Each site changes its routes in its own pull request.
- A site serves the new paths before anything links to them.
