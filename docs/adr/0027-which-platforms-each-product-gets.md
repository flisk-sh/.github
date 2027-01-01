# ADR-0027: Which platforms each product gets

- Status: Accepted by Kate on 2027-01-01; rewritten the same day: every product on every device, one press from the README
- Date: 2027-01-01
- Follows: [ADR-0026](0026-one-way-to-ship-downloadable-apps.md)

## Context

Kate asked for all six products on every device [TubeHaus](https://github.com/biolend83/tubehaus#get-the-app) covers, with buttons at the top of each README that download the file in one press. Only free: we never pay. An earlier version of this record stopped after a first round. Kate asked for the whole thing.

## Decision

1. A README button points at a file, never at a web page.
2. Nothing is left for an unnamed later. Every cell below ends downloadable, or this record says why it cannot.
3. A row is done when its file is built by itself on every release, the build started it once, the README button downloads it, and the change is merged.

"Ready" exists today. "Next" is packaging or build work. "New app" must be written again for that system.

| Product | Mac | Windows | Linux | Android | Android TV | iPhone, iPad | Apple TV |
|---|---|---|---|---|---|---|---|
| Videos | next | next | next | next | next | next (.ipa) | new app |
| Chat | next | next | next | next | next | next (.ipa) | new app |
| Code | ready | next | next | remote only | does not fit a TV | remote only | does not fit a TV |
| Control | ready | new app | new app | new app | does not fit a TV | Apple forbids it | does not fit a TV |
| FliskOS | ready | ready | next | remote only | does not fit a TV | remote only | does not fit a TV |
| Browser | next | new app | new app | new app | new app | new app | new app |

Besides the files: .deb, .rpm, AppImage, Flatpak, Snap, tar.gz, a portable Windows zip, Homebrew, Scoop, winget, Chocolatey, AUR, Obtainium updates and an Android TV downloader code.

## Order, by ICE

ICE is impact x confidence x ease, each 1 to 10. The score sets the order, not what gets dropped.

| Order | Work | I | C | E | ICE |
|---|---|---|---|---|---|
| 1 | One-press buttons for files that exist (Code, Control, FliskOS) | 9 | 10 | 10 | 900 |
| 2 | Videos and Chat for Mac, Windows, Linux | 9 | 8 | 8 | 576 |
| 3 | Browser Mac download | 9 | 8 | 8 | 576 |
| 4 | Code for Linux | 8 | 8 | 6 | 384 |
| 5 | Homebrew, Scoop, AUR, Obtainium | 5 | 9 | 8 | 360 |
| 6 | Videos and Chat Android APK | 7 | 7 | 7 | 343 |
| 7 | FliskOS for Linux | 5 | 8 | 7 | 280 |
| 8 | winget, Chocolatey, Flathub, Snap | 5 | 6 | 5 | 150 |
| 9 | Code for Windows | 5 | 6 | 4 | 120 |
| 10 | Videos and Chat on Android TV | 4 | 7 | 4 | 112 |
| 11 | Videos and Chat .ipa for iPhone and iPad | 5 | 6 | 3 | 90 |
| 12 | Control for Windows | 6 | 4 | 2 | 48 |
| 13 | Browser for Windows and Linux | 7 | 4 | 1 | 28 |
| 14 | Phone remote for Code and FliskOS | 4 | 5 | 1 | 20 |
| 15 | Videos on Apple TV | 4 | 5 | 1 | 20 |
| 16 | Control for Linux | 3 | 4 | 1 | 12 |
| 17 | Browser for Android, Android TV, iPhone, iPad | 5 | 2 | 1 | 10 |
| 18 | Control for Android | 3 | 3 | 1 | 9 |
| 19 | Chat and Browser on Apple TV | 1 | 2 | 1 | 2 |

## Considered options

- **A first round, the rest later.** Kate said no.
- **Buttons that open a page with instructions.** Kate said no.

## Consequences

- New apps (Control and Browser beyond the Mac) are weeks of work each, and each gets its own record for how it is built.
- iPhone, iPad and Apple TV files are signed by the person with their own free Apple ID, again every 7 days.
- Flathub, Snap, winget and Chocolatey are other companies' stores and may ask the owner to sign up.
