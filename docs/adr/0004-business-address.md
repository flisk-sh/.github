# ADR-0004: Flisk Business lives at business.flisk.si

- Status: Accepted
- Date: 2026-12-22
- Adds to [ADR-0003](0003-product-names.md)

## In short

| What | Use |
|---|---|
| Name | **Flisk Business** |
| Address | **business.flisk.si** |
| Slug in code, links and menus | `business` |

There is no short form. We never write "biz", also not as a second address that forwards.

## Context

ADR-0003 chose the name. While we looked at addresses, `biz.flisk.si` came up as a short version. The owner said no: it looks bad, and one address is enough.

The full word is also what others use. Of 14 companies checked on 2026-12-22, 9 put `business.` in front of their name, among them Google, Amazon, Apple and LinkedIn. None uses `biz` as its main address.

## Decision

1. The name is Flisk Business. The address is business.flisk.si. The slug is `business`.
2. "biz" is not used anywhere: not in a name, an address, a redirect, a slug, a file name or a text.
3. No other address for the same thing: no forbusiness.flisk.si and no flisk.si/business.

## Considered options

- **biz.flisk.si, as the address or as a redirect.** Rejected by the owner.
- **flisk.si/business.** Rejected: Flisk Platform has its own address, so Flisk Business has one too.
- **Other names: Desk, One, Workspace, Works, Pro, Sell, Market.** Rejected: each one makes people think of something else, such as customer support or a paid plan.

## Consequences

- The address is a little long. We accept that, because everyone understands it.
- business.flisk.si is live (2026-12-22). It was step 4 in ADR-0003. The "For business" door on flisk.si opens it.
- Whoever wants a different name or address writes a new ADR first.
