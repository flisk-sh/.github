<div align="center">

<a href="https://trendshift.io/repositories/266432?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-266432" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/266432/daily?language=Starlark" alt="Flisk | Trendshift daily" width="250" height="55"/></a>
<a href="https://trendshift.io/repositories/266432?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-266432" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/266432/weekly?language=Starlark" alt="Flisk | Trendshift weekly" width="250" height="55"/></a>

<img src="https://raw.githubusercontent.com/flisk-sh/.github/main/profile/header-flisk.svg" alt="Flisk: your whole stack, running locally with one command." width="100%">

# Your whole stack, running locally. One command.

**Flisk generates the Docker and Tilt config for every service, so you skip the setup week and go straight to building.**
No Kubernetes. No Compose file to maintain. Built for engineers and AI agents.

<p>
  <a href="https://flisk.sh/docs/quickstart/"><img src="https://img.shields.io/badge/Start_in_30_seconds-22C55E?style=for-the-badge" alt="Start in 30 seconds"></a>
  <a href="#see-it-run"><img src="https://img.shields.io/badge/Watch_the_demo-0B1620?style=for-the-badge" alt="Watch the demo"></a>
  <a href="https://discord.gg/qMu5Xn8Kaq"><img src="https://img.shields.io/badge/Join_our_Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Join our Discord"></a>
</p>

<p>
  <a href="https://github.com/flisk-sh/flisk-cli"><img src="https://img.shields.io/github/stars/flisk-sh/flisk-cli?style=for-the-badge&logo=github&label=Star%20flisk&color=22C55E" alt="Star flisk on GitHub"></a>
  <a href="https://www.npmjs.com/package/@flisk-sh/flisk"><img src="https://img.shields.io/npm/v/@flisk-sh/flisk?style=for-the-badge&logo=npm&color=16A34A" alt="npm version"></a>
  <a href="https://github.com/flisk-sh"><img src="https://img.shields.io/github/followers/flisk-sh?style=for-the-badge&logo=github&label=Follow&color=4ADE80&labelColor=0B1620" alt="Follow flisk-sh on GitHub"></a>
  <a href="https://github.com/flisk-sh/flisk-cli/blob/main/LICENSE"><img src="https://img.shields.io/github/license/flisk-sh/flisk-cli?style=for-the-badge&color=0B1620" alt="MIT license"></a>
</p>

</div>

---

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

## See it run

<a href="https://github.com/flisk-sh/flisk-cli/blob/main/docs/assets/demo-cli.svg"><img src="https://raw.githubusercontent.com/flisk-sh/flisk-cli/main/docs/assets/demo-cli.svg" alt="Four flisk commands create a project, an API and a website, then start them" width="100%"></a>

Or run the real thing: `npx @flisk-sh/flisk demo`. With no Docker it starts a small menu app as two local processes in about a second.

## Try it in 30 seconds

```sh
npm install -g @flisk-sh/flisk
flisk project --yes                                            # set up the project
flisk resource orders-api --type backend --stack shop --yes    # scaffold a service
flisk up shop                                                  # run it with hot reload
```

Describe each service once in `service.json`. Flisk wires up the rest: proxy, Postgres, monitoring, health-checked startup order, and hot reload.

- **Onboard in one command, not a week.** New teammates clone, run `flisk up`, and code.
- **Run only what you need.** Start the `shop` stack without booting the whole system.
- **Nothing hidden.** The generated Docker and Tilt files are plain and readable.

## Built for AI agents

