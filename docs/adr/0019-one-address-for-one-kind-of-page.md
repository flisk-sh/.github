# ADR-0019: One address for one kind of page, and the word is "Sign in"

- Status: Accepted by Kate on 2026-12-29, who asked to fix them all
- Date: 2026-12-29
- Adds to [ADR-0018](0018-one-word-for-one-thing.md)

## Context

The same kind of page has another address on almost every Flisk site. Sign-in has six (`/auth/start`, `/auth/login`, `/login`, `/signin`, `/sign-in`, `/auth/github`), and so has sign-out. Keys are at `/keys`, `/tokens`, `/console/keys`, `/console?section=keys`, `/?section=keys` or `/developers`. `/new` adds something on five sites and means "What is new" on Trends. The shared top bar has to keep a table of the differences.

People also read two words for one act. Buttons on the sites say "Sign in" and "Sign out", and the shared top bar says "Log out".

## Decision

1. **The words are Sign in, Sign out and API key.** "Login" stays for a GitHub username and in the name Flisk Login.
2. **[docs/GLOSSARY.md](../GLOSSARY.md#page-addresses) lists one address for each kind of page.** A new site uses these from the start.
3. **An address changes with a redirect.** A page people open redirects for good. A sign-out that is a form POST accepts the old address too until no site or top bar uses it.
4. **The glossary also holds the usage counts,** in a section of its own, so that it shows where the work is.

## Considered options

- **Log in and Log out.** 188 uses of "log in" against 4,090 of "sign in", so it means more work for the same result.
- **`/login` and `/logout`.** Shorter, but 14 sites have `/auth/start` already and one site has `/login`.
- **`/auth/logout` for sign-out.** More sites have it than `/auth/signout`, but it brings the second word back.
- **`/tokens` or `/api-tokens` for keys.** "Token" already means AI tokens, CI tokens and service tokens here.
- **`/onboarding`.** No site has such a page. `/start` is on Platform and says what to do.

## Consequences

- The sites changed on 2026-12-29, each in its own pull request. Links and docs that name an old address go on working, and are fixed over time.
- Code keeps a sign-in page of its own, as Voto does, so both have it at `/sign-in`.
- The counts are from one day. They get old, and are counted again when someone needs them.
