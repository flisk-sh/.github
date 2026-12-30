# Flisk profile

The public organization profile lives in [profile/README.md](profile/README.md).

This repository also holds the default community health files for every repository in [flisk-sh](https://github.com/flisk-sh) that does not have its own: [Code of Conduct](CODE_OF_CONDUCT.md), [Contributing](CONTRIBUTING.md), [Security policy](SECURITY.md), [Support](SUPPORT.md), and the issue and pull request templates in [.github/](.github/).

Contact: [hello@flisk.sh](mailto:hello@flisk.sh)

## Stalled merge queue

[`stalled-merge-queue.yml`](.github/workflows/stalled-merge-queue.yml) wakes a merge queue that GitHub stalled with entries but no batch building them (flisk-sh/flisk#5105). Add the [Flisk stalled merge queue starter](workflow-templates/flisk-stalled-merge-queue.yml) to a repo that uses a merge queue. The job needs `contents: read`, `actions: read`, `pull-requests: write` and `issues: write`; pin the workflow to a commit and pass the same commit as `scripts_ref`, because the script is read from that ref; pass a `token` secret only if `GITHUB_TOKEN` cannot dequeue or enqueue. The logic and its tests are in [`scripts/`](scripts/).

## Deploying a Worker

[`deploy-worker.yml`](.github/workflows/deploy-worker.yml) deploys a Cloudflare Worker after every merge: it installs, runs the repository's tests, brings the D1 database up to date ([`scripts/d1-apply.mjs`](scripts/d1-apply.mjs)), deploys and checks that the live address answers, and rolls back when the deploy broke it. A repo needs only the short caller shown at the top of that file (`directory`, `build` and `database` cover a Worker in a subfolder, a build step and a database that a person updates); [flisk-sh/secrets](https://github.com/flisk-sh/secrets/blob/main/AGENTS.md) then finds it and supplies the deploy token by itself. Why it is built this way: [ADR-0001](docs/adr/0001-release-and-rollback.md), [ADR-0002](docs/adr/0002-worker-deploys.md).

## Releasing single-action repositories

[`action-release.yml`](.github/workflows/action-release.yml) releases a repository that holds one GitHub Action (codeql-goose, codeql-lobster, codeql-rattle) when its `*_analyze.py` or `action.yml` changed since the last `vX.Y.Z` tag. It stamps the next version (from the conventional commits since that tag) into a commit that only the new tag points at, runs the tests, and creates the tag and release with the repository's own `GITHUB_TOKEN`. A listed action's Marketplace page follows the latest release by itself. Raise `TOOL_VERSION` by hand to choose a bigger version. Call it at `@main`, so fixes reach every caller with nothing to re-pin; the script is read from the same commit as the workflow.

[`template-release.yml`](.github/workflows/template-release.yml) releases a starter template (`flisk-template-*`) after a merge that changed what a person gets from it. The template calls it at `@main` from its `verify` workflow, after the jobs that test the app and start it with `flisk up`. Why: [ADR-0011](docs/adr/0011-a-template-releases-itself.md).

[`mac-release.yml`](.github/workflows/mac-release.yml) publishes a Mac app after a merge that changed it, with no click by a person. [`actions/mac-release-plan`](actions/mac-release-plan/action.yml) picks the version before the build, and [`actions/mac-installer`](actions/mac-installer/action.yml) puts the new version and checksum into the install script when the website is deployed. Flisk Code uses all three. Why: [ADR-0023](docs/adr/0023-a-mac-app-releases-itself.md).

[`actions/safe-deploy`](actions/safe-deploy/action.yml) deploys a Cloudflare Worker, checks the live site and rolls back by itself when the deploy broke it. Add the [Flisk deploy starter](workflow-templates/flisk-deploy.yml). How releases and rollbacks work, and why: [ADR-0001](docs/adr/0001-release-and-rollback.md).
