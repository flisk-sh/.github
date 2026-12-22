# ADR-0002: A Worker repository deploys through the shared workflow

- Status: Accepted
- Date: 2026-12-20

## Context

fleet, jobs and host had no deploy workflow. A merge did not go live until somebody ran `wrangler deploy` on a laptop, and a
database change was a second command typed by hand, with no record of which changes had run. [ADR-0001](0001-release-and-rollback.md)
says how a deploy checks itself and rolls back. This one says how a repository gets deployed at all.

## Decision

1. **A Worker repository calls [`deploy-worker.yml`](../../.github/workflows/deploy-worker.yml)** from a short
   `.github/workflows/deploy.yml`: on push to `main`, `workflow_dispatch` and `repository_dispatch`
   `deploy-token-rotated`. It does not copy the steps. A repository that needs an `environment` or steps of its own uses
   `actions/safe-deploy` in its own job (ADR-0001).
2. **Nobody creates a token.** [flisk-sh/secrets](https://github.com/flisk-sh/secrets/blob/main/AGENTS.md) finds the
   workflow, makes `CLOUDFLARE_API_TOKEN` with what the Wrangler config needs, and starts the deploy. It does this by
   itself only when everyone who can push to the repository can also push to flisk-sh/gel.
   Where others have write access (fleet and host), the owner decided on 2026-12-20 that only maintainers merge: branch
   protection lets only maintainers and the `flisk-gel` App push `main`, a ruleset does the same for `claude/**` (the
   merge bot merges those by itself), the job runs in a `production` environment that only `main` can use
   (input `environment`), and the token target is added to the rotator by pull request.
3. **The deploy updates the database** ([`scripts/d1-apply.mjs`](../../scripts/d1-apply.mjs)). `schema.sql` holds
   `CREATE ... IF NOT EXISTS` statements and is applied only when the live database lacks a table, column or index.
   A new column in an existing table goes in `migrations/`, applied once each by `wrangler d1 migrations apply`.
   A new database needs no work by hand: name it in `wrangler.toml` without a `database_id`. The deploy finds it by its
   name, or creates it once, in the EU (added 2026-12-22).
4. **A deploy stops before it starts** when the tests fail, or when the live database still lacks something the code
   expects.
5. **Database changes are additive.** A rollback returns the code, never the data (ADR-0001), so the version before must
   work with the new database.

## Considered options

- **A deploy workflow copied into each repository.** Rejected: a fix would have to be made once per repository.
- **Cloudflare Workers Builds.** Not chosen: the repositories already share their CI from here, and the token rotator
  already supplies GitHub workflows.
- **Database commands typed by hand before a merge.** Rejected: easy to forget, and the site breaks when it happens.

## Consequences

Good: a merge is a release, and a new Worker repository needs one short file. Fixes to the steps reach every caller at once.

Bad: anyone who can merge to `main` can change the live site and its database. A mistake in the shared workflow or in
`safe-deploy` reaches every caller without a pull request in their repository.