Give your coding agent one contract instead of a pile of Compose and Dockerfiles. Agents write `service.json`, run `flisk up`, and get a working local environment on their own. [flisk-skills](https://github.com/flisk-sh/flisk-skills) gives them the skills to do it.

## Flisk vs. the usual setup

| What you get | **Flisk** | Compose | Local Kubernetes | Tilt |
|---|:---:|:---:|:---:|:---:|
| Scaffold a new service in one command | ✅ | ❌ | ❌ | ❌ |
| Hot reload on file change | ✅ | ⚠️ | ⚠️ | ✅ |
| Health-checked startup order | ✅ | ⚠️ | ✅ | ⚠️ |
| Proxy, Postgres, monitoring included | ✅ | ❌ | ❌ | ❌ |
| Runs without a cluster | ✅ | ✅ | ❌ | ⚠️ |
| Start one slice of a big system | ✅ `flisk up <stack>` | ⚠️ | ⚠️ | ⚠️ |

### It scales

> **100 services. All healthy in 112 seconds. 1.6 GiB of memory. Zero OOM kills.** On a 16 GB machine.
> [See the benchmark](https://github.com/flisk-sh/flisk-cli/blob/main/docs/benchmarks/scale-bench.md) (generated `/health` fixture, not a product example).

## Is Flisk for you?

**Yes, if** you're an engineer or tech lead running several services locally and you spend more time on Compose, Dockerfiles, and onboarding than on shipping.

**Not yet, if** a single Compose file already works for you. Production deploys stay on Helm; Flisk is for the inner loop.

## How it works

```text
Project                 one repo, one local landscape
  Stack                 a business slice: shop, identity, kitchen…  →  flisk up <stack>
    Resource            one API, frontend, worker, or database
      service.json      what it is and what it depends on
      .autogenerated/   generated local wiring
```

Docker runs the containers. Tilt runs the dev loop. Flisk writes the config. Generated files are plain and readable, with no hidden platform.

## Pick an example and run it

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

## Build with Flisk

| | |
| --- | --- |
| ⭐ [**flisk**](https://github.com/flisk-sh/flisk-cli) | The CLI |
| [website](https://github.com/flisk-sh/website) | Docs |
| [releases](https://github.com/flisk-sh/releases) | Prebuilt binaries for Linux and macOS, with checksums |
| [flisk-skills](https://github.com/flisk-sh/flisk-skills) | Agent skills so AI agents can write `service.json` and run `flisk up` |
| [awesome-flisk-framework](https://github.com/flisk-sh/awesome-flisk-framework) | Curated examples, docs, and community projects |

## Join in

- **Find a first task:** [docs](https://github.com/search?type=issues&s=created&o=desc&q=org%3Aflisk-sh+is%3Aissue+is%3Aopen+no%3Aassignee+label%3Adocumentation%2Cdocs) · [JavaScript](https://github.com/search?type=issues&s=created&o=desc&q=org%3Aflisk-sh+is%3Aissue+is%3Aopen+no%3Aassignee+language%3Ajavascript) · [TypeScript](https://github.com/search?type=issues&s=created&o=desc&q=org%3Aflisk-sh+is%3Aissue+is%3Aopen+no%3Aassignee+language%3Atypescript) · [Python](https://github.com/search?type=issues&s=created&o=desc&q=org%3Aflisk-sh+is%3Aissue+is%3Aopen+no%3Aassignee+language%3Apython) · [CONTRIBUTING.md](https://github.com/flisk-sh/flisk-cli/blob/main/.github/CONTRIBUTING.md)
- **Talk to us:** [Discord](https://discord.gg/qMu5Xn8Kaq), where maintainers help you pick a task.
- **Show what you built:** [open an issue](https://github.com/flisk-sh/flisk-cli/issues/new/choose) and we'll feature it in Awesome Flisk.
- **Like it?** A [star](https://github.com/flisk-sh/flisk-cli) helps other developers find it.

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

**Flisk: your whole stack, running locally.**

<a href="https://github.com/flisk-sh/flisk-cli"><img src="https://img.shields.io/badge/Get_started-flisk-22C55E?style=for-the-badge&logo=github" alt="Get started with flisk"></a>
<a href="https://www.npmjs.com/package/@flisk-sh/flisk"><img src="https://img.shields.io/npm/v/@flisk-sh/flisk?style=for-the-badge&logo=npm&color=16A34A" alt="npm version"></a>
<a href="https://github.com/flisk-sh"><img src="https://img.shields.io/github/followers/flisk-sh?style=for-the-badge&logo=github&label=Follow&color=4ADE80&labelColor=0B1620" alt="Follow flisk-sh on GitHub"></a>

[Website](https://flisk.sh/) · [Discord](https://discord.gg/qMu5Xn8Kaq) · [Quickstart](https://flisk.sh/docs/quickstart/) · [Examples](https://flisk.sh/docs/examples/) · [Demo](#see-it-run)

</div>
