# Shared glossary

The words that mean the same thing in every Flisk repository: in the interface, code, documents and databases. One thing has one word. A shared word wins over a repository's own `GLOSSARY.md`, which only adds the words of that product.

A word under _Avoid_ is not used for this meaning. A phrase under _Except_ means something else and stays allowed. A phrase under _Fix_ is one that GEL changes by itself on pages and in messages; everything else GEL only reports. A note in brackets explains a word. Why these words: [ADR-0018](adr/0018-one-word-for-one-thing.md).

## People and teams

**Team**:
People who share Flisk sites and projects. A team can own things, as a user can. Its id starts with `team_`.
_Avoid_: org, organization, organisation, company, tenant, workspace, group, `org_`, `tenant_`
_Except_: GitHub organization, npm workspace, bun workspace, Google Workspace, Dependabot group

**Team page**:
The page on account.flisk.si where people are invited to a team and removed from it.
_Avoid_: org page, organization page, tenant page, company page, workspace page

**Member**:
A user who is in a team. Every member has a role: member or admin.
_Avoid_: teammate, seat, collaborator
_Except_: GitHub collaborator

**Admin**:
A member who can also change the team's things, and invite and remove people.
_Avoid_: owner (as the name of a role in a team), manager
_Except_: package manager, password manager

**User**:
One person with a Flisk login, known by an id that starts with `usr_`.
_Avoid_: customer, profile
_Except_: browser profile, GitHub profile

**Owner**:
The user or team that a thing belongs to, such as a site or a project. It is not a role in a team: that is an admin.

## Signing in

**Sign in**:
To prove who you are at Flisk Login, so that a site knows you. There is no separate sign-up: the first sign-in makes the user. "Login" alone is not banned, because it is GitHub's name for a username and part of the name Flisk Login.
_Avoid_: log in, logging in, log on
_Fix_: log in
_Except_: GitHub login

**Sign out**:
To end the session of a site in this browser.
_Avoid_: log out, logging out, log off
_Fix_: log out

**API key**:
A secret that a person makes on a Flisk site, so that a program can use the site for them.
_Avoid_: API token
_Except_: Cloudflare API token

## Usage

One thing is shown the same way on every site: the same name, the same address and the same words. Why: [ADR-0022](adr/0022-usage-reads-the-same-everywhere.md).

**Usage**:
What a person used of a Flisk service in a period. The page and its menu item are called "Usage", and the period is written out, such as "Last 30 days".
_Avoid_: consumption, usage statistics
(A menu item "Use" is not the name of this page. The verb "use" stays.)

**Requests**:
How many times a service was asked for something. A row of numbers says "Requests", not "Calls".
(In code, a meter or a field named `calls` stays.)

**Input tokens** and **Output tokens**:
The tokens a person sent to a model, and the tokens in its answers. "Tokens" alone is both together.
_Avoid_: prompt tokens, completion tokens
_Except_: `prompt_tokens`, `completion_tokens` (fields of the OpenAI API)

**Cost**:
What the usage cost, in US dollars at list price. It says whose money: Flisk pays, or your own account. An estimate starts with "About".

**Left today**:
What remains of a daily limit. It is not usage, so it is never the name of a Usage page.
_Avoid_: usage today, quota

**Activity**:
A list of single events, newest first, such as every computer that started and stopped. It is not usage.

## Page addresses

One kind of page has one address on every Flisk site, and a new site uses these from the start. An old address goes on working: a page redirects, and a sign-out accepts both. Why these: [ADR-0019](adr/0019-one-address-for-one-kind-of-page.md).

**A page is a path, not a query** ([ADR-0024](adr/0024-a-page-is-a-path.md)). Every page a person can open, a part of a bigger page too, has its own path: `/usage`, never `/?section=usage` or `/console?section=usage`.

- The path is the page's name from this glossary, in lower case, with `-` between words.
- Never `?section=`, `?tab=`, `?page=` or `?view=`. What comes after `?` only narrows what the path already shows: a search (`?q=`), a filter (`?only=errors`), a language, a campaign.
- An old address redirects to the new one and keeps the rest of its query.
- A link to another Flisk site uses its path.

| Kind of page | Address to use | Old addresses | Note |
| --- | --- | --- | --- |
| Send a person to sign in | `/auth/start` | `/auth/login`, `/login`, `/signin` (on Code it is `/sign-in`), `/auth/github` (also a callback) | |
| A sign-in page of the site's own, before `/auth/start` | `/sign-in` | | Voto and Code have one. Code had it at `/signin` |
| Sign out | `/auth/signout` | `/auth/logout`, `/auth/out`, `/logout`, `/signout`, `/sign-out` | |
| Make and remove API keys | `/keys` | `/tokens` (only where it lists API keys), `/?section=keys`, `/console?section=keys`, `/console/keys` | On Ads `/keys` opens a part of a bigger page |
| How to use the site from a program | `/developers` | `/connect` (only where it explains the API), `/docs` (only with the label API) | |
| Guides for people | `/docs` | | |
| Requests from programs | `/api/...` | | Never a page. Fleet has `/v1/...` |
| The API description | `/openapi.json` | | |
| Add a thing of your own | `/new` | | |
| What was added lately | `/latest` | `/new` (only for "What is new") | |
| Offer a thing for a public list | `/submit` | | |
| See what you used | `/usage` | `/console/use`, `/console?section=usage`, `/?section=usage` | Fleet has no such page and leads to Platform's |
| The first page after you sign in | `/overview` | `/?section=overview`, `/console?section=overview` |  |
| What happened, one row for each event | `/activity` | `/console?section=activity` |  |
| Connect accounts of other services | `/providers` | `/console?section=providers` |  |
| A part of your settings | `/settings/...` | `/settings?section=...` |  |
| First steps for a new person | `/start` | | Not `/onboarding`, `/get-started`, `/welcome` or `/quickstart`. `login.flisk.si/start` is for programs and stays |

