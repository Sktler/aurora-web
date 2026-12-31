# Developing Aurora

Work from the `aurora-web` root. The browser, installed app and local hub can start independently. The [technical decisions](architecture/technical-foundation.md#decision-record) explain the boundaries and the [first trial](architecture/technical-foundation.md#7-which-experiments-should-lead-development) describes where to take this setup.

## Start from a fresh checkout

Use a GitHub account with access to [Sktler/aurora-web](https://github.com/Sktler/aurora-web). Authenticate Git with your usual credential manager. The [project board](https://github.com/users/Sktler/projects/3) has separate permissions. GitHub CLI is optional. If using it, check the account with `gh auth status` and read an issue with `gh issue view 1 --repo Sktler/aurora-web --comments`. Never paste tokens into chat or commit credentials.

```sh
git clone https://github.com/Sktler/aurora-web.git
cd aurora-web
git branch --show-current
git status --short --branch
```

Check the issue for the base branch. `main` is the shared foundation. The personal companion trial is included in it. For parallel work, create a topic branch from the agreed base, for example `git switch -c work/start-03`. Avoid sharing a working branch with another agent. Open just the `aurora-web` directory in your editor.

Start with the [browser prerequisites](#prepare-another-checkout) below. The browser needs only Git, the pinned Node distribution and npm. Add Rust and native tools by target. The PowerShell helper is optional and does not install prerequisites. Follow the version files when they change.

## Connect any agent

The repository holds everything an agent needs, so no earlier chat or uploaded files are required. The repository is public: reading and cloning need no sign-in. Pushing does.

1. **Connect GitHub** in the agent's settings. For changes, grant write access to `Sktler/aurora-web` only. Never paste a token into a chat.
2. **Give it this first message.**

   > Work in https://github.com/Sktler/aurora-web. Read AGENTS.md, README.md and docs/development.md before doing anything. Tell me which branch you are on, whether you can push, and which checks you can run. Do not push, merge or post anything until I ask.

3. **Choose the branch.** `main` holds the shared foundation and the personal companion trial.
4. **Check push access without changing anything** with `git push --dry-run origin HEAD:refs/heads/access-check`.
5. **Review its work on a new branch and pull request.** GitHub's checks run on pull requests that change more than Markdown.

A hosted agent may not be able to download the pinned Node, Rust or Playwright browser. It should say which checks it skipped and leave those to the pull request checks.

## Working with Copilot or another agent

Read the [shared rules](../AGENTS.md), [product scope](product/scope.md#decision-record), [architecture overview](architecture/overview.md) and [prototype decisions](architecture/technical-foundation.md) before implementation. Use the relevant issue and linked design record for details. No prior chat, local memory or WPF checkout is required.

In VS Code, sign in to GitHub Copilot with an account that has access. Open a new chat at the repository root. Check the loaded instructions in the editor and try this read-only task before allowing edits.

> Read AGENTS.md and the technical foundation. Identify my current branch and its differences from main. Read Sktler/aurora-web issue #1 if you have access. Summarize START-03, where profile switching is implemented on this branch, what is simulated, and the tests you would run. Report unavailable tools or missing files. Do not edit, post or push anything.

If the agent cannot read an issue, supply its current acceptance text and relevant decisions. Confirm the branch and check IDs before editing. Review proposed diffs, tests, issue updates and authorization-sensitive behavior yourself. Do not give the agent production data or a broad access token. See [supported Copilot instruction formats](https://docs.github.com/en/copilot/reference/custom-instructions-support).

A hosted agent has a separate environment. For a Linux web and hub task, provision the pinned Node and Rust versions, run `npm ci`, `rustup show active-toolchain`, `npm run doctor -- --hub` and `npx playwright install --with-deps chromium --only-shell`. Use `npm run check:web`, `cargo test --locked`, `npm run test:e2e` and `npm run test:hub`. A Linux browser result cannot establish Windows WebView2 or physical phone behavior. See the [CI jobs](../.github/workflows/foundation.yml).

### Report work on GitHub

Keep acceptance criteria in the issue. For each meaningful implementation update, edit or add a concise progress note with the relevant fields below. If issue or project writes are unavailable, put the completed note and pending board action in the handoff for someone with access.

```text
Refs #<issue> · <check IDs> · <branch and tested SHA or PR>
Changed — <observable behavior>
Verified — <environment, commands, result, real or simulated>
Remaining — <untested cases, limits, next check or blocker>
Documentation — <updated paths or reason no change is needed>
Board — <verified status or action still needed>
```

## Start on the configured Windows PC

Run these commands in a fresh PowerShell session from the repository root. The first line has a dot followed by a space.

```powershell
. .\scripts\enter.ps1
npm.cmd run doctor
npm.cmd run dev
```

Open [the local web app](http://127.0.0.1:4316). Try **Say hello**, type a message, press Escape while waiting and then clear the chat. Stop the process with Ctrl+C. To use the Windows app, run `npm.cmd run dev:desktop` instead. Close its window to end the session.

The script uses the matching Node archive if unpacked under `%LOCALAPPDATA%\Programs\AuroraDevTools\node-v26.15.1-win-x64`, adds the Cargo tools directory and locates the installed Android NDK. It only changes the current shell. It does not download tools or replace a system Node installation. Other machines can use their own Node version manager. Use `npm.cmd` and `npx.cmd` on Windows if the PowerShell equivalents are unavailable.

## Try the personal companion

Use `npm run dev` or `npm run dev:desktop` with synthetic data. No enrollment, account or model download is needed. The two test profiles are fixtures. Anyone with the open app can switch between them.

At widths of 850 px and below, the top navigation and sidebar move into a **Menu** button, with **New chat** beside it. Pages other than Home, Chat and Help are placeholders that say the feature is not built. Keep controls at least 44 px tall when changing this screen.

**Download App** opens a menu for Windows, macOS, Linux and Phone. The computer choices explain how to run Aurora from GitHub. The phone choice says Aurora is not in Google Play or the Apple App Store. No installer, release or store listing exists yet, so update the menu when one does.

**Speak**, **Read aloud** and **Voice chat** are opt-in. Spoken replies use only voices the browser reports as on-device (`localService`). Speak and Voice chat use the browser's speech recognition, which may send audio to an online service, so the first press for each test profile only explains this. The microphone needs a secure context. A phone on the plain HTTP preview falls back to keyboard dictation. Listening and speaking stop on profile or model changes, Stop, Escape and when the page is hidden. Use synthetic speech for testing.

1. Send a message as River, then switch to Jules before the reply finishes. Jules starts with an empty chat. Switch back to see River's message and the cancellation. Unsent drafts clear on profile changes.
2. Pick **Brief** for Jules and ask Aurora to say hello. Change to **Standard**. Aurora keeps Jules's thread and River keeps the original model choice. Switching models during generation stops the reply without sending anything again. Both simulators run in the interface. Chats and model choices reset on restart.
3. Choose **+ Reminder**, select **10 seconds**, check the local time and save. Close the window or tab. After the deadline, reopen the same app or dev origin, then select the same profile. The stretch reminder becomes due in the interface. It remains visible until dismissed. Reopen after dismissal to check that it stays gone.

Each test profile has one fixed stretch reminder. Its slot, deadline and raised flag are the only trial data saved. The deadline is an absolute time on the test device. The app checks overdue reminders when the profile is visible again. The first window to claim a due reminder requests one in-app announcement. Other windows can show the outstanding reminder without announcing it again. The claim is separate from dismissal. It cannot prove that a person heard or saw an alert. There is no background service or operating-system notification.

The [installed command](../apps/installed/src-tauri/src/reminder.rs) uses [SQLite](../crates/storage/src/trial.rs) at `stretch-trial-v1.sqlite3` in the app's local data directory. The [Vite development simulator](../apps/web/src/trial.ts) uses local storage and a browser lock for each fixed test slot. These two stores are independent. The hub build has neither interface. The test records are unencrypted. Keep real data out of this experiment until profile unlocking and encrypted storage are implemented.

## Prepare another checkout

1. Install Git and [Node.js](https://nodejs.org/en/download) matching [`.node-version`](../.node-version). The initial pins are Node 26.15.1 and npm 11.21.3. Use the root [package manifest](../package.json) and lockfile for all workspaces.
2. Install dependencies and check browser prerequisites.

   ```sh
   npm ci
   npm run doctor -- --web
   npm run dev
   ```

3. For automated browser tests, stop the dev server and run `npx playwright install chromium --only-shell`. On a fresh Linux test host use `npx playwright install --with-deps chromium --only-shell` to include system packages. Then run `npm run check:web` and `npm run test:e2e`.
4. For Rust targets, install [rustup](https://rustup.rs/) and a native C/C++ toolchain for bundled SQLite. Run `rustup show active-toolchain` from the root. [rust-toolchain.toml](../rust-toolchain.toml) selects Rust 1.101.0 with rustfmt and Clippy. Run `cargo fetch --locked` to populate the dependency cache. Use `npm run doctor -- --hub` for the hub alone.
5. For desktop, follow the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for the host OS. Windows needs MSVC with Desktop development with C++, a Windows SDK and WebView2. Linux needs WebKitGTK and the other platform libraries. macOS needs the Apple development tools. Run `npm run doctor` and `npm run dev:desktop`.

The first install and initial toolchain downloads need network access. Keep both lockfiles with intentional dependency changes. No container, model download, provider key, account or hardware pairing is needed to start.

### Optional mobile preparation

For the early Android trial, use JDK 21, Android SDK platform 36 and NDK 29.0.14206865. Set `JAVA_HOME`, `ANDROID_HOME` and `NDK_HOME` to those installations. Run `rustup target add aarch64-linux-android x86_64-linux-android` from this checkout and then `npm run doctor -- --android`. This checks tools for an ARM64 phone and x86-64 emulator. Native phone projects, signing and hardware tests are separate work. Apple mobile builds need macOS and Xcode.

## Run a target

| Command | What to expect |
| --- | --- |
| `npm run dev` | Vite serves the browser interface on `127.0.0.1:4316`. The footer shows **Browser**. |
| `npm run dev:desktop` | Tauri opens its own window. The installed entry point uses Vite on `127.0.0.1:4318` during development. **Desktop** confirms a reply from the read-only Rust command. |
| `npm run dev:hub` | Builds the web app and starts Axum on [127.0.0.1:4317](http://127.0.0.1:4317). **Local hub** confirms a valid response to `GET /api/v1/health`. Restart to pick up rebuilt assets. |
| `npm run build:web` | Builds `apps/web/dist`. The built page checks its own host for the health endpoint. |
| `npm run build:hub` | Builds the web assets and debug service. Keep the checkout in place because the service serves assets from the build tree. |
| `npm run build:desktop` | Embeds the installed interface in a debug executable, `target/debug/aurora-installed.exe` on Windows. No installer or signing. |

To change the hub port, set `AURORA_HUB_PORT` before launching it. Keep listeners on loopback. **Host unavailable** means the page could not verify the expected preview response. Check the launch command, port and [examples](../contracts/preview.json). These responses identify the development host for the interface. They provide no authentication or permission grants.

## Where to make changes

- [Shared screen](../packages/ui/src/index.tsx) and [styles](../packages/ui/src/style.css) handle the conversation and cancellation controls. [Client](../packages/client/src/index.ts) defines the simulated provider and validates preview responses. Messages live only in the current page or window.
- [Browser](../apps/web/src/main.tsx) and [installed](../apps/installed/src/main.tsx) have separate entry points. Keep Tauri imports in the installed app. The [main window](../apps/installed/src-tauri/tauri.conf.json) can request preview metadata or operate the fixed test reminder. There is no general file, microphone, notification or device command.
- [Hub](../apps/hub/src/main.rs) serves the browser build and its health endpoint. Both Rust hosts use [shared types](../crates/core/src/lib.rs) and independently test an [in-memory SQLite connection](../crates/storage/src/lib.rs) on startup. Only the installed app has the separate on-disk SQLite trial store. The hub stores no personal data.
- Use synthetic data. Keep credentials, test recordings, personal information and local databases out of source, logs, screenshots and test fixtures. Keep discovery, remote access and live side effects off during this trial.

## Verify changes

| Command | Coverage |
| --- | --- |
| `npm test` | Vitest checks the contract and simulated cancellation. |
| `npm run check:web` | Strict TypeScript, ESLint, Vitest and both Vite builds. |
| `cargo test --locked` | Default members include the core, storage and hub. No desktop toolchain needed. |
| `npm run check:rust` | Formatting, Clippy and tests across the full workspace, including the native host. |
| `npm run test:e2e` | Playwright starts Vite on port 4316 and runs Chromium at desktop and narrow widths. Stop any existing web dev server first. |
| `npm run test:hub` | Starts a separate local hub on port 4319 and checks the built page, health route and rejection of an unexpected host. |
| `npm run check` | All web, Rust and Playwright checks. Also run `npm run build:desktop` and launch the app for native changes. |

[CI](../.github/workflows/foundation.yml) defines Linux web and hub checks and a Windows Rust and desktop build for code changes. It does not publish, sign, or test device hardware. Record real-device and simulator results separately in the relevant issue.

The first prototype draws from [START](https://github.com/Sktler/aurora-web/issues/1), [TALK](https://github.com/Sktler/aurora-web/issues/2) and [PLAN](https://github.com/Sktler/aurora-web/issues/4). These issues cover the full product behavior. The synthetic trial exercises a subset. Secure personal profiles, real providers and background delivery require separate verification. OS assistant goals remain deferred.
