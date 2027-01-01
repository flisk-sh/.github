# ADR-0026: One way to ship downloadable apps

- Status: Accepted by Kate on 2027-01-01: only free, we never pay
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

1. **Every README has download buttons at the top, and every product site a "Get the app" table.** A button downloads the file in one press. It lists only what can be downloaded today.
2. **A website becomes an installable web app first** (manifest, icons, install button). One build serves Android, iPhone, Windows, Mac and Linux, with nothing to sign.
3. **Packages come from one shared release workflow**, the way ADR-0023 releases Mac apps: a merge that changes the app publishes it, with no click.
4. **Websites that need a file** are wrapped, not rewritten: [Tauri](https://v2.tauri.app/distribute/) for desktop packages and the Android APK (`web-app/` here).
5. **Native apps keep their own code.** Browser and Control are not ported by packaging (ADR-0027).
6. **We never pay.** No Apple, Google or certificate fee. Every platform gets a free way in.

```
merge to main
   |
   +--> website deploy --------------> web app: Android, iPhone, Windows, Mac, Linux
   |
   +--> shared release workflow (GitHub's free runners)
           |-- Videos, Chat -------> .apk, .msi, .dmg, .deb, .AppImage, .ipa later
           |-- Code ---------------> Mac zip, Linux tar.gz, Windows later
           |-- Browser, Control ---> Mac zip
           |-- FliskOS ------------> Mac zip, Windows file, Linux package
                      |
                      v
           GitHub release  -->  "Get the app" table, Homebrew, Scoop, winget, AUR, Flathub, Obtainium
```

## The free way in, per platform

[TubeHaus](https://github.com/biolend83/tubehaus) pays nobody and ships on all of these. Read from its README and [release workflow](https://github.com/biolend83/tubehaus/blob/android-app/.github/workflows/build.yml) on 2027-01-01.

| Platform | How | What the person meets |
|---|---|---|
| Mac | .dmg or zip with no Apple signature; install line or Homebrew cask that clears the quarantine flag | a warning only for a file downloaded in the browser |
| Windows | unsigned .msi and portable zip; Scoop and winget; [SignPath Foundation](https://signpath.io) signs open source for free if it accepts us | SmartScreen warning on the .msi |
| Linux | .deb, .rpm, .AppImage, .flatpak, AUR | nothing |
| Android, Android TV | .apk signed with our own key, updates through Obtainium | "unknown app" prompt; extra steps as Google's [developer verification](https://android.gadgethacks.com/news/google-android-sideloading-changes-go-global-in-2027/) spreads from January 2027 |
| iPhone, iPad | web app; or an .ipa the person signs with their own free Apple ID | the .ipa stops after 7 days unless signed again |
| Apple TV | the same kind of .ipa, from a native app | the same 7 days |

## Considered options

- **Copy how TubeHaus plays YouTube.** No. Its apps ask YouTube's private API and drop the ads. Videos keeps YouTube's own player. TubeHaus is free software under a copyleft licence and our repositories are MIT, so we take the way of shipping, not code.
- **Rewrite everything in one cross-platform framework.** It would throw away four working Mac apps.
- **Paid signing and paid stores** (Apple 99 USD a year, Google Play 25 USD, a Windows certificate). Kate said no.

## Consequences

- The downloads cost nothing, and some of them show a warning.
- A wrapped website still needs the internet.
