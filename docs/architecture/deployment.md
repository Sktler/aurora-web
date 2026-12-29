# Aurora deployment architecture

**Architecture decisions for Sky and Alex · December 26, 2026**

**Starting design.** Let people install Aurora, start a home and keep it working without an Aurora account or an Aurora-operated service. Publish software and signed release information as downloadable files. Each household decides whether to enable remote access and online update checks.

Sky and Alex accepted all eight recommendations and the accompanying suggestions. The [decision record](#decision-record) distinguishes initial commitments from extensions to investigate. The alternatives below preserve the reasoning behind the choices. These decisions still need implementation and testing.

## What is already settled

- [Apps and hub](application.md#decision-record) · An installed app works alone and can join multiple hubs. A hub or a running paired desktop serves the browser experience. A phone can guide setup and control a home. The always-on service runs on a supported computer.
- [Trust](trust.md#decision-record) · Enroll locally. Approve remote access separately for each hub, member and device. Start with selected low-risk controls. Keep sensitive approvals and personal decryption keys in independently distributed, trusted apps.
- [Data](data.md#decision-record), [IoT](iot.md#decision-record) and [AI](ai.md#decision-record) · Keep essential local routines working during internet outages. Support encrypted backups, one active controller after replacement and optional model downloads. No cloud AI, branded hardware or large model is required for setup.

## Installation

### 1. What should the first download include?

**A · A small personal app with an optional hub package.** Show **Use on this device**, **Join a hub** and, on eligible computers, **Host on this computer**. Hosting offers a verified download or a signed package copied from another machine. Show storage, startup, network access, sleep behavior and any system prerequisites before asking for installation approval.

**B · Include the hub package in every eligible desktop installer.** This makes offline setup simpler at the cost of larger downloads for everyone. A separate complete offline bundle could serve schools or disconnected homes later. Test it on a clean machine with no internet, including required system components.

**Either way.** Only an explicit choice installs or starts a hub. Run the service under a restricted account at boot. Closing the app or signing out leaves the hub running. Sleeping the computer pauses it. Keep the app, service and household data independently removable. Offer a verified backup before deletion. Removing a personal app must never erase a home.

### 2. Which self-hosted installations will we support?

**A · Guided desktop setup and a native server package.** Test Windows and one Linux distribution first, including a Linux computer without a monitor. Use the same signed service package per platform for guided and standalone installation. Claim a new server through its local console and a short-lived pairing code. Ordinary desktop setup needs no terminal. Validate hosting on macOS separately.

**B · Also support containers and network storage appliances at launch.** This helps experienced self-hosters. Each supported configuration needs tests for device discovery, radio access, storage, backup, restart and upgrade. Add a container image when at least one configuration can pass those tests without granting broad control over the host.

## Remote connectivity

### 3. How much help should someone get connecting from away?

**A · Guide one private network setup and accept compatible alternatives.** Start with a tested walkthrough for a virtual private network (VPN), such as Tailscale. Let households bring their own VPN. Use an enrolled app when away. Keep ordinary browser sessions local until we can verify a remote browser's device grant. Offer **Test away access** over cellular. Distinguish a missing route, a changed hub identity, a revoked device and a denied action. Keep saved homes separate even when they have identical local addresses.

**B · Integrate setup inside Aurora.** This could remove a second app or account for some users. Decide who coordinates connections, relays encrypted traffic when direct connections fail, handles outages and pays for bandwidth. Preserve the ability to bring a private route.

**Limits for both.** No automatic port forwarding or public fallback. Restrict the private route to the hub service. Keep remote traffic off the local-only entry point. If the hub cannot distinguish the path, enforce remote restrictions. A VPN never proves physical presence. Recheck rights at execution and close active sessions on revocation. Do not queue commands across outages.

[Home Assistant documents VPN access](https://www.home-assistant.io/docs/configuration/remote/). [Tailscale supports encrypted relays](https://tailscale.com/docs/reference/connection-types) and [receives connection metadata](https://tailscale.com/security), including public IP addresses. Treat provider choice as a privacy decision. [NIST guidance](https://csrc.nist.gov/pubs/sp/800/207/final) explains the limits of network location.

### 4. Who sets up the secure address for a browser on another device?

**A · Help the household use an existing trusted address.** Provide a setup check for a household domain and certificate or a trusted private-network address that respects the local access rule. Support a local setup page on the host itself. For another device, verify the address and renewal path before enabling the browser session. If setup fails, explain how to fix it and keep the installed app available.

**B · Offer an optional Aurora-managed address.** This could make setup easier for households without a domain. It creates ongoing work for domain registration, certificate renewal, abuse handling and privacy. Keep private keys on the host. An address alone provides no route through a router.

**Why this matters.** A QR code can help pair an installed app. It cannot make a browser trust an unfamiliar server. Never ask people to bypass a warning. [Browser microphones require a secure context](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia). [DNS validation](https://letsencrypt.org/docs/challenge-types/#dns-01-challenge) can work without exposing a web server. [Public certificate logs can reveal device names](https://tailscale.com/docs/how-to/set-up-https-certificates). Offer neutral names and explain that disclosure before issuance.

## Updates

### 5. Who decides when to install an update?

**A · Notify and let the person choose a time.** For direct downloads, ask separately on the app and the hub whether to check automatically. Offer immediate install or a scheduled restart after showing urgency, changes and expected downtime. Require local owner authorization for hub updates during the pilot. Allow verified offline imports. Store builds use the store's update settings.

**B · Offer unattended security fixes.** A household could authorize verified patches within a maintenance window. This reduces time spent on vulnerable versions but makes failure recovery essential. Offer this after testing interrupted installs and automatic recovery. Changes to permissions, major versions and irreversible data conversions still need review.

**Release safeguards for both.** Start with a trusted verification key bundled in the installed software. Verify publisher, package, platform, release channel, version and freshness before installing. Reject unsigned, altered, expired or superseded releases, including offline imports. Keep the running version available when a check fails. Show the last successful check and an unknown current status. Provide a tested process for replacing lost or compromised signing keys.

### 6. How long can phones and hubs run different versions?

**A · Support the current and previous major communication versions.** Test both an older phone with a newer hub and a newer phone with an older hub. Agree on supported features separately for each home. Hide unsupported operations. Refuse any operation that cannot enforce current permissions. Keep personal features and compatible homes available. Publish an upgrade sequence and support dates before retiring a version.

**B · Also maintain a long-term support edition for hubs.** This could suit homes that change software rarely. It requires security fixes, migration tests and compatibility checks on additional versions for a stated period. Commit only when the team can sustain it. A compatibility window alone does not guarantee security patches for old releases.

**Recovery test.** Verify a recent encrypted backup and available space. Pause new actions, finish or reconcile work in progress, upgrade and check storage, permissions, integrations and local control. Revert software only when the data remains compatible and the version is still trusted. Otherwise enter guided recovery. Keep [revocations and deleted data protected](data.md#decision-record). Never revive old approvals, replay commands or start a second controller.

## Distribution

### 7. Where should people get Aurora?

**A · Direct desktop and hub downloads, official mobile stores.** Offer signed Windows, macOS and Linux packages, with [notarization for direct Mac distribution](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution). Target the App Store and Google Play for mobile clients. Ship the browser interface with the hub or paired desktop. Bundle installed app code independently so a hub operator cannot replace a personal client's trusted interface.

**B · Add more channels at launch.** Desktop stores, Linux repositories and independent Android packages can improve reach. Each needs clear ownership of signing, updates, support and migration. Avoid two updaters managing the same installation. Review [Apple's app rules](https://developer.apple.com/app-store/review/guidelines/#software-requirements) and [Google Play's update rules](https://support.google.com/googleplay/android-developer/answer/16559646) before choosing how to package optional features.

### 8. When should a platform be listed as supported?

**A · Test privately, then release each platform when ready.** Start with Windows and Linux hosts, a browser on a second device and a physical phone. Test both iOS and Android early to catch mobile constraints. Publish a feature table by platform separating personal use, hosting, voice, radios and background operation. Keep preview builds opt-in and separate from a working household.

**B · Wait for a coordinated launch across all target platforms.** A single announcement is simpler. A delay in store review, hardware testing or recovery on one platform holds back every other platform. Keep the same feature and security checks in either case. Preserve the full existing feature list as a rebuild goal.

## Decision record

| Decision | Starting direction | Later scope and constraints |
| --- | --- | --- |
| 1 · Installer | A. Small personal app with an optional signed hub download or verified offline import. | Consider a complete offline bundle. Keep personal app, service and data removal independent. |
| 2 · Hosting | A. Guided desktop setup and standalone native service. Test Windows and one Linux distribution first, including a headless server. | Validate macOS hosting separately. Plan for containers and network storage appliances after discovery, radio access, recovery and upgrades pass. |
| 3 · Away access | A. Guide one private network setup, support alternatives and test over cellular. Require an enrolled app and a separate grant per hub, member and device. | Plan for integrated connectivity. Review relay operation, costs and metadata first. No automatic public fallback. |
| 4 · Browser access | A. Keep ordinary browser sessions local. Guide households through trusted HTTPS setup and renewal on other devices. | Investigate optional managed addresses early. Remote browser use still needs verifiable device approval. |
| 5 · Updates | A. Offer separate opt-in checks for each app and hub, explicit or scheduled installation, verified offline packages and store-managed mobile updates. | Offer optional unattended security fixes after testing interrupted installs and recovery. Keep major changes subject to review. |
| 6 · Compatibility | A. Support current and previous major protocol versions, negotiate features per hub and publish upgrade paths. | Design for a possible long-term support edition. No patch duration has been promised. |
| 7 · Distribution | A. Signed desktop and server downloads, official mobile stores, browser assets served by a hub or paired desktop. | Add distribution channels according to demand. Retain independent desktop packages and one update mechanism per installation. |
| 8 · Rollout | A. Test privately and release platforms individually when ready. Test physical Android and iOS devices early. | Keep preview builds separate, publish feature coverage and preserve the full rebuild goal across supported targets. |

## What Aurora would operate

**Minimum.** Maintain protected release signing, a place to publish downloadable files, release notes, security advisories and signed version information, plus a private way to report vulnerabilities. Existing file hosting can serve these. Clients fetch updates when allowed. No account directory, household database, command relay or always-on update API is required.

**Ongoing work.** Separate building from release approval. Keep the backup keys for release signing offline. Refresh signed release information before expiry even when no software changes. [The Update Framework](https://theupdateframework.io/docs/metadata/) describes this process and its [security goals](https://theupdateframework.io/docs/security/). The candidate [Tauri desktop updater](https://v2.tauri.app/plugin/updater/) supports static files and requires package signatures. Evaluate freshness, key recovery and hub upgrades separately.

**Privacy.** Do not send account, installation or household identifiers to the download host. It can still observe network addresses, requested files and timing. Disable Aurora's external checks in device-only and home-network-only modes. Test traffic during setup, idle time, upgrades and failures. Distinguish operating system, store and third-party traffic from Aurora's own checks. Keep live and missed events initially. Background push, managed addresses and remote relays each need a separate operating decision.

## Before the first household trial

1. Install on a fresh computer without an Aurora account. Add a hub, close the app, reboot, disconnect the internet and control a local lamp. Remove the app and verify the hub and data survive.
2. Open the web app on another device without a certificate warning. Test renewal failure. Use cellular access for one home and local-only permission for another. Revoke the phone mid-session and confirm that neither home receives a delayed command.
3. Interrupt a hub update, try an altered package, test a signing key change and verify recovery with a phone one version behind. Confirm no permission changes, duplicate actions or lost data.
4. Document the supported versions, patch process, contact for security reports and response to a compromised release. Review privacy and safety claims against the actual installation. Use the [NIST consumer IoT baseline](https://csrc.nist.gov/pubs/ir/8425/final) to review the whole system.
