# Shared glossary

The words that mean the same thing in every Flisk repository: in the interface, code, documents and databases. One thing has one word. A shared word wins over a repository's own `GLOSSARY.md`, which only adds the words of that product.

A word under _Avoid_ is not used for this meaning. A phrase under _Except_ means something else and stays allowed. A note in brackets explains a word. Why these words: [ADR-0018](adr/0018-one-word-for-one-thing.md).

## People and teams

**Team**:
People who share Flisk sites and projects. A team can own things, as a user can. Its id starts with `team_`.
_Avoid_: org, organization, organisation, company, tenant, workspace, group, `org_`, `tenant_`
_Except_: GitHub organization, npm workspace, bun workspace, Google Workspace, Dependabot group

**Team page**:
The page on account.flisk.si where people are invited to a team and removed from it.
_Avoid_: org page, organization page, tenant page, company page, workspace page

**Member**:
A user who is in a team. Every member has a role: member or admin.
_Avoid_: teammate, seat, collaborator
_Except_: GitHub collaborator

**Admin**:
A member who can also change the team's things, and invite and remove people.
_Avoid_: owner (as the name of a role in a team), manager
_Except_: package manager, password manager

**User**:
One person with a Flisk login, known by an id that starts with `usr_`.
_Avoid_: customer, profile
_Except_: browser profile, GitHub profile

**Owner**:
The user or team that a thing belongs to, such as a site or a project. It is not a role in a team: that is an admin.
