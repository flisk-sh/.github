# ADR-0005: A deploy token is replaced when the rights it needs change

- Status: Accepted (2026-12-23)
- Date: 2026-12-23
- About: the rotator in [flisk-sh/secrets](https://github.com/flisk-sh/secrets). It completes rule 2 of [ADR-0002](0002-worker-deploys.md) ("nobody creates a token").

## In short

A repository that starts to need one more right (its first database, store or queue) must get a new deploy token by itself. Today it keeps the old one until the token is old, and every deploy fails.

### Before

![Before: login merges a new database; the key job keeps the two-day-old token; every deploy fails with an authentication error](0005-before.svg)

### After

![After: the key job compares the token's rights with what the repository needs, makes a new token when they differ, and starts the deploy](0005-after.svg)

## Context

On 2026-12-22 login got its first database (flisk-sh/login#80). The rotator found the new need at once: its log lists `D1 Write` for login. It still reported `login: ok, 2 days old, next in 58 days`, and the deploys at 21:55 and 23:13 UTC stopped with `Authentication error [code: 10000]`. The old version of login stayed live.

`decide()` in `rotator/rotate.mjs` makes a new token when there is none, when the GitHub secret is missing or older than the token, when the token is old, or with `--force`. It does not look at what the token may do.

A target written in `targets.json` is covered: the merge that changes it runs it with `--force`. A target found by discovery is not. Its rights come from its Wrangler config, and a change there changes no file in flisk-sh/secrets. Most repositories are found this way.

## Decision

`decide()` also makes a new token when the current one does not have exactly the rights and resources that `policies(target)` asks for now. The log says `the rights changed`. Everything after that is as today: store it, start the deploy, delete the old token after the grace period.

- **Compare** the pairs of permission id and resource, without order. Nothing else in a policy.
- **No new request:** the rotator already lists the tokens with their policies. (To confirm in the test.)
- **Fewer rights count too.** A repository that drops its database loses the right.
- **Guard against a loop:** if Cloudflare writes a new token's rights in another form than it was asked for, every run would replace it again. So a new token is compared before it is stored, and refused when it does not compare as equal. The old one stays and the run is red.
- **Two steps:** first the run only logs which tokens differ. Replacing is turned on after the log of a real run shows only the repositories that should differ.
- **Time:** the new token comes with the next run, within about three hours. Until then the deploy is red and the old version stays live.

## Options

| Option | Good | Bad |
| --- | --- | --- |
| **A. The rotator compares the rights (chosen)** | Works for every repository, with nothing to remember | A wrong comparison would replace many tokens at once |
| **B. Add such a repository to `targets.json` by hand** | Works today, no code | Somebody must notice the failed deploy first. It is the hand step ADR-0002 removes |
| **C. Run the rotator by hand with `--force`** | Fastest once | The same next time |
| **D. A failed deploy asks for a new token** | Quick | A deploy could then ask for keys. A deploy must not have that power |

## Consequences

- A first database, KV store, bucket or queue needs no work by hand.
- A right added to a token by hand in Cloudflare is removed at the next run.
- A repository that needs more than its Wrangler config shows still has to be written in `targets.json`.
- The first run after the change may replace tokens whose rights are already different. The log of the first step shows which.

## Until it is on

login stays blocked until the second step. Its old version stays live.
