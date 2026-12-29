# Technical foundation and prototypes

**Prototype decisions accepted by Sky and Alex · December 28, 2026**

**First test.** A person opens Aurora without a hub, chats with one companion, switches the selected model and cancels a reply. They create a local reminder, restart and receive it once. The same components work in a browser served by a test host. A hub page cannot call a privileged command on the device.

Sky and Alex chose A for all eight decisions, including the supporting recommendations and tests. The team is comfortable with Rust. Use the [development guide](../development.md) to start the trials. Record the results before committing to a framework across every platform. The goals, entry points and permissions for an [OS assistant](https://github.com/Sktler/aurora-web/issues/26) are deferred. The prototypes can proceed independently. The [architecture](overview.md), [accepted product scope](../product/scope.md#decision-record) and [feature inventory](../product/features.md) still apply. Use the [linked board](https://github.com/users/Sktler/projects/3) for work and evidence.

## Personal companion trial decisions

Sky and Alex agreed on this order for the first trial. These are implementation choices. Completion and evidence belong on the linked issues.

- [TALK](https://github.com/Sktler/aurora-web/issues/2) · Start the first live model test with a local Ollama instance on a capable computer. Keep the model and provider replaceable and test a supported cloud connection separately with explicit consent. No model, subscription or paid account is required for the simulator. See [AI decisions](ai.md#decision-record).
- [START](https://github.com/Sktler/aurora-web/issues/1) · Test verified operating-system unlock on a personal device first. Then test independent profile unlocking on shared devices, including switches and inactivity. Test profile selectors confer no real identity or authority. See [data decisions](data.md#decision-record).
- [PLAN](https://github.com/Sktler/aurora-web/issues/4) · Start with in-app reminders. Follow with native background delivery and missed-alert recovery. Test denial, restart, sleep and duplicate prevention. An in-app announcement does not prove background delivery.

Operating-system assistant goals remain deferred. The installed app must continue to work independently of a hub.

## Decisions

### 1. Which interface should we build once?

**A · React, TypeScript and Vite.** Build a responsive web interface that can ship as static assets with an installed app, paired computer or hub. Share components for profiles, conversation, reminders, permissions and room controls. Adapt navigation for keyboard, touch, screen size and screen readers. Use strict TypeScript and ordinary web standards. Start with plain CSS and accessible controls. Add libraries when they solve a demonstrated problem.

**B · Dedicated mobile screens from the beginning.** This allows independent designs for platform-specific gestures and navigation, at the cost of maintaining a second interface. Revisit if the shared screens fail accessibility, typing or performance checks on real phones.

[React describes the Vite setup](https://react.dev/learn/build-a-react-app-from-scratch). The [Tauri integration](https://v2.tauri.app/start/frontend/vite/) is the first installed host to try for those assets. Keep the interface usable without Tauri imports.

### 2. How much native code should we plan for?

**A · Try Tauri 2 on desktop and mobile.** Bundle the app's interface locally. Use narrow device operations for credential storage, files, the microphone and notifications when each trial needs them. Use [native mobile plug-ins](https://v2.tauri.app/develop/plugins/develop-mobile/) when a platform requires Kotlin or Swift. Grant only the needed [Tauri capabilities](https://v2.tauri.app/security/capabilities/) to bundled screens.

**B · Use a separate mobile host immediately.** Retain the shared screens and define an equivalent device interface for each phone platform. This is justified if the first approach prevents a required operation that a supported native implementation can perform. Check the underlying platform rules before changing frameworks.

Test a physical Android phone and an iPhone early. Verify a real permission denial, microphone interruption, suspended reminder, key storage and return from sleep. A simulator can inform development. Record actual device results separately.

### 3. What should the app and hub share?

**A · Share Rust libraries for rules and data.** Use one modular Rust hub service, testing [Axum with Tokio](https://docs.rs/axum/latest/axum/) for HTTP and live events. Test [SQLite](https://www.sqlite.org/whentouse.html) locally with a separate database and owner process for the personal app and hub. Keep credentials in platform-protected storage. Use reviewed encryption components for private sync. Keep unencrypted personal records and sync keys out of the storage hub.

**B · Use TypeScript for the service and most application rules.** This can reduce the learning burden if the team is much more comfortable in TypeScript. Measure the work needed to enforce the same rules in an independent installed app, handle native operations and package an unattended service. Do not duplicate the permission engine across languages.

**Boundary for either choice.** UI code requests an operation. The trusted target validates the actor, device, context, parameters and current permission at execution. A browser calls its paired host or hub. An installed client can act locally without starting a web server for ordinary personal work. Keep each profile, database and hub independent. Verify that one household cannot gain access by switching tabs or retrying through a second tool.

### 4. How should the repository and interfaces be organized?

**A · One repository with clear internal boundaries.** Use [npm workspaces](https://docs.npmjs.com/cli/v11/using-npm/workspaces/) for web packages and a [Cargo workspace](https://doc.rust-lang.org/cargo/reference/workspaces.html) for Rust. A single change can update the interface, implementation and tests. Build and release each target independently.

**B · Separate repositories for clients, hub and shared libraries.** This makes sense when ownership or release permissions genuinely differ. It adds version coordination to each change. Keep that option open by making dependencies explicit.

The following table assigns responsibilities as the prototypes grow. The [development guide](../development.md) describes what runs today.

| Path | Responsibility |
| --- | --- |
| `apps/web` | The interface served by a hub or paired PC. No private sync keys or direct native access. |
| `apps/installed` | Bundled interface, Tauri wrapper, operating-system permissions and platform integrations. |
| `apps/hub` | Background service, enrollment, authorization, device adapters and routines. |
| `packages/ui` | Shared screens, accessible components, localization and responsive layout. |
| `packages/client` | Typed requests and events with browser, installed and simulated implementations. |
| `crates/core` | Domain rules, operation validation and permission decisions with no dependency on a window or network server. |
| `crates/storage` | Migrations, isolated local stores and recovery checks. |
| `contracts` | Versioned wire formats, valid and invalid examples, and compatibility fixtures. |
| `tests` | Cross-component tests, fake providers, clocks, two simulated homes and hardware procedures. |
| `docs` | Accepted decisions and technical references. GitHub issues own progress and acceptance evidence. |

Use [OpenAPI](https://spec.openapis.org/oas/latest.html) for HTTP. Define explicit schemas for live events and validate payloads at runtime. Generate client types from a single source. Test old and new clients against the same examples. A shared type must never imply that a browser has a native permission.

### 5. What does a developer need to install?

**A · Start small and add tools by target.** Support browser development with Git, a pinned supported [Node.js LTS](https://nodejs.org/en/about/previous-releases) and npm. Use simulated services and synthetic data without live keys or household access. Add a pinned stable [Rust toolchain](https://rust-lang.github.io/rustup/overrides.html) for native and hub work. Commit dependency lockfiles. Keep the editor optional and document the same checks on each OS.

**B · Require a development container for routine work.** This can standardize Linux dependencies. It adds setup for contributors working on the browser and still requires platform toolchains for device builds. Offer a container for hub work later if repeatability becomes a problem.

[Native prerequisites](https://v2.tauri.app/start/prerequisites/) include C++ tools and WebView2 on Windows, the Android SDK and NDK for Android, and a Mac with Xcode for iOS. Identify a Mac build route and physical test phones before counting mobile coverage. Do not make mobile tooling a requirement for browser contributors.

Use `npm run doctor` for desktop prerequisites or select a target as described in the [development guide](../development.md). Run `npm run dev`, `npm run dev:desktop` or `npm run dev:hub` with isolated data. Keep background discovery and live services off. Run `npm run check` for the combined local checks.

### 6. Which tests must run before merging?

**A · Fast automated checks on each change, with separate platform verification.** Run TypeScript checks, linting, Rust formatting and tests, [Vitest](https://vitest.dev/guide/) for interface behavior, schema compatibility checks and [Playwright](https://playwright.dev/docs/browsers) for browser workflows. Make permission denial, cancellation, offline operation and profile separation routine tests. Use disposable databases, fake time, deterministic providers and simulated hardware.

**B · Require every supported platform build on every change.** This catches packaging errors earlier but increases waiting time and runner costs. Consider it for releases or after measuring build duration and failure rates.

Start with targeted platform builds on affected changes using [GitHub Actions](https://docs.github.com/en/actions/reference/runners/github-hosted-runners). Run the wider platform matrix before a preview or release. Keep signing outside untrusted pull requests. Test the [installed app](https://v2.tauri.app/develop/tests/webdriver/) separately from the browser. Verify actual microphone behavior, device permissions, radios, sleep and recovery on supported hardware. A passing simulated run covers only the simulated behavior.

### 7. Which experiments should lead development?

**A · Start with one useful task and test the risky boundaries immediately.** Take one small flow through the interface, native host, local storage and tests. Run the mobile and household experiments early enough to change direction. This reveals whether the architecture works for someone using Aurora.

**B · Implement complete modules in sequence.** Finish the UI framework, then the service, then platform support. This simplifies scheduling but a failure on a phone or hub can force several completed modules to change.

| Trial | Demonstrate | Decide from the result |
| --- | --- | --- |
| 1. Personal companion | [START](https://github.com/Sktler/aurora-web/issues/1), [TALK](https://github.com/Sktler/aurora-web/issues/2) and [PLAN](https://github.com/Sktler/aurora-web/issues/4). Start on Windows and in a browser with synthetic conversations. Cancel a reply, change profiles mid-response and save a reminder without AI. Restart and verify one alert. Test a real local model separately from a supported remote account before claiming either. | Keep the shared UI if both hosts complete the flow, one companion keeps its identity through a model change and no data reaches another profile. |
| 2. Native access | [STOP](https://github.com/Sktler/aurora-web/issues/3) and [SIFT](https://github.com/Sktler/aurora-web/issues/5). Let a user select one test file, deny a sibling, reject a draft and verify an approved copy. Test microphone revocation and reminders during sleep on Android and iOS. Try the same privileged request from a hub page. | Keep the native host only after testing the required operations on real devices. The remote page must have no local privileges. Investigate one missing capability with a minimal native test before replacing the wrapper. |
| 3. Household trust | [LINK](https://github.com/Sktler/aurora-web/issues/6). Start the service without the client, open trusted HTTPS on another device, join two homes with identical lamp names and revoke a phone in flight. Lose a reply and reconnect. | Verify correct targeting, no duplicate operation, no certificate bypass and no restored authority. Test approved remote access separately. |
| 4. Offline voice and equipment | [ROOM](https://github.com/Sktler/aurora-web/issues/7) and [VOICE](https://github.com/Sktler/aurora-web/issues/8). Control a real Matter light, use a button and sensor, interrupt a routine and reboot. Test with no internet. Play back Aurora's reply and a recorded voice requesting a simulated unlock. | Require one observed light change, no self-trigger, a persistent household pause and no unauthorized action. Record which accessories were real or simulated. |
| 5. Recovery and encrypted sync | Use synthetic records in a separate [SYNC](https://github.com/Sktler/aurora-web/issues/17) experiment. Authorize a second reader, revoke it, delete data while offline and restore a stale backup. Inspect the hub's storage and logs. | Check that the storage hub cannot read personal content and stale devices cannot revive deleted data or authority. Preserve the later delivery milestone for full sync. |

Run trials 1 and 2 first. Start trial 3 as soon as the request format exists and use a simulated household before trial 4. Prototype the recovery risks in trial 5 early with test data. None of these experiments alone passes the preview milestone.

### 8. When should a prototype become production code?

**A · Reuse proven pieces selectively.** Keep small components, interfaces and automated tests that pass review. Replace test shortcuts, simulated credentials and experimental storage before shipping. Agree on the supported targets and acceptable cost of native work before making the stack permanent.

**B · Discard every prototype.** Use separate experiments to compare fundamentally different approaches when a choice is disputed. This helps avoid accidental dependencies but repeats work if applied to every feature.

After each trial, record the revision, OS, device, data source, timings, memory use, missing capabilities and failures on the relevant issue. Include one cold start, offline operation, interrupted work and recovery. Measure setup effort on a second clean environment. Set performance budgets from measured devices. Record a decision to keep, adjust or replace each component. Never waive a privacy or permission failure because a prototype is fast.

## Decision record

| Decision | A · Selected | B · Alternative | Sky and Alex |
| --- | --- | --- | --- |
| 1 · Interface | Shared React, TypeScript and Vite screens | Dedicated mobile screens immediately | A · Accepted |
| 2 · Installed host | Tauri 2 trial across desktop and mobile | Separate mobile host from day one | A · Accepted |
| 3 · Core and hub | Shared Rust rules, Axum and separate local SQLite stores | TypeScript-first service and rules | A · Accepted |
| 4 · Source organization | One repository, npm and Cargo workspaces | Split repositories | A · Accepted |
| 5 · Development | Install prerequisites by target | Require a development container | A · Accepted |
| 6 · Testing | Fast common checks plus platform-specific verification | Full build matrix on every change | A · Accepted |
| 7 · Prototype order | Small complete workflows with early device trials | Finish one module at a time | A · Accepted |
| 8 · Reuse | Keep only reviewed, verified components | Discard all prototype code | A · Accepted |

## Equipment and access to identify

- One Windows development PC, a Linux test host and a Mac with Xcode access for Apple builds.
- A physical Android phone and iPhone, plus a second browser device. Identify who can test each and how to record limitations.
- A spare compatible light, button, sensor, microphone and speaker on a test network. Use simulated locks and isolated accounts.
- A supported local model and optional test provider account for live checks. Decide on any paid runner or provider budget before incurring charges.
