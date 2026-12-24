# Product principles

What every Flisk product has in common. Read this before you change what a person sees or decide what to build. A repository's own `docs/PRODUCT.md`, README or ADR wins where it says something else.

The direction and its one metric are in [NORTH_STAR.md](NORTH_STAR.md). The product names are in [ADR-0003](adr/0003-product-names.md).

## Who we build for

| Product line | Person | What they came for |
|---|---|---|
| **Flisk** (flisk.si) | Anyone | A page, a map, a translation, now, without an account |
| **Flisk Business** (business.flisk.si) | Someone who sells something | To be found, and to know who to contact today |
| **Flisk Platform** (platform.flisk.si) and the CLI (flisk.sh) | A developer or small team with several services | A healthy stack with one command, and a place to run it |

A change serves one of these people. If you cannot say which, do not build it.

## Principles

1. **The first minute gives a result.** A visitor gets something real before we ask for a name, a key or a payment. Everyday apps need no sign-in.
2. **Ask for it, get a link.** The answer to a request is a thing that works, not an explanation of how to make it.
3. **Show real things.** Screenshots, numbers and examples come from a real run. We say "not measured yet" when that is true. We never estimate in public.
4. **Fewer choices.** A new product goes into one of the three lines. A new page replaces or joins an old one before it adds a link.
5. **Free means free.** We say what the limit is and what happens at the limit.
6. **Leave with your work.** What a person makes can be downloaded, and what the CLI generates is plain and readable.
7. **Plain words.** Short sentences a non-native reader understands. No word in a button that the person has not seen before.
8. **A feature that nobody can check is not done.** It has a test, a live check or a measured number.

## What we do not build

The list in [NORTH_STAR.md](NORTH_STAR.md#what-we-deliberately-do-not-build) is binding. In addition: no dark patterns, no invented reviews or user counts, and no feature whose only purpose is to be listed.

## When principles collide

The person's result comes first, then their privacy and safety, then our speed, then our numbers.
