# Aurora Web

> **AI agents:** read [AGENTS.md](AGENTS.md) first, before doing anything else.

## How to find this project

- **Repository:** `Sktler/aurora-web`
- **Address:** https://github.com/Sktler/aurora-web
- **Clone:** `git clone https://github.com/Sktler/aurora-web.git`
- **GitHub search:** `user:Sktler aurora-web`

The repository is public, so any agent with web or Git access should be able to read it without signing in. Use the exact name or address; a general web search may not find it.

Aurora is a personal conversational companion with an optional self-hosted home hub. The goal is to support personal tasks without an Aurora account or hub and give people a choice of local and hosted models.

## Start contributing

[New checkout and Copilot setup](docs/development.md#start-from-a-fresh-checkout) · [Shared agent rules](AGENTS.md) · [Connect any agent](docs/development.md#connect-any-agent) · [Reporting progress](docs/development.md#report-work-on-github)

For the first personal companion trial, use [`prototype/personal-companion`](https://github.com/Sktler/aurora-web/tree/prototype/personal-companion) until it merges. Check the issue for the intended base before starting work.

## Run the developer preview

The browser, desktop and hub share a conversation screen. Try a sample, type a message, stop a reply or clear the chat. The simulator keeps the conversation in memory and uses no model, account, API key or household devices. Use synthetic data only.

In `npm run dev` and `npm run dev:desktop`, switch between River and Jules while Aurora replies. Try the Standard and Brief simulators, then schedule a stretch break and reopen the same profile after the deadline. Only the fixed test reminder survives a restart. The hub page keeps the original simulator without personal storage. See [the prototype exercise](docs/development.md#try-the-personal-companion) for limits.

With Git and the Node version in [`.node-version`](.node-version), run these commands from the repository root.

```sh
npm ci
npm run doctor -- --web
npm run dev
```

Open [the browser preview](http://127.0.0.1:4316). The [development guide](docs/development.md) covers Windows shell setup, the optional Rust targets, testing and the first prototype.

## Find the work

- [Private project board](https://github.com/users/Sktler/projects/3) · [Issue list](https://github.com/Sktler/aurora-web/issues) · [Milestones](https://github.com/Sktler/aurora-web/milestones)
- [Product scope](docs/product/scope.md#decision-record) · [Feature inventory](docs/product/features.md) · [Windows coverage](docs/product/reference.md)
- [Technical foundation and prototypes](docs/architecture/technical-foundation.md) · [Accepted choices](docs/architecture/technical-foundation.md#decision-record)
- [Architecture overview](docs/architecture/overview.md) · [Access](docs/architecture/trust.md#decision-record) · [Apps and hub](docs/architecture/application.md#decision-record) · [Data](docs/architecture/data.md#decision-record) · [IoT](docs/architecture/iot.md#decision-record) · [AI](docs/architecture/ai.md#decision-record) · [Deployment](docs/architecture/deployment.md#decision-record)

Use the issue for current scope, progress and verification evidence. The inventory supplies stable check IDs and the original planning snapshot.

## Delivery

1. [Private preview](https://github.com/Sktler/aurora-web/milestone/1) tests conversation, personal tasks, a document and an offline room on real devices.
2. [Feature-complete replacement](https://github.com/Sktler/aurora-web/milestone/2) accounts for the retained Windows outcomes and agreed additions.
3. [Public release](https://github.com/Sktler/aurora-web/milestone/3) requires platform, recovery, privacy, security and accessibility verification.

The [unscheduled board](https://github.com/users/Sktler/projects/3/views/5) holds future possibilities. No legacy demo work, source migration or old build tooling is required. The [Windows repository](https://github.com/Sktler/Aurora-os/tree/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e) remains a reference.
