# Working on Aurora Web

**Every agent: read this file first, before any other action.** Then read [README.md](README.md) and [Connect any agent](docs/development.md#connect-any-agent). Do not push, merge or post anything until you are asked.

Aurora is a personal companion with optional, independent household hubs. This repository is the clean rebuild. The Windows/WPF repository is a historical reference. Work in `Sktler/aurora-web` (https://github.com/Sktler/aurora-web) and keep the project usable without a second repository, a hub or an Aurora account.

## Before editing

1. Confirm the working directory, branch, base revision and local changes with Git. Preserve unrelated work. Use the branch selected for the task. Check which branch contains a prototype before extending it. Coordinate with the other contributor on a small, distinct acceptance check.
2. Read the [issue](https://github.com/Sktler/aurora-web/issues), its discussion, related PRs and its [board item](https://github.com/users/Sktler/projects/3). Record the exact check IDs, such as `START-03`. A direct request without an issue can proceed. Identify the tracking gap in the handoff.
3. Read the [development guide](docs/development.md), [architecture overview](docs/architecture/overview.md), [technical decisions](docs/architecture/technical-foundation.md) and the relevant domain's decision record. The [inventory](docs/product/features.md) maps stable IDs to issues. The issue owns scope and progress. Inspect code, callers and tests on this branch to establish what works. Flag contradictions before changing an accepted boundary.
4. With authorized access, move active issues to **In progress** on the board. Record a brief note on the issue when starting substantial work, changing direction or hitting a blocker. Use an existing current note when practical.

## Design rules

- Share React, strict TypeScript and accessible controls in `packages/ui`. Keep host contracts and simulators in `packages/client`. Keep Tauri imports and privileged commands in `apps/installed`. A browser or a hub page must never gain installed-app authority. Preserve the difference between the Vite dev simulator and the hub-served build.
- Keep `crates/core` independent of UI and transport. Give each personal or household SQLite store one owning process. Keep database work off the UI thread. Use versioned contracts, runtime validation and matching examples in `contracts` when a boundary changes.
- Enforce permissions at the executing device or hub. Check the actor, target, device, current grant and parameters again before an effect. Network reachability, model output and membership confer no extra authority. Preserve denials, revocation, cancellation and confirmation. Never replay uncertain side effects.
- Scope personal data and work by profile and companion. Isolate hub identities and permissions. Clear private views on profile changes and prevent late replies from reaching another audience. A model change must preserve companion identity. Never silently fall back to a cloud service. Personal sync is opt-in and end-to-end encrypted by design.
- Use synthetic data and isolated disposable stores. Keep credentials, recovery material, real conversations, device data and private logs out of prompts, source, issues and test artifacts. No live equipment, remote exposure, paid calls or model downloads without authorization. Do not use prototype storage for personal records.

## Verify and report

- Install with `npm ci` at the root and follow the [target checks](docs/development.md#verify-changes). Keep lockfiles consistent with intentional changes. Add regression coverage for changed behavior, especially denial, interruption, stale state, profile separation and restart. Run the relevant checks, then `npm run check` on a provisioned desktop for cross-target changes. Build and launch affected native targets. For documentation, check links, commands and the diff.
- Update the owning technical document in the same change when behavior, setup, contracts, permissions or decisions change. Record accepted decisions separately from proposals. Keep dated status and test evidence on GitHub. If no document needs editing, explain why in the handoff.
- For implementation work, update every affected issue before handoff. Include check IDs, branch and tested revision or PR, the actual result, platform, commands, real versus simulated coverage, skipped cases and remaining work. Verify the issue and board after writing. Link partial work with `Refs #N`. Leave partial checks unticked. Keep the issue open and **In progress** until the agreed scope is verified and accepted. Do not close, merge or release without authorization.
- If issue or board access is missing, continue independent work. Include a ready-to-post note for each issue and the pending board change in the PR or response. Say exactly what was not updated. Never request a broad token as a shortcut. For review-only or read-only questions, avoid status churn.
