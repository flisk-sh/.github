# ADR-0006: The Platform course is how Flisk finds its own bugs

- Status: Accepted (2026-12-24). Nothing here is built yet.
- Date: 2026-12-24
- About: [learn](https://github.com/flisk-sh/learn), [platform](https://github.com/flisk-sh/platform), [business](https://github.com/flisk-sh/business), [portal-template](https://github.com/flisk-sh/portal-template), [traces](https://github.com/flisk-sh/traces), [gel](https://github.com/flisk-sh/gel) and [connectors](https://github.com/flisk-sh/connectors). This ADR is the map. Each repository gets its own ADR for its part (see *Order of work*).

## In short

The catalog lists 102 entries and nobody knows which of them work. The owner cannot test them all by hand. So the Flisk Platform course on Learn becomes the test: each lab step uses one product through Flisk Platform, a product failure becomes a grouped error in Flisk Traces, and a GEL job turns each group into a revert or an entry in the fix list.

Flisk Business is covered in the same way (decision 9). The diagrams show the Platform half.

### Now

![Now: the owner tests by hand, Platform can act on one service, 88 catalog entries are links that nobody checks, and most errors stay in a Worker log](0006-now.svg)

### Asked

![Asked: a lab step goes through Platform to a service with one request id, a failure becomes an error group in Traces, and a GEL job opens a revert or files the group](0006-asked.svg)

## Context

Read from `main` of each repository on 2026-12-24. Nobody signed in. The live trace table was counted the same day (see *Traces*).

**Platform**

- A project is a name, a site and a repository, kept per person in Platform. No other service reads it. Business, Grow, Analytics and Ship each keep their own list.
- A project shows 14 services. Platform acts on one (Ship). It reads seven public checks. The other 88 catalog entries are links, and their `status` is a label that no check sets.
- connectors ADR 0132 allows signed calls to Ship, Analytics, Inference, Fleet and Traces. Only Ship is built.

**Business**

- It is built from portal-template, like Platform, and both take `kit/` from there. None of the three has any trace code.
- It keeps its own list of sites and asks Platform's `/api/check` for most of what it shows. So one fault in a check can appear on both sites.
- .github ADR 0003 holds new Business features until three real owners have used version one for a week.

**Learn**

- A Platform course exists: three lessons, no lab. It says Platform shows a line "for every Flisk service". It shows 14.
- The browser knows the lab and the step. Learn does not pass them on, and Learn sends nothing to Traces.

**Traces**

- One event per call: `route`, `kind`, `why`, and a few more fields. No stack, no file, no error group, no state. Rows live 14 days. Reading needs the admin sign-in.
- Eight repositories send: chat, flisk-inference, fleet, gardener, grow, bot, jobs and brain. Each has its own copy of the client. Most Workers send nothing.
- Fleet turns an exception into a plain 500 before the client sees it, so the real message never arrives.
- The table held 389 rows (1,057 events) from 10 to 24 December. 850 events were model calls refused at a daily limit. 117 were errors: chat 49, inference 40, bot 19, grow 9. They are failures of outside services or free limits, or give only a status code. None names a bug that a rule could fix.
- Only inference, chat, bot, grow and gardener have rows. Business, Platform, Learn and Ship have none, because they send nothing. Fleet, jobs and brain have sending code and no rows; why is not known.

**GEL**

- 24 fixers. A fix is safe without a model because the guard that found the problem is run again and must be quiet. A runtime error has no such check.
- Live failures already have a path: Site watch writes a list, and a cloud task (a model) opens the fix. Site watch sees only signed-out first pages.
- The GEL App cannot write issues outside its own repository, and the task that worked through open issues is off. A bot that only files issues would have no reader.

**Accounts**

- Pretend users exist only on a developer's own computer. In production a learner needs a real GitHub account, and for Fleet, Host and Ship a real provider key that can cost money.
- Switching accounts is accepted (connectors ADR 0139) and not built. Teams are postponed (0141).

## Decision

1. **The course is the test.** Extend the existing Platform course on Learn; do not start a second one. Five parts, each with a lab.
   - Graded steps use the services that Platform can really reach (14 today).
   - Every other product gets an "open it and say what happened" step with three answers: worked, failed, could not try.
   - Learn keeps the answers, so "works" in the catalog can come from evidence.
2. **One request id.** Learn makes an id for each lab step and sends it, with the lab and the step, to Platform. Platform sends it on with its signed call. A learner's wrong answer is not an error; only a product failure is.
3. **One Traces client, from GEL.** The client becomes a shared file in `gel/templates/shared`, and a guard reports a Worker that does not use it. It catches the exception before it becomes a 500, and sends the commit.
4. **Traces gets error groups.** A group has a stable key, first and last seen, a count, a state (open, fixing, fixed, ignored) and the repository it belongs to. A read key lets a job list groups.
5. **The fixer is a GEL job, not a second bot.** Working name: Trace watch. It reads the groups every six hours and writes a list, as Site watch does.
   - First rule: errors that begin with a deploy get a revert pull request. That needs no diagnosis.
   - Everything else is one entry per group in the fix list that GEL already has.
   - A new rule is written only when the real counts show a class of error that repeats.
6. **One project, owned by Platform.** Other services may read a person's projects through a signed call. A service must still work when Platform is down, so the read is optional. This needs a new ADR in connectors, because 0132 covers only Platform calling others.
7. **A practice account.** A learner, and an agent that takes the course, must be able to try signed-in steps without a real provider key or a public deploy. How is decided in a connectors ADR (see *Options*).
8. **Tell the learner.** The course says that a failed step is recorded, and what is recorded. Text from an error is cleaned before it reaches a public pull request, and a job treats it as data.
9. **Flisk Business is covered too.** The owner asked for this on 2026-12-24.
   - **Its own short course** on Learn, for a business owner who writes no code: add your website, read the checks, fix one thing. It is not more parts in the Platform course, because the reader is another person.
   - **The same Traces client.** GEL stays the one source of the file. portal-template connects it once in `kit/server`, and Business and Platform get it with a kit update. Each site has its own Traces key, and the key already says which app sent the error, so no new field is needed.
   - **One fault, one group.** When Business asks Platform for a check, it passes the request id on. A failure inside the check belongs to the service that failed, and Business and Platform are recorded as where it was seen.
   - **The shared project covers Business's site list.** The connectors ADR decides for both lists. The Business half is built only after the three-owners week. The course and the error client are not new Business features and do not wait.

## Options

| Option | Good | Bad |
|---|---|---|
| **A course that drives the products (chosen)** | Each failure has a known step; learners and agents both produce it | Few learners today, so the first data comes from an agent |
| An agent that dogfoods all day | No course to write | The owner has no compute for it; nobody learns anything |
| Only widen Site watch | Already built | It cannot sign in or click, and that is where the bugs are |
| **A second course for Business (chosen)** | Speaks to an owner who writes no code | Two courses to keep correct |
| Business as more parts of the Platform course | One course | Developer words for a reader who has a shop |
| **Fixer as a GEL job (chosen)** | Reuses brakes, merge job, token and lists | GEL grows again |
| A second bot, "Flisk Help" | A clear name for the idea | A second key with write access to every repository; two jobs editing the same files (gel ADR 0036); the name reads as Helpdock; "Desk" was rejected for the same reason in ADR 0003 |
| A model that writes every fix | Fixes more | Costs money per error; the owner asked for no model |
| **Project in Platform (chosen)** | The table and the page exist | Platform finds people by GitHub id; it needs the Flisk user id first |
| Project in connectors | Next to the connections | The owner does not want it there; connectors has no page |
| Project in login | One place for users | connectors ADR 0141 keeps "is this mine" out of login |

Practice account, to be chosen in connectors:

| Option | Good | Bad |
|---|---|---|
| One fixed test user, like Fleet's `flisk-chat-e2e` | Small; exists as a pattern | Everybody shares one user's data |
| A practice mode on each person's own user | Own data; no second account | Every service must know the mode |
| A demo provider in each service, like Fleet's demo pod | No key, no cost | Written service by service |

## What a rule can fix without a model

From what GEL's fixers do today. None of these exists yet.

| Error | Without a model |
|---|---|
| Errors begin with a deploy | Revert pull request |
| A binding is missing and its id is in the repository | Add it |
| Our own host blocked by our own page rules | Add it; a person merges |
| A missing secret, an expired key, a used-up limit | File it; the value is not in the code |
| Wrong route, null value, timeout, logic | Group and file |

So most groups will be filed, not fixed. The value of the job is that each bug is seen once, with a count and a repository.

## Other gaps found

- Fleet and Host keep a person's provider key in two separate tables; Ship keeps a third.
- Pages publishing signs in through `publish.flisk.si`, a second sign-in system.
- Health addresses differ: `/health` on 12 hosts, `/healthz` on three, neither on nine. On Platform and Business `/health` returns the web page with 200.
- No public status page, no shared "report a problem" link, no shared error page.
- Analytics is invite only, Traces is admin only and Helpdock is paused, so a learner cannot finish those steps.
- Adding the missing site or repository to a Platform project makes a new project with a new id.
- Four READMEs say "not deployed yet" for live products, and the Traces README says "planned".

## Consequences

Good: the owner sees which products fail, how often, and in which repository, without testing by hand. The same course teaches the platform.

Bad:

- With few learners, an agent is the first student. It finds what one path finds.
- Until the practice account exists, the agent can do only signed-out steps and steps on a developer's computer.
- Traces has one shared database at its limit, and every repeat of an error is a write. More senders need a count first.
- The fix list is read by a cloud task with a model. "No model" is true for finding, grouping and reverting only.

## Order of work

1. **Count.** Done on 2026-12-24, see *Traces*. No fix rule is worth writing yet. (No ADR.)
2. **Connect products first.** Most products send nothing, so there is nothing to group yet. A connectors ADR says how an app reports without a key; the owner reviews it before any code. Then the shared client in GEL, and Learn, Platform, Business and Ship. Then the other services that Platform shows.
3. **connectors ADR:** services read Platform's projects, and what happens to Business's own site list; the practice account. This can go on next to step 2.
4. **learn ADR and content:** the five parts, the request id, the step answers, and the short Business course.
5. **First student.** An agent takes the course from start to end and the owner reads what Traces shows.
6. **Error groups and Trace watch,** with a traces ADR and a gel ADR, when there are real errors to group.

## Decided by the owner (2026-12-24)

- The fixer is a GEL job, working name Trace watch, and no new product or bot.
- The order of work above: the count first (done), then connecting products before groups and Trace watch.

Still open, each in its own ADR: who owns the shared project and which practice account (connectors), and whether learners report on products that are not finished (learn).
