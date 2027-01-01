# ADR-0026: One way to ship downloadable apps

- Status: Proposed, waits for Kate
- Date: 2027-01-01
- Follows: [ADR-0023](0023-a-mac-app-releases-itself.md)

## Context

Kate asked for downloads for Videos, Browser, Code, Control, FliskOS and Chat, on as many devices as possible, with a "Get the app" table like [TubeHaus](https://github.com/biolend83/tubehaus) has.

What there is today (read from each repository on 2027-01-01):

| Product | What it is | What you can download |
|---|---|---|
| Videos | website | nothing |
| Chat | website with a web app manifest | nothing to download |
| Browser | Mac app (Swift, WebKit) | nothing, you build it yourself |
| Code | local server in a Mac window, runs on Linux from source | Mac zip |
| Control | Mac menu bar app (Swift, Accessibility) | Mac zip |
| FliskOS | local server in a Mac or Windows window | Mac and Windows install line |

## Decision

1. **Every product site has a "Get the app" table**: platform, download, notes. It lists only what can be downloaded today.
2. **A website becomes an installable web app first** (manifest, icons, install button). One build serves Android, iPhone, Windows, Mac and Linux, with nothing to sign.
3. **Packages come from one shared release workflow**, the way ADR-0023 releases Mac apps: a merge that changes the app publishes it, with no click.
4. **Websites that need a file** are wrapped, not rewritten: Trusted Web Activity for the Android APK, [Tauri](https://v2.tauri.app/distribute/) for desktop packages.
5. **Native apps keep their own code.** Browser and Control are not ported by packaging (ADR-0027).
6. **Nothing is paid for without a yes from Kate.** Until then Mac apps install by one line in Terminal, as today.

```
merge to main
   |
   +--> website deploy --------------> web app: Android, iPhone, Windows, Mac, Linux
   |
   +--> shared release workflow
           |-- Videos, Chat -------> .apk, .msi, .dmg, .deb, .AppImage
           |-- Code ---------------> Mac zip, Linux tar.gz, Windows later
           |-- Browser, Control ---> Mac zip
           |-- FliskOS ------------> Mac zip, Windows file, Linux package
                      |
                      v
           GitHub release  -->  "Get the app" table, Homebrew tap, Scoop bucket
```

## What signing costs

| Platform | Without paying | Paid |
|---|---|---|
| Mac | install line works; a downloaded zip shows a warning | Apple, 99 USD a year, removes the warning |
| iPhone, iPad, Apple TV | web app on iPhone and iPad; a sideloaded .ipa made with a free Apple ID stops after 7 days | the same 99 USD |
| Android | APK with extra steps as Google's [developer verification](https://android.gadgethacks.com/news/google-android-sideloading-changes-go-global-in-2027/) spreads from January 2027 | 25 USD once, with a government ID |
| Windows | SmartScreen warning. [SignPath Foundation](https://signpath.org) signs open source for free, if it accepts us | certificate, about 150 to 300 USD a year ([Microsoft](https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/code-signing-options)) |
| Linux | nothing to sign | |

## Considered options

- **Copy how TubeHaus plays YouTube.** No. It goes around YouTube through Invidious. Videos keeps YouTube's own player, and TubeHaus is AGPL, so we take the idea of the table, not code.
- **Rewrite everything in one cross-platform framework.** It would throw away four working Mac apps.
- **Store releases first** (Play, App Store, Microsoft Store). Each needs an account, review and upkeep. Later, when people use the downloads.

## Consequences

- The first downloads cost nothing.
- A wrapped website still needs the internet.
