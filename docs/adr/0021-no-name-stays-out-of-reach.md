# ADR-0021: A name somebody else took is never a dead end

- Status: Accepted by Kate on 2026-12-30, who asked to find every gap for duplicates and fix them
- Date: 2026-12-30

## Context

The first person to put Flisk Platform's starter page online got `platform-flisk-sh.app.flisk.si`. Everybody after them got random characters on the end, and Flisk Analytics refused to count visits there. Elsewhere a name, a domain or a listing that somebody took first could not be had at all. Each product was built and tried by one person, who never met the second.

## Decision

1. **A name Flisk makes for a person carries that person's own name**, so that many people can do the same thing.
2. **Where a person picks a name and it is taken, the answer offers free ones.**
3. **Where a name stands for something real, such as a website, whoever proves they own it can take it**, also after somebody else added it.
4. **A new feature that takes a name is tried with a second account** before it counts as done.

## What was checked

Every public flisk-sh repository that stores something for more than one person was searched for unique names and for "taken" answers.

| Where | The name | What the second person got | Now |
| --- | --- | --- | --- |
| Ship, long address and Platform's starter page | `<repo>-<owner>.app.flisk.si` | random characters; Analytics refused the address | `<repo>-<your login>`, the starter `page-<your login>` (ship ADR 0059) |
| Analytics, websites | a domain | "belongs to someone else", no way back | proof on the website moves it (analytics ADR 0033) |
| Voto, listings | a product's website | "already has a Maker", write to us | proof on the website moves it (voto ADR-0022) |
| Founder, business names | `<name>.app.flisk.si` | "already in use" | three free names to press |
| Ship, short names | `<name>.flisk.sh` | free names offered already (ship ADR 0019) | no change |
| Search, sites | a domain | several people can each prove one site | no change |
| Partners | a website | each person has their own list, proven by a code | no change |
| Pages | `/@<login>/<name>` | already under your login | no change |
| Platform projects, Business sites, Traces, Jobs | per person or not unique | nothing to clash | no change |
| Templates with a domain in `wrangler.toml` (launch, portal) | a Flisk domain | `rename` and `setup` replace it before a deploy | no change |

## Consequences

- Addresses that exist do not change. A `-flisk-sh` address stays with its project until that project is deleted and deployed again.
- A Ship app cannot prove itself to Analytics with a file, because a Worker cannot fetch that address of its own zone. With the new addresses another person rarely holds it.
- Private repositories and repositories that hold no names of people were not changed.
