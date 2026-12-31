# Design principles

How a Flisk page looks and behaves. Read this before you change an interface. A product with its own design document follows that one: the CLI has [cli/DESIGN.md](https://github.com/flisk-sh/flisk-cli/blob/main/cli/DESIGN.md) and flisk.sh has [website/DESIGN.md](https://github.com/flisk-sh/website/blob/main/DESIGN.md).

## Principles

1. **One task per screen.** The thing the person came for is the largest thing on it, and it is visible without scrolling on a phone.
2. **Calm by default.** Colour and motion point at one thing at a time. If everything stands out, nothing does.
3. **One family.** A visitor who goes from Maps to Chat should not feel they left Flisk.
4. **Real pictures.** We show the product, not an illustration of it. When the product changes, the picture is taken again.
5. **It works for everyone.** Keyboard, screen reader, small phone, slow line, dark and light. `:focus-visible` is always visible. Motion respects `prefers-reduced-motion`.

## Shared parts: use them, do not copy them

| Part | Source | Decision |
|---|---|---|
| Header | `https://flisk.si/assets/bar.js` | [gel ADR 0030](https://github.com/flisk-sh/gel/blob/main/docs/adr/0030-every-flisk-page-carries-the-shared-header.md) |
| Footer | `https://flisk.si/assets/footer.js` | [flisk.si README](https://github.com/flisk-sh/flisk.si#the-flisk-bar) |
| Typeface: Flisk Sans | `https://flisk.si/assets/fonts/flisk-sans.css` | [flisk-themes ADR 0001](https://github.com/flisk-sh/flisk-themes/blob/main/docs/adr/0001-flisk-sans-is-the-one-typeface.md) |
| Icons | [flisk-emoji](https://github.com/flisk-sh/flisk-emoji) | delivered by the `Batch org changes` job |
| Privacy, terms, about, contact | the shared pages | [gel ADR 0023](https://github.com/flisk-sh/gel/blob/main/docs/adr/0023-every-flisk-site-uses-the-shared-privacy-terms-about-and-contact-pages.md) |
| Side menu, with its Usage row | `https://flisk.si/assets/side.js`, or `kit/` of portal-template | [ADR 0025](adr/0025-usage-is-in-every-menu.md) |

Other fonts and scripts come from our own hosts, not from a third party ([gel ADR 0022](https://github.com/flisk-sh/gel/blob/main/docs/adr/0022-fonts-and-scripts-are-served-from-our-own-hosts.md)).

## Before you say a change is done

Open the real page. Look at it at phone width (390px) and desktop width (1280px), in each theme the product has. Tab through it once. Put a before and after picture in the pull request.
