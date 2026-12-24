# ADR-0010: A template repository holds a working app, not a recipe that makes one

- Status: Accepted
- Date: 2026-12-24
- Changes: the "scaffolder runs at build time" part of flisk-cli's [byo-template-repos design](https://github.com/flisk-sh/flisk-cli/blob/main/openspec/changes/byo-template-repos/design.md)

## Context

The owner opened Flisk as a React developer, looked for a project to start from and found none. We had five `flisk-template-*` repositories for a framework (Next.js, React + Hono, Vue, Angular, AdonisJS), but **none of them contained an app**: a Dockerfile ran `npm create ...` while the image was built.

- A person who copied one got a Dockerfile and nothing to edit.
- [Ship](https://github.com/flisk-sh/ship/blob/main/docs/adr/0016-the-app-is-found-by-its-package-json.md) looks for a `package.json`, so it found nothing to deploy.
- Three of the scaffolds, made on 2026-12-24, came with packages that have known vulnerabilities, and nobody saw it, because no lockfile was committed.

## Decision

1. **A template repository contains the app itself:** source, `package.json`, lockfile, and a test that starts the built app and uses it.
2. **It does one small thing completely.** Today that is a to-do list with a page and an API. No sign-in, no database, nothing to configure before the first start.
3. **It deploys as it is.** `npm run build` and `npm start` with `PORT` set, or only `build` for a static site. The README has the Ship button.
4. **It stays a Flisk bring-your-own template:** the `Dockerfile` and `service.json` keep their contract, and CI still runs it through `flisk up`.
5. **Dependabot keeps it current,** in place of the scaffolder's version.

## Considered options

- **Keep the scaffolder and commit its output next to it.** Two sources for the same app, and they drift.
- **A new repository for React.** Two of the five are React already. A sixth would leave the empty ones in place.

## Consequences

- The app no longer follows a new scaffold by itself. A new major version of a framework is work for us.
- flisk-cli pins these templates to a tag in `examples/byo/templates.json`. [ADR-0011](0011-a-template-releases-itself.md) says how that tag moves.
- The larger examples (SaaS, restaurant, shop and others) are several services started by `flisk up`. This ADR does not change them.
