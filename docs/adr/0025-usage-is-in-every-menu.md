# ADR-0025: Usage is in every signed-in menu

- Status: Accepted by Kate on 2026-12-31, who asked for the missing Usage in the side menu, on every site, and for the decision written down
- Date: 2026-12-31
- Adds to [ADR-0022](0022-usage-reads-the-same-everywhere.md)

## Context

Usage counts what a person used across Flisk and Platform shows it. Most signed-in sites did not lead there: Chat, Fleet, Host, Account and Ship had no row, and Chat, Fleet, Search and Inference only had a link deep inside a page.

## Decision

1. **Every signed-in side menu has a row called Usage.** It opens [platform.flisk.si/usage](https://platform.flisk.si/usage).
2. **The shared menu draws the row, not the site.** That is `assets/side.js` of flisk.si, and `kit/Menu.tsx` of portal-template.
3. **A site with its own Usage page keeps its own row** and gets no second one. That page links to Platform (ADR-0022).
4. A visitor who is not signed in gets no row.

## Considered options

- **Each site adds the row.** A new site would forget it, which is how it went missing.
- **A GEL check that reports a menu without it.** A report still needs somebody to repair each site. The shared menu cannot forget.

## Consequences

- A new site has the row without writing anything.
- A site with a menu of its own, not one of the two shared ones, adds the row itself. Today that is only the Flisk Code app, which has its own Usage panel.
- The row is there on sites where Flisk does not count anything yet, such as Host. The numbers are of the whole account.
