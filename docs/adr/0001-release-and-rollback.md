# ADR-0001: Releases are gated, deploys check themselves and roll back

- Status: Accepted
- Date: 2026-12-20

## Context

flisk-sh repositories deploy Cloudflare Workers on every merge to main. No person watches those deploys. A bad one stayed
live until somebody noticed it and ran `wrangler rollback` by hand, with a deploy token that people and agents are not
given ([flisk-sh/secrets](https://github.com/flisk-sh/secrets/blob/main/AGENTS.md)). Each repository wrote its own deploy
steps: some check the site afterwards, many do not, and none of the ones read for this decision rolled back.

This repository already shares two halves of a release: [`release-gate.yml`](../../.github/workflows/release-gate.yml)
(release only a green commit) and [`deploy-health.yml`](../../.github/workflows/deploy-health.yml) (the deployed URL answers).
A check in a job of its own can report a bad deploy, but cannot undo it.

## Decision

1. **A Worker deploys through [`actions/safe-deploy`](../../actions/safe-deploy/action.yml).** It checks the live site,
   notes the live version, deploys, checks again, and rolls back when the site passed before and fails after. The run stays
   red, so GitHub notifies the owner of the repository. Nobody is asked to do anything for the site to recover.
2. **It is a composite action, not a reusable workflow.** Its steps run inside the repository's own deploy job, so the job
   keeps its `environment`, concurrency group and name, and the workflow still reads `secrets.CLOUDFLARE_API_TOKEN`.
   flisk-sh/secrets finds repositories by exactly that, and starts their deploy by `repository_dispatch`
   ([ADR-0028 there](https://github.com/flisk-sh/secrets/blob/main/docs/adr/0028-a-new-token-starts-its-deploy.md)).
3. **The repository says what "works" means**, one line per check: path, status, and for a 200 a text the page must contain
   or for a redirect where it goes. The page's own scripts and stylesheets are checked too: they must load, and a script must parse (a script that does not
   leaves an empty page that answers 200, which happened to games.flisk.si on 2026-12-23). Errors that show only while a
   page runs are found by GEL's site watch ([ADR 0026 there](https://github.com/flisk-sh/gel/blob/main/docs/adr/0026-gel-opens-every-live-site-in-a-browser.md)). Use text that only a broken
   page would lack (a sign-in link, a form), not marketing copy that a redesign changes.
4. **No rollback on doubt.** Not when the site already failed before the deploy, not when Cloudflare challenges or rate
   limits the runner, and not when the live version cannot be read. Each of these ends with a warning or an error that says
   which one happened.
5. **Rollback is rehearsed with `drill: true`**: deploy, then roll back as if the checks had failed. Run it from a
   `workflow_dispatch` input on the default branch, so both versions are the same code.
6. **Tagged releases** (actions, packages, binaries) start with `release-gate.yml`. A published tag or version is never
   moved or deleted: undo it by releasing the next version with the change reverted.

## Using it

A Worker with nothing special calls [`deploy-worker.yml`](../../.github/workflows/deploy-worker.yml), which tests, brings
D1 up to date and then runs this action. A repository whose deploy job needs an `environment` or steps of its own uses the
action inside that job:

```yaml
      - uses: flisk-sh/.github/actions/safe-deploy@main
        with:
          url: https://example.flisk.si
          checks: |
            / 200 <form
            /health 200
          deploy: npx --yes wrangler@4 deploy
          drill: ${{ inputs.drill || false }}
        env:
          CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          CLOUDFLARE_ACCOUNT_ID: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
```

`workflow-templates/flisk-deploy.yml` is the whole workflow. Callers use `@main`, as with the other shared workflows.

## Considered options

- **Only a reusable workflow** (`workflow_call`). Rejected as the sole way: a caller cannot set `environment` on it and each
  repository's own steps would need inputs. `deploy-worker.yml` stays for the simple case and uses the action.
- **A rollback job after `deploy-health.yml`.** Rejected: the version to return to must be read before the deploy, and the
  second job would need the token too.
- **Gradual deployments** (send a small share of traffic first). Rejected for now: these sites have too little traffic for a
  small share to show anything in minutes.
- **Copying the steps into each repository.** Rejected: a fix would have to be made once per repository.

## Consequences

Good: a deploy that breaks a checked page undoes itself in about two minutes. A fix to the logic reaches every user at once.
The logic has unit tests that need no Cloudflare account.

Bad: a rollback returns the Worker's code and configuration only, never D1, KV or R2 data, so schema changes must work with
the previous version too. It cannot cross a Durable Object migration. A page nobody listed can break unnoticed. A change to
this action reaches every user without a pull request in their repository.
