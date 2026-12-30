# ADR-0022: Usage reads the same on every Flisk site

- Status: Accepted by Kate on 2026-12-30, who asked for the glossary and all sites
- Date: 2026-12-30
- Adds to [ADR-0018](0018-one-word-for-one-thing.md) and [ADR-0019](0019-one-address-for-one-kind-of-page.md)

## Context

"Usage" means something else on almost every site. Platform shows the last 30 days with requests and cost. Inference shows requests and tokens under `?section=usage`. Chat's "Usage today" shows what is left of a daily limit. Fleet's "Usage" is a list of starts and stops. Search calls its page "Use".

## Decision

1. **The words are in [docs/GLOSSARY.md](../GLOSSARY.md#usage):** Usage, Requests, Input tokens, Output tokens, Cost, Left today, Activity.
2. **A Usage page shows, in this order:** the period, then Requests, Tokens and Cost for what that service counts, then a row for each day. A number a service does not count is left out, not shown as zero.
3. **The address is `/usage`.** Old addresses go on working.
4. **A site's Usage page links to [platform.flisk.si/usage](https://platform.flisk.si/usage),** which adds up all of Flisk.

## Considered options

- **Send every site's Usage link to Platform and remove the pages.** Platform does not count Code or Host yet, and a site's page has detail by key.
- **One shared component for all sites.** The sites are built with different kits, so it would mean rebuilding them first.

## Consequences

- Each site changes in its own pull request.
- Names in code and databases stay.
