# ADR-0020: One listing template gives the awesome lists the look of Ranker

- Status: Accepted. The owner approved the look on 2026-12-29 for agents, apps, skills, devtools and the websites list. If mcps joins is still open
- Date: 2026-12-29
- Follows: [portal-template ADR 0001](https://github.com/flisk-sh/portal-template/blob/main/docs/adr/0001-one-template-one-kit.md) and [ADR 0008](https://github.com/flisk-sh/portal-template/blob/main/docs/adr/0008-gel-brings-the-kit-to-every-portal.md)

## Context

Every awesome list with a website has its own page code and its own look. [Ranker](https://ranker.flisk.si) has the one the owner likes: black, thin lines, a blue glow, numbered rows with green numbers. The owner asked for a template repository named `listing-template` that holds this design, and for the lists to use it.

| List | Site | Made with today |
| --- | --- | --- |
| awesome-claude-agents | agents.flisk.si | Shared catalog code, light cards |
| awesome-claude-apps | apps.flisk.si | The same files as agents |
| awesome-claude-skills | skills.flisk.si | Its own TypeScript, the look of apps |
| awesome-mcp-servers | mcps.flisk.si | Its own code, a 3D opening, a cabinet, a card for each server |
| roadmap (to be awesome-devtools) | roadmap.flisk.si | Jekyll, several views |

A GitHub template is copied once. A later change of the design does not reach the copies.

## Decision

1. **`flisk-sh/listing-template` is a GitHub template with a small, working list in it.** Its look comes from Ranker, and its code from awesome-claude-apps: one file for each entry, static pages, nothing to install.
2. **The design is one folder, `kit/`.** Colours, top menu, opening, search, filters, rows, side boxes, phone layout, and the scripts that make the pages. Nobody edits it in a list.
3. **A list owns what is special:** its entries, `kind.mjs` (name, address, groups, extra fields), and pages of its own.
4. **GEL brings a new `kit/` to every list,** as it does for portals. It opens a pull request, which merges when the list's checks pass.
5. **The entries come first.** The list starts right after the search box, because that is what Ranker found to work ([its ADR 0005](https://github.com/flisk-sh/awesome-github-repos/blob/main/docs/adr/0005-the-home-page-starts-with-products.md)).
6. **Numbers come from Ranker's `catalog.json`,** read when the site is built. A visit costs no Worker request and no database read.
7. **Addresses, files for programs and contributing stay the same.** Links, `/<kind>.json`, `llms.txt` and the pull requests of contributors go on working.
8. **Games keeps its own design.** The owner decided this on 2026-12-29. People go to games.flisk.si to play, not to compare projects.
9. **Ranker stays a Worker with its database.** At the end it takes its colours and rows from the same `kit/`, so that the source of the look does not drift from it.

```text
                 Ranker (ranker.flisk.si)
                 the look          the numbers
                    |                   |
                    v                   |
   +-------------------------------+    |
   | listing-template              |    |
   |   kit/      the design        |    |
   |   kind.mjs  a sample list     |    |
   +-------------------------------+    |
        |                  |            |
   new list:          every change      |
   "Use this          of kit/, by GEL   |
    template"              |            |
        v                  v            v
   +-------------------------------------------+
   | each awesome list                         |
   |   kit/  (copy, never edited)              |
   |   kind.mjs + entries + own pages          |
   +-------------------------------------------+
     agents   apps   skills   devtools   (mcps: open)
```

## Steps

| # | Step | Status |
| --- | --- | --- |
| 1 | The owner makes the repository and marks it as a template | Done |
| 2 | Fill `listing-template`: kit, sample list, tests, README | [listing-template 1](https://github.com/flisk-sh/listing-template/pull/1) |
| 3 | agents and apps. They share their code, so they go first | [apps 7](https://github.com/flisk-sh/awesome-claude-apps/pull/7), [agents 6](https://github.com/flisk-sh/awesome-claude-agents/pull/6) |
| 4 | GEL brings `kit/` to the lists | Not started |
| 5 | skills, with a page for each skill as now | Not started |
| 6 | devtools. The views stay, in the new frame | Not started |
| 7 | mcps, if the owner wants it. The cabinet, the cards and the lines to copy stay. The 3D opening goes | Waits for the owner |
| 8 | Ranker takes its look from `kit/` | Not started |

Each step is its own pull request, with pictures before and after at 390 and 1280 pixels.

![A draft of apps.flisk.si in the look of Ranker, with its real entries](0020-apps-in-the-ranker-look.jpg)

*A draft, not the live site: the entries and star numbers are real, the page is not built yet.*

## Considered options

- **A template and nothing more.** Simple, but the lists look different again after the first change.
- **Use portal-template.** It is made for signed-in work, with a sidebar and forms, and it is a React app. A public list needs plain pages that search engines read.
- **A package on npm.** It needs a publishing token and a release for every small fix.
- **All lists in one repository.** Then no list has a name of its own on GitHub, which is why they were split.
- **Move the lists into Ranker.** One site to look after, but the lists lose their addresses, and every visit costs a Worker request.

## Consequences

- Good: the design is changed once. A new list is a name, its groups and its entries.
- The lists open dark, as Ranker does, and a button switches to light. Before, the sites of apps, agents and skills followed the setting of the visitor.
- A mistake in `kit/` reaches every list. So a change is looked at in the template and in one real list first.
- awesome-model-training, awesome-flisk-framework and awesome-rea-flisk-cases have no website. They can start one from the template later.
