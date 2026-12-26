# ADR-0017: One language choice for every flisk.si site

- Status: Accepted. The owner asked to continue the localization; the step was picked for them and can be undone
- Date: 2026-12-26
- Completes [ADR-0016](0016-the-browser-picks-the-language-the-country-picks-the-cities.md)

## Context

flisk.si, Maps and Search follow the same order: the address, an earlier choice, the browser, English. The choice was kept in a `flisk_lang` cookie on each site alone, so a visitor picked their language again on every site.

## Decision

1. The language menu writes `flisk_lang` with `Domain=.flisk.si`, like the shared bar's cookies. One year, `SameSite=Lax`, `Secure`, the language code and nothing else.
2. Before that it removes the site's own older cookie: `flisk_lang=; Path=/; Max-Age=0`, without a domain.
3. Until then a browser can send two cookies of that name. **The last one counts.** Browsers list the older cookie first, and the shared one is the newer.
4. A site that does not have the chosen language goes on to the browser's language, and leaves the cookie alone.
5. Only a click in a language menu writes the cookie. An address (`/de/`, `?lang=de`) or a guess never does.

A new site reads and writes it the same way:

```js
const shared = /(^|\.)flisk\.si$/.test(location.hostname);
if (shared) document.cookie = 'flisk_lang=; Path=/; Max-Age=0';
document.cookie = `flisk_lang=${lang}; Path=/; Max-Age=31536000; SameSite=Lax${shared ? '; Domain=.flisk.si' : ''}; Secure`;
```

## Considered options

- **A new cookie name.** Rejected: every site would read two names for a year, and everyone's earlier choice would be lost or need copying.
- **Pass `?lang=` on links between sites.** Rejected: it works only for a visitor who follows such a link, and it fixes the language in every shared address.

## Consequences

- flisk.si, Maps and Search share the choice. Other sites keep their own way until each is changed to this one.
- Every host under flisk.si receives the cookie, apps that people deploy to `*.app.flisk.si` included, and any of them can change it. It holds a language code, so sites treat it as a preference, check it against their own list, and never use it for anything else.
- A choice made before this change stays on its own site until the visitor picks a language anywhere.
