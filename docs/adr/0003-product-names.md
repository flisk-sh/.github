# ADR-0003: Three product names: Flisk, Flisk Business, Flisk Platform

- Status: Accepted
- Date: 2026-12-22

## In short

| For | Name | Address | What is inside |
|---|---|---|---|
| Everyone | **Flisk** | flisk.si | Search, Maps, Translate, Videos, Library, Games, Studio, Chat |
| People who sell something | **Flisk Business** | business.flisk.si (live since 2026-12-22) | Founder, Grow. Ads later |
| Developers | **Flisk Platform** | platform.flisk.si | Ship, Inference, Fleet, Analytics, Traces, Connectors, the checks, Code, Browser, the CLI |

## Context

flisk.si lists more than 90 products and links. A visitor cannot tell which are for them. The panel for developers had two names: the site said Platform, the repository and the texts said console.

What others do, checked on 2026-12-22:

- Of 16 cloud and developer companies, 9 call their panel a console, 4 a dashboard, and 3 something else. Anthropic and OpenAI put the whole developer offer at `platform.`: platform.claude.com and platform.openai.com.
- Companies with everyday apps (Yahoo, Yandex, Naver, Kagi, Proton and others) give that set no name of its own. They use the company name.

## Decision

1. **Three names, one for each kind of person.** The table above is the whole list. A new product goes into one of the three. It does not get a fourth group.
2. **Platform is the only word for the developer product.** We do not call it console, cloud or dashboard. Names of other companies' products stay as they are.
3. **Everyday apps have no name of their own.** They are Flisk. They stay free and need no sign-in.
4. **Each product keeps its own name and address.** This decides where a product is shown, not what it is called.
5. **A product goes where its user is.** Browser is a tool for agents and Code is for developers, so both are in Platform. A browser made for people would go to Flisk.
6. **One Flisk Account for all three.**

## Order of work

One step at a time. The next one starts when the one before is live.

| # | Step | Done when |
|---|---|---|
| 1 | Flisk Platform can deploy an app | A real deploy from platform.flisk.si works |
| 2 | One word everywhere: "platform" in the texts, and the repository flisk-sh/console becomes flisk-sh/platform | No page says "console" about our product, and a deploy after the rename is green |
| 3 | flisk.si shows three doors: a search box with the everyday apps, "For business" and "For developers" | The new first page is live in all four languages |
| 4 | Flisk Business, version one: paste your link, see your visitors, whether AI can find you, and who to contact today | Three real owners have used it for a week |
| 5 | Decide about Ads | Search and Maps have enough visitors to show ads to. In the last 30 days they had 47 and 18 |

Until step 3, "For business" can link to Grow.

## Considered options

- **Flisk Console.** Most clouds use the word. But the site is more than a panel: it also has the SDK, the list of services and a comparison.
- **Flisk Cloud.** Clear, but it promises servers and databases of our own, and an uptime promise. Flisk has none of these.
- **Flisk Desk or Flisk Everyday for the everyday apps.** "Desk" means customer support in software (Zendesk, Freshdesk, Zoho Desk). A separate name is one more thing to explain.
- **Founder and Grow next to Maps and Search.** Rejected: a person who looks for a map does not need sales emails.

## Consequences

- A visitor chooses between three doors, not 90 links. The full list stays available on flisk.si.
- "Platform" is a vague word, so a short line always goes with it: "Deploy, AI, analytics and checks for your app."
- Changing one of the three names, or the order of work, needs a new ADR that replaces this one.
