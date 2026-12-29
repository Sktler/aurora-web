# Aurora product scope and first preview

**Accepted December 28, 2026 · Clean rebuild**

Offer a useful personal companion on a phone or computer. Start a conversation, manage a reminder or work with a document. Add household control only when requested. In the longer term, explore whether Aurora can become the user's chosen OS assistant on platforms that permit it.

All eight starting recommendations and accompanying suggestions were accepted, with the refinements in the [decision record](#decision-record). The alternatives below explain the trade-offs. The [feature inventory](features.md) links to grouped issues. The [three milestones](https://github.com/Sktler/aurora-web/milestones) have no committed dates.

## Scope already agreed

- Preserve the [existing Windows user outcomes](../architecture/overview.md) across the rebuild. Check each against code, tests and real use. Track the platform where it works, whether a paired device is needed and any gaps. Retain the desktop app as a reference until each outcome is demonstrated or explicitly reconsidered.
- Keep personal use independent, support multiple separately authorized homes and preserve optional encrypted sync through a chosen hub. A private preview may exercise only part of that design. Permissions, privacy and accurate status apply to every feature shown.
- The [three latest decisions](../architecture/overview.md#planning-readiness) separate cancelling a task, stopping a device and pausing one household. Start with single-hub routines and reviewed integrations. Plan for cross-hub rules and public extensions later.
- Follow the [deployment decisions](../architecture/deployment.md#decision-record). Test mobile platforms early, include the browser and validate each platform before release.

## Who Aurora serves

### 1. Whose first experience matters most?

**A · Someone starting with a phone or computer.** Let them get value before they own any smart equipment. Offer a visible path to join or host a home without making them learn what a server is. A second household member should be able to join without setting up the server again.

**B · A household already running smart devices.** Start with connecting an existing controller or adding the first light. Lead with rooms and frequent controls. Personal use remains available on its own.

**What changes.** This sets the first screen, the onboarding test and which use case leads the first demonstration. Both paths should be easy to find.

### 2. How should people meet the companions?

**A · Start with Aurora and let people open specialists directly.** Show a single place to ask, plus named shortcuts to Scout, Nova, Sift and Home. Keep the current companion, profile and home visible. Ask before sharing a question or context with a different companion. Preserve renamed companions and individual model and tool choices.

**B · Start with the companion dashboard.** Present the specialists side by side so users choose who to work with before entering a request. This makes specialization easy to discover but asks a newcomer to understand five roles.

Keep both views accessible. Compare how quickly a new user can ask a question and how reliably they recognize which companion will receive a private document. The [current defaults](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/ViewModels/DashboardViewModel.cs#L295) and the proposed [custom companion builder](https://github.com/Sktler/Aurora-os/issues/110) are separate pieces of scope.

## Personal features

### 3. Which daily task should work first?

**Baseline conversation.** A person can talk to Aurora without starting a task or configuring a home. Make model and service choice visible. Support switching between local processing, provider accounts and supported subscription services while keeping the companion and local history. Ordinary controls still work without an available model.

**A · Capture a task and follow through.** “Remind me to put the bins out on Thursday at 7.” Resolve morning or evening, show the schedule, save it on the device and let the person view, change, complete or cancel it. Provide controls that work without a model, provider key or hub. Show which device will alert them. Test delivery after restart and show missed reminders when delivery was unavailable.

**B · Answer a research question and pick it up tomorrow.** Ask Scout to compare two sources, preserve the evidence with the answer and reopen it later. This tests the value of search and organized history. Online research requires permission and working sources.

The [Add reminder shortcut](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/MainWindow.xaml.cs#L335) pre-fills a prompt. Scheduling and delivery are new work under [#142](https://github.com/Sktler/Aurora-os/issues/142). One working reminder would demonstrate part of that issue. Recurrence and the remaining acceptance checks still need coverage. Broader research is described in [#154](https://github.com/Sktler/Aurora-os/issues/154).

### 4. How much new productivity work should the preview include?

**A · Finish one document task.** Let someone choose a supported text file, ask Sift for a summary and review an editable draft. Keep access limited to the chosen file. Show the original and proposed change, let the user save a separate copy and verify that declining leaves the original untouched. Require an eligible model for summarization.

**B · Also finish a connected task.** For example, find a message, draft a response, confirm the recipient and send through one supported account. This tests a more complete daily workflow and adds account permissions, delivery checks and recovery after a lost connection.

Keep existing file and account features in the preservation inventory. Treat [email operations](https://github.com/Sktler/Aurora-os/issues/124), [calendar scheduling](https://github.com/Sktler/Aurora-os/issues/125) and [folder indexing](https://github.com/Sktler/Aurora-os/issues/131) as distinct additions. Signing in alone does not demonstrate any of them.

## Home and device features

### 5. What should replacing a smart speaker mean in the first preview?

**A · Make one room genuinely useful.** Control a compatible light by app, button and a short voice command. Let a motion sensor trigger a routine. Show confirmed state, respect a manual adjustment and test the household pause. Repeat with the internet disconnected. Test that Aurora's spoken response cannot start a second request. Keep a keyboard or touch path for each ordinary control.

**B · Also make two rooms work together.** Add room-specific voice targeting, speaker groups, announcements or coordinated media. This tests family use earlier but adds room selection, audio conflicts and the possibility of private speech playing in the wrong place.

Start with the [agreed equipment and test cases](../architecture/iot.md#first-working-demonstration). A real light is required to claim physical control. Identify simulations explicitly. Use a simulated lock for denied requests. Keep [unintended voice activation](https://github.com/Sktler/Aurora-os/issues/279) as a regression test.

### 6. What should a second device add first?

**A · Control the same home.** Pair an installed phone locally. Use a second-device browser with ordinary household permissions. Change a light, revoke the phone and test its next request. Switch between two hubs with identically named lights and verify that a delayed reply stays with the original home. Test one approved away connection separately.

**B · Also continue private work across devices in this preview.** Start a conversation on a PC, authorize a phone, resume the chat there and remove the phone as a reader. Test offline edits, deletion, recovery and the storage hub's inability to read the content. Keep the browser outside this personal sync group.

Encrypted sync is already in the rebuild. This choice determines when it becomes a preview requirement. Prototype it with synthetic records early in either case. Track [device pairing](https://github.com/Sktler/Aurora-os/issues/27), [backup](https://github.com/Sktler/Aurora-os/issues/157) and [personal sync](https://github.com/Sktler/Aurora-os/issues/158) independently.

## Release boundaries

### 7. What happens to the Windows demo?

**Closed scope decision.** Start fresh in aurora-web. Retain the Windows repository as read-only reference for this work. No legacy issue resolution, demo packaging, distribution or migration project is required. Test unintended voice activation in the new implementation.

### 8. What evidence earns the first private preview?

**A · A few complete workflows across personal and home use.** Require the selected personal task, actual companion chat, one permitted and one denied home action, a second device and a recovery test. Include a new user setup with no Aurora account. Give the preview a clear list of supported platforms and functions. Keep the full inventory for later releases.

**B · Wait for broader Windows coverage before calling it a preview.** Require the existing daily-use desktop experience, including media, voice, specialized tools, window controls and history organization, alongside the new home experience. This makes the build more suitable for replacing the current app but delays feedback on the core product.

The first preview is private. Before real household trials review privacy and misuse scenarios, restoration, hardware behavior, update recovery and accessibility. Before declaring feature completeness demonstrate retained outcomes on their intended platforms and resolve exceptions explicitly.

## Decision record

| Decision | Accepted starting direction | Later scope or limit |
| --- | --- | --- |
| 1 · First audience | A. Personal assistant first. Join or create a home when ready. | Explore becoming the user's chosen OS assistant through supported platform interfaces. Keep ordinary app use independent. |
| 2 · Starting screen | A. Start with Aurora and offer direct access to Scout, Nova, Sift and Home. | Retain the dashboard option, individual personalities, model choices and memory boundaries. Ask before handing off context. |
| 3 · Everyday usefulness | A. Basic conversational companionship plus local tasks, reminders, timers and a daily overview. | Switch models, provider accounts or compatible subscription services. Expand research and knowledge management later. |
| 4 · Productivity | A. Start with selected files, summaries, review and verified copies. | Expand into connected email, calendars, cloud documents and other productivity services. |
| 5 · Smart speaker experience | A. Make one real room work reliably offline, with voice, physical controls, scenes, routines and safeguards. | Expand into multiroom audio, announcements and coordination. |
| 6 · Second device | A. Shared household control and independent permission checks first. | Prototype private encrypted sync early and deliver personal continuity in the full rebuild. |
| 7 · Existing demo | Reference only. No old issue work or completed demo build. | Preserve outcomes and tests. Keep development data in place. |
| 8 · Preview threshold | A. Try a few complete workflows privately before full parity. | Separate feature-complete replacement from public release. No implementation or date is implied by the inventory. |

## How to evaluate the private preview

| Try this | What counts as working |
| --- | --- |
| Start without a hub, model or provider key | Create a reminder using ordinary controls, restart, change the time and observe one alert on a supported device. Cancel a second reminder and observe no alert. |
| Talk to a companion, switch the model and take it offline | Test follow-up, cancellation, history and an explicit destination change. Show eligibility for a subscription connection. On failure retain local tasks and never silently send private information elsewhere. |
| Give Sift one test document | Check the summary against known content, reject a proposed change and confirm an unrelated file remains inaccessible. |
| Disconnect the internet during a home routine | Confirm a real local light changes once. Pause before the next step, reboot and verify the pause remains. A disconnected phone must show an unconfirmed hub pause. |
| Revoke a phone, switch homes and restore an old backup | Neither the phone nor the old backup regains access. A delayed command or response never moves to another home. |
| Use the app without speech or a mouse | Complete setup, approve or decline a request, and reach all three stop controls with clear focus and labels. Track [accessibility work](https://github.com/Sktler/Aurora-os/issues/120) alongside each feature. |
