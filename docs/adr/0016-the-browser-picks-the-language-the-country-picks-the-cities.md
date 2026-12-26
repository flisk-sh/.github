# ADR-0016: The browser picks the language, the country picks the cities

- Status: Accepted by the owner on 2026-12-26
- Date: 2026-12-26

## Context

The owner asked for all of Flisk in the visitor's own language, and for Flisk Maps to show the main cities of the country people come from. Maps opened on Ljubljana for everybody.

What the sites did on 2026-12-26:

| Site | Language at its first address |
|---|---|
| search.flisk.si | The browser's language, in place, 8 languages. Choosing English in the menu led back to `/`, so a German browser got German again |
| maps.flisk.si | English. Hindi only at `/hi/`. A test forbade a guess |
| flisk.si | English. Dutch, German and Hindi at their own addresses, a choice is kept in the `flisk_lang` cookie |

Maps counts page views per country (`/api/visits`, no addresses). Up to 2026-12-26: United States 998, Netherlands 246, Singapore 32, Belgium 31, Germany 27, Canada 23, United Kingdom 21, Poland 17, and 35 more countries. Slovenia had 2. The American number includes hosting networks, so it says little about people. Each place counts at most once per ten minutes on a server, so the numbers rank countries and do not count visitors.

## Decision

1. **The language comes from the visitor, in this order:** the address (`/de/` or `?lang=de`), the choice they made before (`flisk_lang` cookie, a language code and nothing else), the browser's list (`Accept-Language`), English.
2. **The country never decides the language.** Someone in the Netherlands with an English or Ukrainian browser reads English or Ukrainian. Browsers send their language; a request without one is almost always a robot, and it gets English.
3. **The country decides what is local:** the cities on the map and the example search. It is Cloudflare's country code for the request (`request.cf.country`). No address is stored, and the country is not kept with a visitor.
4. **The page changes in place. No redirect.** Each language also has its own address, with `canonical`, `hreflang` and `x-default`, so search engines find all of them. English is chosen by name (`?lang=en`), because the first address follows the visitor.
5. **Such a page is `Cache-Control: private` with `Vary: Accept-Language, Cookie`,** so no shared cache gives one visitor's page to another.
6. **Numbers decide the order of work, not what one visitor sees.** Page views per country and Analytics' visitor languages say which language and which site come next.
7. **Maps and Search go first.** A translation is complete for the strings a site draws itself; a test compares the languages. Text from map data and turn-by-turn sentences may stay in their source language.

## Considered options

Impact, confidence and ease from 1 to 10, multiplied. They are our estimates, not measurements.

| Option | I | C | E | ICE |
|---|---|---|---|---|
| **Browser for the language, country for the cities** | 8 | 9 | 7 | **504** |
| Stay English and offer the other language in a line | 5 | 6 | 8 | 240 |
| Country for both | 4 | 6 | 7 | 168 |

- **Country for both.** Rejected: wrong for everybody who lives abroad, travels or uses a VPN, and for countries with several languages. Google [advises against](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) adapting content by IP address, and its crawler comes mostly from the United States.
- **Offer the language in a line.** Rejected: one more thing on the screen, and the visitor has to do what the browser already said.
- **Redirect to the language's address.** Rejected: Google advises against it, and a shared link would jump.

Google's crawler [sends no `Accept-Language`](https://developers.google.com/search/docs/specialty/international/locale-adaptive-pages), so it sees English at the first address and needs the separate addresses of point 4.

## Consequences

- A visitor who chose nothing can see another language than before. The menu brings English back in one click, for a year.
- Since [ADR-0017](0017-one-language-choice-for-every-flisk-si-site.md) one choice counts on every site. Before it: the choice is kept per site. One choice for all of `*.flisk.si` needs the cookie on the shared domain, and flisk.si has to move its own cookie at the same moment, or two cookies with one name disagree. That is a separate step.
- flisk.si, Platform and Grow keep their own rules until each is moved to this one. A test on flisk.si that forbids a guess changes then.
- Every new string on a localized site needs its translations.
