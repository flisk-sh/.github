# ADR-0027: Which platforms each product gets

- Status: Accepted by Kate on 2027-01-01, first round is steps 1 to 8
- Date: 2027-01-01
- Follows: [ADR-0026](0026-one-way-to-ship-downloadable-apps.md)

## Context

Not every product can run everywhere. Control presses buttons in other apps through macOS Accessibility, and iPhone and iPad do not let an app do that. Browser has no [Windows app shell](https://github.com/flisk-sh/browser/blob/initial/docs/windows-parity.md) yet.

## Decision

"Now" is packaging work on what exists. "Later" needs new code. "No" is not planned.

| Product | Mac | Windows | Linux | Android | iPhone, iPad | Android TV | Apple TV |
|---|---|---|---|---|---|---|---|
| Videos | now | now | now | now | web app, .ipa later | later | later |
| Chat | now | now | now | now | web app, .ipa later | no | no |
| Browser | now | later | later | later | later | no | no |
| Code | has it | later | now | web, later | web, later | no | no |
| Control | has it | later | later | later | no | no | no |
| FliskOS | has it | now | now | no | no | no | no |

## Order, by ICE

ICE is impact x confidence x ease, each 1 to 10. First estimates, for Kate to change.

| Order | Step | I | C | E | ICE |
|---|---|---|---|---|---|
| 1 | Install button (web app) for Videos and Chat | 8 | 9 | 9 | 648 |
| 2 | Ready-made Mac download for Browser | 8 | 9 | 8 | 576 |
| 3 | "Get the app" table on all six sites | 7 | 9 | 9 | 567 |
| 4 | Code for Linux as a download | 6 | 8 | 8 | 384 |
| 5 | Homebrew, Scoop, winget, AUR, Flathub, Obtainium | 5 | 9 | 8 | 360 |
| 6 | Android APK for Videos and Chat | 7 | 7 | 7 | 343 |
| 7 | FliskOS Linux package and Windows file | 5 | 8 | 7 | 280 |
| 8 | Desktop packages for Videos and Chat | 5 | 7 | 6 | 210 |
| 9 | Code on Windows (WSL2 first, then native) | 8 | 5 | 3 | 120 |
| 10 | Android TV app for Videos | 4 | 7 | 4 | 112 |
| 11 | iPhone and iPad .ipa for Videos and Chat | 3 | 6 | 5 | 90 |
| 12 | Control on Windows | 6 | 4 | 2 | 48 |
| 13 | Browser on Windows and Linux | 7 | 4 | 1 | 28 |
| 14 | Apple TV app for Videos | 2 | 5 | 2 | 20 |

Steps 1 to 8 are the first round. Step 10 comes after step 6. Steps 9 and 11 to 14 each get their own ADR before work starts.

## Considered options

- **Every platform for every product at once.** Control on Windows and Browser on Windows or Linux are new apps. They would hold back the downloads that are nearly ready.

## Consequences

- The tables on the sites are uneven at first.
