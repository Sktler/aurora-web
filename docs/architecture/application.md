# Aurora application and server architecture

**Accepted direction · December 2026**

**Operating model.** Each installed app is a complete personal client. A household can add one always-on hub to run shared services. A computer can run both. Closing the personal app leaves the household service running. Joining another household adds a separate connection.

Read the [trust decisions](trust.md#decision-record), [overview](overview.md) and [decision record](#decision-record) together. The starting behavior and later options have different release expectations.

## Browser, household devices and hub size

### 1. What should someone be able to do with only a browser?

**A · Selected.** Offer the household web app from the hub. Also let a person with no hub open a paired web view from their own running desktop app. Keep today's Phone Link uses, including chat, status, supported settings and music. A visitor with only a browser and no reachable Aurora installation gets no live service under this option.

**B.** Also publish a standalone web app that opens without a hub or running PC. Define its useful first tasks, such as writing drafts, editing companion preferences or using supported in-browser models. This adds a third storage environment, an origin the user must trust and a way to move data to the installed app. A static site could be hosted without a central account service.

**Why it matters.** A dashboard for a reachable server and a standalone browser client need different storage and offline behavior. In either design, the hub website cannot receive personal sync keys. A trusted HTTPS setup on a second device is an early feasibility test. [Browser microphone access requires a secure context](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia).

### 2. Can a household set up its first light before installing an Aurora hub?

**A · Selected.** A standalone app can use an existing Home Assistant, Hubitat or SmartThings installation with the person's own credentials. Direct pairing of new household equipment, shared permissions and unattended home routines belong to an Aurora hub. The desktop app can install that service on the same machine.

**B · Planned extension.** Also allow a phone or desktop to become the first direct controller of a new compatible light. This simplifies a one-device trial. We would need a way to move control to the hub, reconcile duplicates and explain which actions stop when that phone leaves. A device may need to be paired again.

**Why it matters.** A guest's app must never fall back to a separate controller when a hub denies a command or goes offline. Independent credentials in a vendor's app may still grant access outside Aurora. When moving an integration to a hub, explicitly identify who owns it, verify the replacement and retire the old Aurora route with permission.

### 3. What should the smallest supported hub handle?

**A · Selected.** Target an inexpensive always-on computer for accounts, device control, schedules, the dashboard and encrypted storage. Test a small local voice vocabulary on that class of hardware. Offer full speech recognition and larger AI models on capable hardware. A separate home computer can optionally supply that processing.

**B.** Set a higher hardware minimum so natural speech and a specified local model must work on every supported hub. This gives a more consistent experience and narrows the range of machines people can reuse.

**Why it matters.** Agree on a task before choosing hardware. Time a spoken lamp command while a routine runs and a phone syncs. Measure delay, memory, recovery after reboot and behavior if AI stops. [Home Assistant's local speech examples](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) illustrate the difference between a limited command vocabulary and general dictation. Aurora's minimum requirements remain untested.

## Connections, voice and AI

| Decision | A · Starting approach | B · Additional capability |
| --- | --- | --- |
| 4 · Can the phone reach a PC after its window closes? | A separately paired phone can reach the PC while the desktop app is running, including an optional background mode after closing the window. Exit, sign-out and sleep end personal availability. | Install a separate personal background service for selected actions without a signed-in user. This needs its own credentials, startup policy and very narrow grants. A household hub never becomes a PC administrator. |
| 5 · What leaves a room microphone? | Local wake detection or push-to-talk, followed by an encrypted command stream to a paired transcriber. | On-device recognition sends a protected transcript or action. Select the best supported path per device. |
| 6 · Whose AI handles a personal request? | An installed app uses its selected per-companion provider or supported local model. The hub has a separate optional household assistant, credentials and spending limits. Ordinary home commands work without generative AI. | Also offer the hub or a paired computer as a personal inference service. This permits a phone to use a larger model, but that computer sees the submitted text. Require a visible destination and an explicit choice of shared context. |
| 7 · How easy must access from away be? | Support a household-configured private connection such as a VPN. Keep local setup and per-device remote grants. No Aurora relay or public hub port required. | Offer integrated remote setup across typical home routers. Someone must operate or contract for connection coordination and relay fallback when a direct path fails. Review costs and metadata exposure first. |
| 8 · Must alerts reach a sleeping phone? | Show live events in connected apps and a missed-event summary on return. Continue routines at home. Never send time-expired approval prompts or rely on a phone for a safety interlock. | Add opt-in background push. Budget for platform delivery services, protected sender credentials and a sender service or supported external provider. Send a generic alert, then fetch details after authentication. Delivery can be delayed. |

## Decision record

| Decision | Starting direction | Later scope |
| --- | --- | --- |
| 1 · Browser | A. Use the household hub or a paired running PC. | An independent website remains an alternative. |
| 2 · First light | A. Allow existing integrations. Direct pairing and unattended household routines start on the hub. | Plan for B. A compatible personal device can eventually pair equipment directly and transfer it to a hub. |
| 3 · Hub size | A. Target a lightweight always-on host. | Delegate heavier speech and AI work to capable devices. Benchmark before naming minimum hardware. |
| 4 · PC availability | A. Optional background operation while signed in. | A separate personal system service is outside the starting scope. |
| 5 · Room audio | Support both on-device transcription and [secure streaming](#room-audio-and-speaker-compatibility). Default to an authenticated, encrypted local stream after activation. | Defer legacy support for separate review. No automatic downgrade to plaintext. |
| 6 · Personal AI | Design for both personal providers and optional shared processing. | Explicitly authorize the processing device and shared context. Household membership never grants access to private history. |
| 7 · Access from away | A. Support an existing private network with separate remote permission. | Leave room for optional integrated connectivity. |
| 8 · Phone alerts | A. Live and missed events initially. | Plan for optional background push. |

## What runs where

| Component | Runs here | If it stops |
| --- | --- | --- |
| Installed desktop or mobile app | Local profile, private history, provider selection, personal keys, encrypted sync, personal approvals and permitted device features. Desktop can offer paired access. | Other personal devices continue independently. Shared routines remain on the home hub. |
| Browser | Shared interface, short-lived session for one origin, ordinary controls and results from the selected host. | No effect on schedules or paired devices. No privileged access to the native app. |
| Household hub | Membership, device enrollment, remote grants, household policy, integrations, confirmed device state, events, routines, shared web app and optional recovery mail. | Its dashboard and new shared commands stop. Personal features and independent physical switches remain. No client silently takes over. |
| Chosen sync hub | Storage of encrypted records and transfer between authorized personal apps. This can be a different hub from the selected household. | Edits stay local. Resume after access and version checks. Never send data to a different hub as a fallback. |
| Room device | Local wake detection or push-to-talk, mute, visible listening status, short command capture and permitted playback under a limited identity. | Other endpoints and manual controls remain. Use a phone for foreground voice input. |
| Optional speech or model process | Converts permitted requests to text, speech or proposed actions. It has no general permission to operate the home. | Basic app controls and scheduled actions continue. Never switch to a cloud service without prior permission. |

For always-on voice, test a powered room device with a physical mute control. A phone works as a foreground controller. [Apple's limits on continuous background tasks](https://developer.apple.com/forums/thread/685525) and [Android's microphone restrictions](https://developer.android.com/develop/background-work/services/fgs/restrictions-bg-start) make unattended phone operation a separate platform test.

Use one shared interface and a shared library for request formats, validation, provider contracts and policy rules. The app and hub each run their own copy of that logic with separate data, credentials and privileges. Begin with one modular hub service that can start at boot. Isolate heavy or privileged integrations where failure or access warrants it. There is no need to deploy a service per feature.

## Room audio and speaker compatibility

**Decision 5 · Selected.** Support both on-device transcription and secure network transcription. By default, wait for a local wake word or button press, then send only the command over an authenticated, encrypted local connection to the selected transcriber. Retain no room audio or transcripts by default. A speaker that cannot expose its microphone needs a different integration.

| What the device supports | How Aurora could use it |
| --- | --- |
| Microphone, local wake word and secure streaming | Pair it as a room device. The chosen hub or PC transcribes the short command. No language model is required on the speaker. |
| Microphone and secure streaming, limited processing | Use a physical push-to-talk button. Release, mute or timeout ends capture. Never send an always-on feed just to move wake detection elsewhere. |
| On-device speech recognition | Send a permitted action or transcript over a protected connection. Written commands can reveal private information too. |
| Only the manufacturer's assistant integration | Where supported, accept narrowly scoped commands from the vendor. The vendor may process speech in its cloud. Label this separately and disable it in a local-only home. |
| Playback only, or no secure microphone path | Use supported playback with a nearby paired microphone, or plug a microphone into a trusted computer. Do not expose private replies on shared speakers. |

**Compatibility evidence.** Standard [Alexa skill handlers](https://developer.amazon.com/en-US/docs/alexa/custom-skills/handle-requests-sent-by-alexa.html) and [Google Home local fulfillment](https://developers.home.google.com/local-home/overview) receive interpreted requests. Those integrations do not give Aurora a general microphone stream or its own wake word on the speaker. Google also describes cloud processing before local fulfillment. [ESPHome](https://esphome.io/components/voice_assistant/) demonstrates microphone streaming to Home Assistant with [local wake detection](https://esphome.io/components/micro_wake_word/). Use it as a prototype candidate. Verify each model, firmware and actual audio transport before listing it as supported. [API encryption](https://esphome.io/components/api/) alone does not establish protection of a separate media stream.

### Proposed audio path

1. At setup, show which room device will send speech and which computer will hear it. Pair both, give each a revocable identity and let the household explicitly select the transcriber. In local mode use an approved home-network route only.
2. A wake word or button activates the listening indicator. Send only the bounded utterance directly to the selected transcriber. For Aurora-controlled devices, test [mutual TLS](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html) so each side verifies the other. Protect replies too. A hub that only coordinates the connection needs no audio. If a bridge decodes audio, disclose it as another trusted recipient.
3. The transcriber necessarily processes intelligible speech. Its operator could inspect it. Prefer sending just the requested action to the hub when possible. Preserve the authenticated room identity. Anyone in earshot can trigger a room request. Treat voice as unverified and apply the household's permitted room actions. Never inherit the transcriber's privileges.
4. Stop on mute, revocation, timeout, failed authentication or disconnect. Discard transient buffers and indicate unavailability. Never queue speech or silently switch to another computer, the cloud or unencrypted transport.

### Older hardware

Unencrypted local audio is technically possible only when the device already exposes a stream. A local network limits routing. It cannot authenticate the receiver or guarantee confidentiality against other systems on the path. See [NIST SP 800-207](https://nvlpubs.nist.gov/nistpubs/specialpublications/NIST.SP.800-207.pdf).

**Legacy support deferred.** Keep network audio encrypted in the first release. A directly attached microphone or a dedicated adapter can handle older hardware. Encryption starts at the adapter. Any unprotected hop before it remains exposed. A future exception would require separate review. Never switch to plaintext automatically.

**Prototype checks.** Use synthetic speech and a test lamp. Confirm there is no microphone traffic before activation, after mute or to the wrong recipient. Inspect the actual media path and return audio, exercise invalid and revoked devices, disconnect the internet and stop the transcriber. Check for residual audio and transcript text in diagnostics. Test that a recording cannot grant access to a private profile or unlock a door.

**Existing behavior to revisit.** The Windows [voice service](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/VoiceService.cs#L625) keeps up to 50 recent transcripts in memory and includes recognized text in debug output. The [voice pipeline tests](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/VoicePipelineTests.cs#L19) expect transcript diagnostics. Preserve useful troubleshooting with content-free events by default. At revision `911e20c`, the Release build and 40 focused voice, permission and speaker tests passed. No physical speaker or new network audio path was tested.

## How requests travel

**Personal.** The app reads private data locally and calls only the selected provider with permitted content. To pause music on a paired PC, the phone contacts the PC directly over an approved local connection. The PC verifies the paired person, checks the exact action and applies its own permissions. A hub membership grants no PC access.

**Household.** The browser, installed app or room endpoint sends a specific request to one verified hub. A request to set the kitchen light to 40% names the home, light and target brightness. The hub derives the actor from the session, checks membership, device and current rules, then contacts the integration. The other household never sees the request. A provider or AI model may propose an action but cannot authorize it.

**Private sync.** The personal app encrypts selected changes locally and contacts the chosen storage hub. Switching the active household never changes the sync destination. Only an authorized personal client can decrypt the records. Household search, voice and AI have no general access.

**When both services share a PC.** Personal actions still go through the personal app, and household actions through the hub service. Use separate operating-system permissions, data directories and secret stores. A user signing out must not stop the household service. A sleeping computer pauses both. An administrator of the underlying machine may still be able to inspect an unlocked endpoint.

### Proposed engineering defaults

1. Use opt-in discovery on the local network with an address or QR alternative. Verify the intended host, issue short-lived sessions and negotiate supported capabilities. Discovery and a private network provide no authority. Keep [personal pairing](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/docs/android-connector-protocol.md) separate from household enrollment.
2. Use a versioned HTTPS API for commands, state queries and sync. Use a secure WebSocket for live state changes and approvals while connected. Authenticate the session, validate browser origins and check authorization for each operation and subscription. Close affected connections on revocation. Keep media streams and large transfers off the control channel. See [OWASP WebSocket guidance](https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html).
3. Bind a unique request ID to the caller, intended host, exact action and expiry. Distinguish denied, pending approval, accepted, confirmed, failed and unknown outcomes. Recheck at execution. If the connection drops after a command, look up its result or read the device state. Never assume a timeout means nothing happened. [HTTP retry guidance](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) applies.
4. Upon reconnect, fetch current permissions and a fresh state or missed events from the last known version. Show cached states as stale. Sync personal data separately. Never replay physical actions, transfer pending approvals between hubs or run missed routines in a burst after reboot.
5. Remote use follows the same checks plus the remote grant. [Home Assistant documents the private network approach](https://www.home-assistant.io/docs/configuration/remote/). Background delivery is a separate decision. [Apple push notifications](https://developer.apple.com/documentation/usernotifications/setting-up-a-remote-notification-server) and [Firebase Cloud Messaging](https://firebase.google.com/docs/cloud-messaging/fcm-architecture) involve platform infrastructure. Never put Aurora-wide sending credentials on user-operated hubs.

## First end-to-end test

Use one PC running the app and hub as separate processes, a phone, a browser on another computer, a test lamp and a second simulated household with the same lamp name. Add a second personal client to test sync.

| Test | Expected behavior |
| --- | --- |
| Start without a hub | Personal profiles, history and permitted local features work. Pair the phone with the PC, test chat and music, then revoke it. |
| Install and claim the hub | Use the browser on the second machine without bypassing a certificate warning. Confirm the selected lamp changed and that the other household was untouched. |
| Exit the personal app, then sign out | The phone loses its personal PC connection. The hub runs a scheduled lamp action and the dashboard receives the result. |
| Disconnect internet, then stop the hub | A local lamp works without internet while the hub runs. Once stopped, no new household command executes. Personal features remain available. |
| Drop the reply after acting | Recover the observed state or show an unknown outcome. The operation is never blindly repeated. |
| Switch homes during approval or remove the requesting device | Reject a mismatched or revoked request. Verify no private context crosses households. |
| Inspect a sync operation | Synthetic private text stays out of the hub's files, logs, household AI and event feed. Verify offline changes survive and a revoked reader cannot access subsequent updates. |
