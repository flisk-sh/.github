# ADR-0023: A Mac app releases itself

- Status: Accepted by the owner
- Date: 2026-12-30
- Follows: [ADR-0001](0001-release-and-rollback.md) point 6, [ADR-0011](0011-a-template-releases-itself.md)

## Context

Four repositories release a Mac app, each in its own way. Run My Agents and FliskOS release on every merge that changes the app. Flisk Control waits for an approval. Flisk Code built a draft, and then a person had to press "Publish release" and copy two lines into the install script in a second pull request. That pull request could not pass its own check before the click, because the check downloads the release. Version 0.7.0 was built and never published.

The owner said: no clicks, the system releases by itself, and it is shared.

```
merge to main
   |
   v
mac-release-plan ---- app unchanged ----> no release
   | version
   v
the app's own job: test, build, start it once        (stays in the app's repository)
   | zip
   v
mac-release.yml: sign > draft > compare the zip > publish
   |
   v
website deploy: mac-installer writes version and checksum into install.sh
   |
   v
people install it, and installed apps offer the update
```

## Decision

1. **A merge that changes the app is a release.** [`actions/mac-release-plan`](../../actions/mac-release-plan/action.yml) compares the paths the app is built from with the last tag. The commits set the version by the rules of ADR-0011. The version file is a floor: raise it by hand for a bigger step.
2. **The version is the tag.** It is written into the version file on the runner only, so nothing is pushed to `main` and `GITHUB_TOKEN` is enough.
3. **[`mac-release.yml`](../../.github/workflows/mac-release.yml) publishes.** It signs the zip with a build attestation, makes a draft, checks that GitHub holds the same bytes, and only then makes it public. Notes come from `docs/releases/<version>.md`, or from the merged pull requests.
4. **The installer is filled in when the website is deployed.** [`actions/mac-installer`](../../actions/mac-installer/action.yml) writes the version and checksum. It first checks that our own workflow signed the zip on `main`. So a zip that somebody swapped in the release is refused, as it was when a person copied the checksum.
5. **Building and testing stay in the app's repository.** Each app is built and started differently.

## Considered options

- **A job that opens a pull request with the two lines.** One more merge per release, and `GITHUB_TOKEN` cannot start the checks of a pull request it opened.
- **Copy the checksum from the release without checking who built it.** Then whoever can change a release can also change the checksum.
- **Keep an approval before each release**, as Flisk Control does. The owner decided against it. Flisk Control keeps its own rule until its ADR changes.

## Consequences

- More and smaller releases. An installed app asks for an update once a day at most.
- The checks before a merge are the last ones before people get the app. A bad release is undone by the next one (ADR-0001). A tag is never moved.
- Run My Agents and FliskOS can move to this workflow. They work today, so that is a separate change.