Two shared lists name these addresses, and change in the same step as a site: `assets/bar.js` in flisk-sh/flisk.si (the shared top bar) and `src/sites.js` in flisk-sh/login, which is checked every day.

Words in code and documents are fixed when a file is changed anyway, not all at once.

## How often each word is used

Counted on 2026-12-29 with a text search over the default branches of 120 public repositories, about 21,000 files. Private, archived and forked repositories are not counted, nor are ADRs, glossaries, changelogs, lock files, images and generated folders. Capitals do not matter and plurals count. A word inside a longer name, such as `user_id` or `signIn`, is not counted, except where the word itself is written with `-` or `_`.

A count is a map of where to look, not a number of mistakes: it mixes all meanings of a word. "Use instead" says "Keep" where the word is right or means something else.

| Word | Uses | Files | Repositories | Most in | Use instead | What else it counts |
| --- | ---: | ---: | ---: | --- | --- | --- |
| team | 3,209 | 696 | 67 | flisk-cli, website, awesome-claude-skills | Team | Often this meaning, but also marketing texts and plugin catalogs |
| org | 4,861 | 1,627 | 103 | flisk-erp-system, gel, flisk-cli | Team | Mostly web addresses (`registry.npmjs.org`) and GitHub organizations |
| organization | 578 | 250 | 50 | flisk-cli, github-organization-starter, secrets | Team | Mostly GitHub organizations |
| company | 541 | 222 | 38 | flisk-cli, learn, chat | Team | Mostly real companies |
| tenant | 91 | 37 | 12 | sdd, compose-index, flisk-thor-storefront | Team | |
| workspace | 1,260 | 501 | 58 | flisk-cli, flisk-erp-system, gel | Team | Mostly npm and bun workspaces |
| group | 8,228 | 2,005 | 120 | awesome-claude-skills, flisk-cli, gel | Team | Mostly categories in catalogs and groups in workflows |
| member | 327 | 153 | 37 | flisk-cli, gel, analytics | Member | Also GitHub organization members |
| teammate | 50 | 36 | 11 | sdd, flisk-cli, awesome-claude-skills | Member | |
| collaborator | 88 | 48 | 13 | flisk-cli, connectors, secrets | Member | Mostly GitHub collaborators |
| seat | 494 | 53 | 10 | badges, flisk-cli, .github | Member | Mostly the founding seats of the badge |
| admin | 1,037 | 326 | 48 | flisk-cli, compose-index, flisk-thor-storefront | Admin | Also admin pages of other software |
| manager | 886 | 227 | 39 | roadmap, awesome-claude-skills, flisk-cli | Admin | Mostly package managers |
| owner | 5,554 | 1,604 | 120 | flisk-cli, gel, ship | Owner | Mostly the owner of a GitHub repository |
| user | 11,150 | 3,385 | 118 | flisk-cli, chat, demos | User | Also the `user` role in AI chats and the user of a Flisk CLI stack |
| customer | 664 | 230 | 36 | learn, flisk-erp-system, grow | User | Mostly customers of the businesses we write about, and the ERP example |
| profile | 1,564 | 469 | 53 | flisk-cli, browser, chat | User | Mostly Docker Compose and browser profiles |
| account | 5,841 | 1,531 | 83 | voto, chat, code | Keep | Also GitHub and cloud accounts |
| sign in | 4,090 | 1,226 | 70 | chat, voto, learn | Sign in | Includes `sign-in` |
| signin | 842 | 258 | 35 | voto, login, founder | Sign in | Mostly code and addresses |
| log in | 188 | 110 | 26 | chat, gel, flisk-cli | Sign in | |
| login | 10,158 | 1,585 | 81 | chat, connectors, ship | Keep | Mostly a GitHub username in code (`user.login`), and the site Flisk Login |
| sign up, signup | 337 | 166 | 37 | founder, chat, flisk-cli | Sign in | Also signing up with other services |
| sign out, signout | 735 | 350 | 38 | chat, voto, flisk.si | Sign out | |
| log out, logout | 166 | 100 | 31 | flisk-cli, flisk.si, gel | Sign out | Includes the shared top bar |
| API key | 1,134 | 423 | 50 | chat, gel, flisk-cli | API key | Includes keys of other services, such as AI providers |
| API token | 177 | 67 | 17 | flisk-cli, flisk-import, gel | API key | Mostly tokens of other services |
| access token | 377 | 186 | 38 | connectors, flisk-cli, chat | Keep | Mostly OAuth and GitHub tokens |
| token | 11,625 | 2,075 | 102 | flisk-cli, connectors, code | Keep | Also AI tokens, CI tokens and service tokens |
| onboarding | 416 | 249 | 19 | flisk-cli, flisk-erp-system, website | Keep | |
| get started | 111 | 68 | 23 | website, flisk-cli, gel | Keep | |
| quickstart | 846 | 374 | 35 | flisk-cli, website, readme-score | Keep | |
| submit | 1,240 | 387 | 81 | voto, awesome-github-repos, chat | Keep | Also form buttons |
| console | 1,706 | 547 | 68 | flisk-cli, fleet, search | Keep | Also the console of the browser and of tests |
| dashboard | 1,306 | 512 | 97 | flisk-erp-system, flisk-saas-starter, flisk-cli | Keep | Mostly other products and examples |
