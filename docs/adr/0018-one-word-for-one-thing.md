# ADR-0018: One word for one thing, in one shared glossary

- Status: Accepted
- Date: 2026-12-29

## Context

Flisk is getting a way for people to share sites and projects ([connectors ADR 0141](https://github.com/flisk-sh/connectors/blob/main/docs/adr/0141-who-may-do-what.md) calls it a team). Other words for the same idea are already around: secrets writes "tenant", and people say org, company or workspace. With more than 100 repositories, and agents that write in all of them, each would pick its own.

Six repositories have a glossary of their own: analytics, chat, connectors, gel, ship and flisk-cli. None of them holds for the others.

## Decision

1. **[docs/GLOSSARY.md](../GLOSSARY.md) holds the shared words,** next to the principles of [ADR-0008](0008-principles-and-threat-model-live-in-this-repository.md).
2. **A shared word wins over a repository's own glossary.** This differs from the principles, where a repository's own document wins. A repository's glossary adds the words of its product.
3. **The word is Team,** in the interface, code, documents and databases. The parts are Team page, member, admin and user.
4. **GEL reads the file.** Each word is written as `**Word**:`, its meaning, `_Avoid_:` and, where needed, `_Except_:` with the exact phrases that stay allowed. GEL's own glossary has this form already.
5. **Old text is not rewritten.** Accepted ADRs are history. Names that belong to someone else, such as a GitHub organization, stay.
6. **A word changes by pull request here,** and nowhere else.

## Considered options

- **Organization.** Many products use it. But GitHub's organizations are all over our code, so one word would mean two things.
- **Workspace.** npm and bun use it for something else, and so do our repositories.
- **Tenant.** A word for engineers. No person would look for a "Tenant page".
- **Company.** Wrong for friends, a school class or a family.
- **A glossary in every repository.** Rejected for the reason in ADR-0008: the copies drift apart.

## Consequences

- secrets says "tenant" for whoever a vault belongs to. Its ADRs stay as they are. New code and documents there say "vault", and "owner" for the user or team it belongs to.
- Some ordinary words, such as group and customer, are only wrong when they stand for one of these. A check has to allow for that.
