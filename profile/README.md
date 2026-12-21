<div align="center">

# Start with something of yours

**[Score your README →](https://readme.flisk.si/?utm_source=github&amp;utm_medium=org-profile&amp;utm_campaign=hero-readme)**

Paste `github.com/you/your-repo`. In a few seconds you get your README's score out of 100 and a fix for every miss. No install, no sign-up.

<a href="https://readme.flisk.si/?utm_source=github&amp;utm_medium=org-profile&amp;utm_campaign=hero-readme"><img src="https://raw.githubusercontent.com/flisk-sh/.github/main/profile/products/readme.jpg" alt="README Score for flisk-sh/flisk-cli: 90 out of 100, grade A, and the README itself with a numbered mark at each line to fix" width="560"></a>

---

### Or run a whole stack on your laptop. One command.

```sh
npx @flisk-sh/flisk demo
```

Needs Node 22.12 or newer. Without Docker it starts three local processes on your machine. With Docker running and Tilt installed you get the full restaurant demo with Postgres instead.

<img src="https://raw.githubusercontent.com/flisk-sh/.github/main/profile/demo-native.png" alt="The demo page on localhost:3000: the web, api and kitchen services with their pids, the folder ~/.flisk/flisk-demo-native, and three orders that are new, cooking and ready" width="100%">

<sub>A real run without Docker. The page is <code>localhost:3000</code> on the machine that ran the command.</sub>

[Docs](https://flisk.sh/docs/quickstart/) · [Starters](#make-it-yours) · [All products](#what-you-can-do-with-flisk) · [Discord](https://discord.gg/qMu5Xn8Kaq) · [Help build it](#-want-to-help-pick-what-you-know)

</div>

## What is now on your machine

- **A folder:** `~/.flisk/flisk-demo-native`. It holds `web/`, `api/` and `kitchen/`, and each one has a `service.json` that says how it starts.
- **Three services:** the website at `http://localhost:3000`, its API at `http://localhost:4000/api/menu`, and a kitchen worker with no port.
- **An order you can place.** Click a dish, and the order goes from the page to the API, and the worker cooks it.
- **A menu you can change.** Edit `data/menu.json` and the page updates in 2 seconds. Running `flisk demo` again keeps your edits.

```sh
cd ~/.flisk/flisk-demo-native
flisk status        # what runs, on which port
flisk down          # stop it
flisk demo --reset  # remove the demo folders
```

## What you can do with Flisk

Each card is a real run: what was typed, and what came back. All free, no sign-up.

<table>
<tr>
<td width="33%" valign="top">
<a href="#or-run-a-whole-stack-on-your-laptop-one-command"><img src="https://raw.githubusercontent.com/flisk-sh/.github/main/profile/products/cli.jpg" alt="Three services running: web, api and a kitchen worker, with orders new, cooking and ready" width="100%"></a>
<br><b>Flisk CLI</b>. Your whole stack on your laptop: services, ports and health checks, from one command.<br>
<a href="#or-run-a-whole-stack-on-your-laptop-one-command">Run it →</a>
</td>
<td width="33%" valign="top">
<a href="https://chat.flisk.si/?utm_source=github&amp;utm_medium=org-profile&amp;utm_campaign=card-chat"><img src="https://raw.githubusercontent.com/flisk-sh/.github/main/profile/products/chat.jpg" alt="A one-page coffee shop site called Bean There, built by Flisk Chat from one sentence" width="100%"></a>
<br><b>Flisk Chat</b>. Describe a website or app in one sentence and get a live link back.<br>
<a href="https://chat.flisk.si/?utm_source=github&amp;utm_medium=org-profile&amp;utm_campaign=card-chat">Describe yours →</a>
</td>
<td width="33%" valign="top">
<a href="https://code.flisk.si/?utm_source=github&amp;utm_medium=org-profile&amp;utm_campaign=card-code"><img src="https://raw.githubusercontent.com/flisk-sh/.github/main/profile/products/code.jpg" alt="Flisk Code waiting for approval before it edits index.html (sample project)" width="100%"></a>
<br><b>Flisk Code</b>. A coding agent on your machine that shows each change and waits for your yes.<br>
<a href="https://code.flisk.si/?utm_source=github&amp;utm_medium=org-profile&amp;utm_campaign=card-code">Get it →</a>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://pages.flisk.si/?utm_source=github&amp;utm_medium=org-profile&amp;utm_campaign=card-pages"><img src="https://raw.githubusercontent.com/flisk-sh/.github/main/profile/products/pages.jpg" alt="A dev tools radar published at pages.flisk.si/@odykyi/devex-radar" width="100%"></a>
<br><b>Pages</b>. Your agent builds a page. One command turns it into a link you can share.<br>
<a href="https://pages.flisk.si/?utm_source=github&amp;utm_medium=org-profile&amp;utm_campaign=card-pages">Publish yours →</a>
</td>
<td width="33%" valign="top">
<a href="https://citable.flisk.si/?utm_source=github&amp;utm_medium=org-profile&amp;utm_campaign=card-citable"><img src="https://raw.githubusercontent.com/flisk-sh/.github/main/profile/products/citable.jpg" alt="Citable checking flisk.sh: 100 out of 100, and the page as an AI crawler receives it" width="100%"></a>
<br><b>Citable</b>. Can ChatGPT, Claude and Perplexity cite your site? One check per crawler, with the fix.<br>
<a href="https://citable.flisk.si/?utm_source=github&amp;utm_medium=org-profile&amp;utm_campaign=card-citable">Check your site →</a>
</td>
<td width="33%" valign="top">
<a href="https://readme.flisk.si/?utm_source=github&amp;utm_medium=org-profile&amp;utm_campaign=card-readme"><img src="https://raw.githubusercontent.com/flisk-sh/.github/main/profile/products/readme.jpg" alt="README Score for flisk-sh/flisk-cli: 90 out of 100, with a numbered mark at each line to fix" width="100%"></a>
<br><b>README Score</b>. Your README out of 100, with a fix for every miss. Same README, same score.<br>
<a href="https://readme.flisk.si/?utm_source=github&amp;utm_medium=org-profile&amp;utm_campaign=card-readme">Score your README →</a>
</td>
</tr>
</table>

## Make it yours

Start a project of your own from a starter that also runs without Docker:

```sh
npm install -g @flisk-sh/flisk
flisk project swarm --path my-team
cd my-team && flisk up
```

| Starter | What you get |
| --- | --- |
| `swarm` | AI team: one assistant splits a goal into tasks and three helpers finish them |
| `security` | Security checker: one assistant scans, one sorts what it found, one writes the report |
| `super-agent` | AI researcher: plans a task, looks things up, writes and checks the result (uses Claude when you add an Anthropic key) |
| `langgraph` | Step-by-step AI writer: plans, researches, writes and checks, and picks up where it stopped |
| `tool-loop` | Simple AI helper: an assistant that uses tools, with a practice model so it works offline |

`flisk project --list` shows all 17 starters. The other 12 need Docker.

<details>
<summary><strong>If it does not start</strong></summary>

<br>

- **Node is older than 22.12.** Install a newer Node, then run the command again.
- **Every port from 3000 to 4100 is taken.** Stop a program that listens on one of them.
- **`~/.flisk/flisk-demo-native` exists and is not a demo folder.** Remove it, or run `flisk demo --dir <path>`.
- **Something else.** Run `flisk doctor`, or ask on [Discord](https://discord.gg/qMu5Xn8Kaq).

</details>

## Other ways in

- **Coding agents:** `flisk mcp` gives your agent the Flisk tools, and [flisk-skills](https://github.com/flisk-sh/flisk-skills) teaches it to write `service.json` and run `flisk up`.
- **Your own services:** describe each one in `service.json`, and `flisk up` starts them with health-checked startup order. With Docker it adds a proxy, Postgres and hot reload, and the generated Docker and Tilt files are plain and readable. See the [quickstart](https://flisk.sh/docs/quickstart/).

<details>
<summary><strong>More: comparison, benchmark, how it works, examples, repositories</strong></summary>

<br>

### Flisk vs. the usual setup

| What you get | **Flisk** | Compose | Local Kubernetes | Tilt |
|---|:---:|:---:|:---:|:---:|
| Scaffold a new service in one command | ✅ | ❌ | ❌ | ❌ |
| Hot reload on file change | ✅ | ⚠️ | ⚠️ | ✅ |
| Health-checked startup order | ✅ | ⚠️ | ✅ | ⚠️ |
| Proxy, Postgres, monitoring included | ✅ | ❌ | ❌ | ❌ |
| Runs without a cluster | ✅ | ✅ | ❌ | ⚠️ |
| Start one slice of a big system | ✅ `flisk up <stack>` | ⚠️ | ⚠️ | ⚠️ |

#### It scales

> **100 services. All healthy in 112 seconds. 1.6 GiB of memory. Zero OOM kills.** On a 16 GB machine.
> [See the benchmark](https://github.com/flisk-sh/flisk-cli/blob/main/docs/benchmarks/scale-bench.md) (generated `/health` fixture, not a product example).

### How it works

```text
Project                 one repo, one local landscape
  Stack                 a business slice: shop, identity, kitchen…  →  flisk up <stack>
    Resource            one API, frontend, worker, or database
      service.json      what it is and what it depends on
      .autogenerated/   generated local wiring
```

Docker runs the containers. Tilt runs the dev loop. Flisk writes the config. Generated files are plain and readable, with no hidden platform.

### Examples with Docker

| I want to see… | Start with |
| --- | --- |
| The smallest working setup (2 stacks, 4 services) | [flisk-example](https://github.com/flisk-sh/flisk-example) |
| A SaaS dashboard with a checkout button | [flisk-saas-starter](https://github.com/flisk-sh/flisk-saas-starter) |
| A storefront and catalog API (Vue 3 + Hono) | [flisk-ecommerce-example](https://github.com/flisk-sh/flisk-ecommerce-example) |
| Auth, queues, and email locally (OIDC, NATS JetStream, Mailpit) | [flisk-auth-queue-email-example](https://github.com/flisk-sh/flisk-auth-queue-email-example) |
| A multi-stack business system (reservations, kitchen, menu, floor) | [flisk-restaurant-example](https://github.com/flisk-sh/flisk-restaurant-example) |
| Identity admin, portal, and compliance stacks | [flisk-user-management](https://github.com/flisk-sh/flisk-user-management) |
| Flisk inside Docker Compose, no host install | [flisk-docker-compose-example](https://github.com/flisk-sh/flisk-docker-compose-example) |
| Guided lessons | [flisk-labs](https://github.com/flisk-sh/flisk-labs) |
| 100 services at once | [flisk-erp-system](https://github.com/flisk-sh/flisk-erp-system) |

### Repositories

| | |
| --- | --- |
| ⭐ [**flisk**](https://github.com/flisk-sh/flisk-cli) | The CLI |
| [website](https://github.com/flisk-sh/website) | Docs |
| [releases](https://github.com/flisk-sh/releases) | Prebuilt binaries for Linux and macOS, with checksums |
| [flisk-skills](https://github.com/flisk-sh/flisk-skills) | Agent skills so AI agents can write `service.json` and run `flisk up` |
| [awesome-flisk-framework](https://github.com/flisk-sh/awesome-flisk-framework) | Curated examples, docs, and community projects |

<p>
  <a href="https://trendshift.io/repositories/266432?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-266432" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/266432/daily?language=Starlark" alt="Flisk | Trendshift daily" width="250" height="55"/></a>
  <a href="https://github.com/flisk-sh/flisk-cli"><img src="https://img.shields.io/github/stars/flisk-sh/flisk-cli?style=flat&logo=github&label=Star%20flisk&color=22C55E" alt="Star flisk on GitHub"></a>
  <a href="https://www.npmjs.com/package/@flisk-sh/flisk"><img src="https://img.shields.io/npm/v/@flisk-sh/flisk?style=flat&logo=npm&color=16A34A" alt="npm version"></a>
  <a href="https://github.com/flisk-sh/flisk-cli/blob/main/LICENSE"><img src="https://img.shields.io/github/license/flisk-sh/flisk-cli?style=flat&color=0B1620" alt="MIT license"></a>
</p>

</details>

## 🙋 Want to help? Pick what you know

**New here, or came from our [Discord](https://discord.gg/qMu5Xn8Kaq)?** Every button below opens a list of open tasks nobody has taken yet. You don't need to know Flisk to start.

<p align="center">
  <a href="https://github.com/search?type=issues&s=created&o=desc&q=org%3Aflisk-sh+is%3Aissue+is%3Aopen+no%3Aassignee+label%3Adocumentation%2Cdocs"><img src="https://img.shields.io/badge/Fix_the_docs-no_coding_needed-22C55E?style=for-the-badge&logo=markdown&logoColor=white" alt="Fix the docs, no coding needed"></a>
  <a href="https://github.com/search?type=issues&s=created&o=desc&q=org%3Aflisk-sh+is%3Aissue+is%3Aopen+no%3Aassignee+language%3Ajavascript"><img src="https://img.shields.io/badge/Fix_with-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="Fix with JavaScript"></a>
  <a href="https://github.com/search?type=issues&s=created&o=desc&q=org%3Aflisk-sh+is%3Aissue+is%3Aopen+no%3Aassignee+language%3Atypescript"><img src="https://img.shields.io/badge/Fix_with-TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="Fix with TypeScript"></a>
  <a href="https://github.com/search?type=issues&s=created&o=desc&q=org%3Aflisk-sh+is%3Aissue+is%3Aopen+no%3Aassignee+language%3Apython"><img src="https://img.shields.io/badge/Fix_with-Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Fix with Python"></a>
</p>

<p align="center">
  <a href="https://discord.gg/qMu5Xn8Kaq"><img src="https://img.shields.io/badge/Stuck%3F_Ask_on_Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Stuck? Ask on Discord"></a>
  <a href="https://github.com/flisk-sh/flisk-cli/blob/main/docs/contributing/quick-start.md"><img src="https://img.shields.io/badge/First_PR_guide-0B1620?style=for-the-badge&logo=github" alt="First pull request guide"></a>
</p>

**Your first pull request in 3 steps**

1. **Pick a task** from a button above and comment `I'll take this` on the issue, so two people don't fix the same thing.
2. **Fork the repo, fix it, open a pull request.** The [first PR guide](https://github.com/flisk-sh/flisk-cli/blob/main/docs/contributing/quick-start.md) walks you through it. Small fixes are welcome: a typo, a broken link, a missing line in a README.
3. **Post your PR link in `#start-here` on [Discord](https://discord.gg/qMu5Xn8Kaq).** You get the Contributor role and the private `#contributors` channel with the maintainers.

> **Teachers and study groups:** send your students to this page. Docs tasks suit beginners, JavaScript, TypeScript and Python tasks suit anyone who has written a small program. Ask in Discord and we'll pick a batch of tasks for your group.

<details>
<summary><strong>Also from us: free code-scanning actions on GitHub Marketplace</strong></summary>

<br>

Each action runs checks and uploads SARIF to GitHub Code scanning. Unofficial community actions, not made or endorsed by GitHub or the CodeQL team.

| Action | Checks |
| --- | --- |
| [Starlark Analyzer](https://github.com/marketplace/actions/starlark-analyzer-for-code-scanning-unofficial) | Tiltfiles and `*.star` files |
| [Goose Analyzer](https://github.com/marketplace/actions/goose-analyzer-for-code-scanning-unofficial) | `*.goose` files |
| [Lobster Analyzer](https://github.com/marketplace/actions/lobster-analyzer-for-code-scanning-unofficial) | Lobster checks |

</details>

<div align="center">

[Website](https://flisk.sh/) · [Discord](https://discord.gg/qMu5Xn8Kaq) · [Quickstart](https://flisk.sh/docs/quickstart/) · [Star flisk](https://github.com/flisk-sh/flisk-cli)

</div>
