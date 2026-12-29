# Feature inventory

**December 28, 2026 · 26 groups · 177 checks**

Each row names an outcome, where it runs and evidence to collect. The linked [GitHub issues](https://github.com/Sktler/aurora-web/issues) own ongoing changes and results. The [project board](https://github.com/users/Sktler/projects/3) tracks the groups. A milestone identifies when a check should be demonstrated. Privacy, accessibility, recovery and permission checks apply as soon as each capability exists.

**Reading the rows.** Keep means preserve an existing Windows user outcome on supported targets. Gap means confirm or repair a partial path. Core means agreed functionality to deliver in the rebuild, even when the old app has related pieces. Plan describes a later option. Explore requires feasibility or product review. These labels convey intent. No row certifies a working implementation.

**Surfaces.** App means the independently installed personal client. Desktop and Mobile narrow it to supported devices. Web runs from a hub or a paired desktop. A Room is a limited microphone or speaker endpoint. A request may start on a phone and still require a trusted PC or hub to execute it.

| Stage | Groups | Checks | Main question |
| --- | ---: | ---: | --- |
| [Private preview](https://github.com/Sktler/aurora-web/milestone/1) | 8 | 56 | Can two people try meaningful workflows safely? |
| [Feature-complete replacement](https://github.com/Sktler/aurora-web/milestone/2) | 9 | 66 | Does every retained outcome have a working home? |
| [Public release](https://github.com/Sktler/aurora-web/milestone/3) | 3 | 18 | Are supported configurations ready for other households? |
| [Unscheduled](https://github.com/users/Sktler/projects/3/views/5) | 6 | 37 | Which extensions merit their own design and commitment? |

[Scope decisions](scope.md#decision-record) · [Architecture](../architecture/overview.md) · [Legacy references and exclusions](reference.md)

## Find a group

| Issue | Phase | Demonstrate by | Related groups |
| --- | --- | --- | --- |
| [START · Start a private profile on a phone or computer](https://github.com/Sktler/aurora-web/issues/1) | Foundation | Private preview | — |
| [TALK · Hold a conversation and choose the model or service](https://github.com/Sktler/aurora-web/issues/2) | Companions | Private preview | [START](#start) |
| [STOP · Apply permissions and three separate stop controls](https://github.com/Sktler/aurora-web/issues/3) | Foundation | Private preview | [START](#start) |
| [PLAN · Make tasks, reminders and timers work without a model](https://github.com/Sktler/aurora-web/issues/4) | Productivity | Private preview | [START](#start), [STOP](#stop) |
| [SIFT · Review a document and save an approved copy](https://github.com/Sktler/aurora-web/issues/5) | Productivity | Private preview | [TALK](#talk), [STOP](#stop) |
| [LINK · Install a hub, join two homes and revoke a phone](https://github.com/Sktler/aurora-web/issues/6) | Foundation | Private preview | [START](#start), [STOP](#stop) |
| [ROOM · Control a real room offline and confirm results](https://github.com/Sktler/aurora-web/issues/7) | Automation | Private preview | [LINK](#link), [STOP](#stop) |
| [VOICE · Speak a command without triggering a second one](https://github.com/Sktler/aurora-web/issues/8) | Multimodal | Private preview | [ROOM](#room), [TALK](#talk) |
| [DESK · Preserve the dashboard, settings and desktop companion](https://github.com/Sktler/aurora-web/issues/9) | Foundation | Feature-complete replacement | [START](#start), [TALK](#talk) |
| [MEMORY · Organize chats and control what companions remember](https://github.com/Sktler/aurora-web/issues/10) | Companions | Feature-complete replacement | [TALK](#talk) |
| [ENGINE · Retain AI provider choices, usage controls and image generation](https://github.com/Sktler/aurora-web/issues/11) | Companions | Feature-complete replacement | [TALK](#talk), [STOP](#stop) |
| [DEVICE · Preserve approved computer controls and external tools](https://github.com/Sktler/aurora-web/issues/12) | Productivity | Feature-complete replacement | [STOP](#stop), [SIFT](#sift) |
| [MEDIA · Restore speech, camera, media, weather and search integrations](https://github.com/Sktler/aurora-web/issues/13) | Multimodal | Feature-complete replacement | [VOICE](#voice), [DEVICE](#device) |
| [PEER · Keep phone access, independent apps and device pairing](https://github.com/Sktler/aurora-web/issues/14) | Ecosystem | Feature-complete replacement | [LINK](#link), [STOP](#stop) |
| [HOUSE · Complete household integrations and routine management](https://github.com/Sktler/aurora-web/issues/15) | Automation | Feature-complete replacement | [ROOM](#room), [LINK](#link) |
| [RECOVER · Protect credentials and recover access without restoring old authority](https://github.com/Sktler/aurora-web/issues/16) | Foundation | Feature-complete replacement | [START](#start), [STOP](#stop), [LINK](#link) |
| [SYNC · Back up, restore and sync selected private data](https://github.com/Sktler/aurora-web/issues/17) | Foundation | Feature-complete replacement | [RECOVER](#recover), [MEMORY](#memory) |
| [SHIP · Verify installers, signed updates and recovery across platforms](https://github.com/Sktler/aurora-web/issues/18) | Ecosystem | Public release | [LINK](#link), [RECOVER](#recover), [SYNC](#sync) |
| [QUALITY · Validate accessibility, platform coverage and replacement readiness](https://github.com/Sktler/aurora-web/issues/19) | Foundation | Public release | [DESK](#desk), [PEER](#peer), [MEDIA](#media), [HOUSE](#house) |
| [REVIEW · Review privacy, misuse and household readiness before wider trials](https://github.com/Sktler/aurora-web/issues/20) | Foundation | Public release | [STOP](#stop), [SYNC](#sync), [ROOM](#room) |
| [ASSIST · Explore richer companion workflows and model selection](https://github.com/Sktler/aurora-web/issues/21) | Companions | Unscheduled | [MEMORY](#memory), [ENGINE](#engine) |
| [WORK · Expand research, editing and connected productivity](https://github.com/Sktler/aurora-web/issues/22) | Productivity | Unscheduled | [SIFT](#sift), [PLAN](#plan) |
| [ROOMS · Expand rooms, equipment and cross-home routines](https://github.com/Sktler/aurora-web/issues/23) | Automation | Unscheduled | [HOUSE](#house), [VOICE](#voice) |
| [SENSE · Explore voice, vision and multimodal conversations](https://github.com/Sktler/aurora-web/issues/24) | Multimodal | Unscheduled | [MEDIA](#media), [VOICE](#voice) |
| [EXTEND · Design a public extension system and optional hosting services](https://github.com/Sktler/aurora-web/issues/25) | Ecosystem | Unscheduled | [DEVICE](#device), [SHIP](#ship) |
| [OS · Explore Aurora as an optional operating system assistant](https://github.com/Sktler/aurora-web/issues/26) | Ecosystem | Unscheduled | [DEVICE](#device), [DESK](#desk) |

## Private preview

### START

[Start a private profile on a phone or computer](https://github.com/Sktler/aurora-web/issues/1) · A newcomer can use Aurora alone before choosing an AI provider or joining a home. Test with synthetic profiles on a shared device.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| START-01 | Keep | App | First run and return | Choose a language and name, skip integrations and reopen the same profile. Missing devices or credentials never block setup. |
| START-02 | Keep | App | Profile management | Create, select, explicitly save and delete profiles with confirmation. Change the greeting and verify another profile remains untouched. |
| START-03 | Core | App | Shared device privacy | Support device unlock on a personal device and separate unlock on shared devices. Switch profiles during a reply and verify the original history and audience. |
| START-04 | Core | App + hub | Connection choices | Offer device-only, home network and individually enabled online services. Inspect idle and failed requests for unintended traffic. |
| START-05 | Core | App | Permission onboarding | Ask when needed, explain a denial, show how to restore access and keep unrelated functions usable. |
| START-06 | Core | App + web | Accessible first steps | Finish sign-in, navigation and cancellation by keyboard or touch, including with speech disabled and at enlarged text sizes. |

### TALK

[Hold a conversation and choose the model or service](https://github.com/Sktler/aurora-web/issues/2) · Make a basic conversational companion useful from the first preview. Keep companion identity independent of the model or billing arrangement.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| TALK-01 | Keep | App | Natural conversation | Exchange several messages, ask a follow-up, cancel a reply and reopen the conversation. Verify a useful reply with a working model. |
| TALK-02 | Keep | App | Five companions | Start with Aurora. Open Scout, Nova, Sift or Home directly. Preserve names, distinct roles and private histories across restarts. |
| TALK-03 | Core | App | Consent to hand off | Preview the specific context before a specialist receives it. Decline and verify nothing moved. |
| TALK-04 | Keep | App | Per-companion model choice | Show the active provider, model and processing device. Switch one companion while another keeps its settings and history. |
| TALK-05 | Core | App | Interchangeable connections | Demonstrate a supported local model and a user-managed remote service. Let people swap providers, models or a supported subscription connection through the same selector. Show which plans qualify and when separate API credentials are required. |
| TALK-06 | Core | App | Local conversation setup | On one capable computer guide model selection or connection, disclose source, license and size, test offline and allow removal. Do not require a large download. |
| TALK-07 | Core | App | Unavailable model | Disconnect the chosen model. Retain history, tasks and supported commands. Offer an explicit alternative without silent cloud fallback or replay. |
| TALK-08 | Core | App | Disclosure before sending | Offer message-only mode, preview destination and added memories, files or tool results, and test a refused upload. Selecting a model never grants other services access. |

### STOP

[Apply permissions and three separate stop controls](https://github.com/Sktler/aurora-web/issues/3) · Make every entry point respect the same authority. Exercise hub-dependent checks with the home groups before preview sign-off.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| STOP-01 | Keep | App + hub | Tool and resource grants | Combine companion, member, device and resource permissions. Test deny, once, session, persistent where eligible, expiry and immediate revocation. |
| STOP-02 | Core | App + hub | Consequential actions | Preview actor, destination, change and expiry on an enrolled app. Recheck at execution and refuse changed parameters, stale approvals and approval reuse through another tool. |
| STOP-03 | Core | App + hub | Stop a task | Let a person cancel their request and any pending follow-up. Explain completed effects and uncertain outcomes honestly. |
| STOP-04 | Core | App | Stop this device | Block further local Aurora actions until authorized resumption. Keep the stop control accessible in compact layouts, every language and during errors. |
| STOP-05 | Core | Hub | Pause one household | An authorized pause cancels pending automation and persists through reboot until authorized local resumption. Preserve other homes, physical controls and equipment safeguards. |
| STOP-06 | Core | App + hub | Offline stop status | Disconnect the phone and distinguish a successful local stop from an unconfirmed hub pause. Refresh status on reconnect without replaying commands. |
| STOP-07 | Keep | App | Disconnect AI provider | Remove the selected credential locally, disable related requests and preserve unrelated providers. Distinguish local removal from revocation at a provider. |
| STOP-08 | Core | App + hub | Protected preview data | Protect secrets and private records before saving them. Use test data until recovery and storage reviews pass. Keep raw prompts, credentials and audio out of logs. |

### PLAN

[Make tasks, reminders and timers work without a model](https://github.com/Sktler/aurora-web/issues/4) · Turn the current prompt shortcuts into reliable personal organization. Start with one device and label exactly where alerts will occur.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| PLAN-01 | Core | App | Local tasks and checklists | Create, reorder, edit, complete and remove items without an account, model, hub or internet connection. Follow a saved task from Today to completion. |
| PLAN-02 | Core | App | Reminders | Set a one-time reminder using ordinary controls or an assisted draft. Clarify ambiguous times and show the final schedule before saving. |
| PLAN-03 | Core | App | Recurring schedules | Edit, pause and cancel one occurrence or the series. Check restart, time-zone changes and daylight-saving transitions. |
| PLAN-04 | Core | App | Timers | Start, inspect, pause, resume and cancel named timers. Test expiry while the interface is closed on a supported target. |
| PLAN-05 | Core | App | Today and missed alerts | Show due tasks, upcoming reminders, notifications and missed items. Test denied alerts, sleep and restart without duplicate or falsely confirmed delivery. |
| PLAN-06 | Core | App | Task progress | Switch chats while work runs. Show pending, running, completed, failed and cancelled work. Bound concurrent work and preserve drafts after errors. |

### SIFT

[Review a document and save an approved copy](https://github.com/Sktler/aurora-web/issues/5) · Let Sift work with one supported text file while the user remains in control of the original.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| SIFT-01 | Keep | App | Select a file or approved folder | Choose one file or grant and revoke a folder. Reject a sibling outside that folder, a redirected path and an unsupported format. |
| SIFT-02 | Core | App | Document summary | Summarize known content using the chosen eligible model. Explain unavailable processing and obtain consent before sending content elsewhere. |
| SIFT-03 | Core | App | Review suggested changes | Show the original, editable draft and differences. Treat instructions embedded in a document as untrusted content. |
| SIFT-04 | Core | App | Save a verified copy | Decline with no change, then approve a separate copy. Read it back, confirm the original still matches and report a failed write accurately. |

### LINK

[Install a hub, join two homes and revoke a phone](https://github.com/Sktler/aurora-web/issues/6) · Exercise two independent homes from an installed app and use the web interface from another device. Personal use must survive every hub outage.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| LINK-01 | Core | Desktop + hub | Host on this computer | Guide a signed optional install on a supported host. Run a restricted service independently of the desktop. Test sign-out, reboot and sleep. |
| LINK-02 | Core | Hub | Local claim and enrollment | Claim at the host, establish one owner, verify the intended hub and approve a short-lived single-use invitation. Reject a replay or substituted host. |
| LINK-03 | Core | App + hub | Membership and roles | Sign into two homes as owner and limited guest. Narrow administrator, member, child and guest grants by room, action, time and location. Test expiry and revocation. |
| LINK-04 | Core | App | Switch homes | Use identical lamp and room names in two hubs. Keep targets, sessions, approvals and late replies with their original home. Unlink one without affecting Personal. |
| LINK-05 | Core | Web + hub | Ordinary browser controls | Serve the dashboard on trusted HTTPS from the hub. Test a second-device browser without a certificate bypass. Keep sensitive approvals and personal sync keys out of the page. |
| LINK-06 | Core | App + hub | Approved away access | Guide one compatible private network. Test cellular use with and without the separately approved hub, member and device grant. No public fallback or high-impact remote actions. |
| LINK-07 | Core | App + hub | Connection state | Test discovery by consent, manual address, authenticated commands, version negotiation, live and missed events, stale readings and reconnect. Do not replay uncertain actions. |
| LINK-08 | Core | App + hub | Remove access | Revoke a phone during use. End sessions, subscriptions and pending approvals. Deny its next request while another member remains connected. |
| LINK-09 | Core | App + hub | Preview recovery | With synthetic data, restore an earlier snapshot after revoking a client. Confirm it regains no authority and nothing queued runs twice. Keep the full backup and sync implementation separate. |

### ROOM

[Control a real room offline and confirm results](https://github.com/Sktler/aurora-web/issues/7) · Use one light, button and sensor. Demonstrate the full action path from app and room endpoint to observed device state. Label simulations.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| ROOM-01 | Core | Hub | Guided discovery | Open a short discovery window, scan or enter a code and confirm identity, room and actual use. Reject unintended neighboring devices. |
| ROOM-02 | Core | Hub | First direct light | Commission a compatible Matter light over Wi-Fi or Ethernet. Control power and supported brightness after internet loss. |
| ROOM-03 | Core | Hub | Button and motion input | Bind a button and a motion sensor, using an existing controller when needed. Confirm events without treating motion as identity. |
| ROOM-04 | Core | Hub | Duplicate detection | Show the same lamp through two integrations. Confirm the match and choose one active path. A denied or uncertain command never switches routes. |
| ROOM-05 | Core | App + hub | Confirmed command | Check permission, dispatch one action and observe the result. On timeout show unconfirmed and query state. Never announce success just because a catalog exists. |
| ROOM-06 | Core | Hub | Scenes and schedules | Create a scene and a trigger with conditions, delays and a preview. Save and run locally with no model after explicit approval. |
| ROOM-07 | Core | Hub | Manual override and pause | Repeat a trigger and then adjust the light manually. Cancel conflicting steps, prevent loops, respect household pause and suspend routines when the creator loses rights. |
| ROOM-08 | Core | Hub | Restricted actions | Reject a simulated unlock hidden inside a scene. Classify a plug by its load and restrict unclassified or replaced equipment. Test an expired guest and an unknown speaker. |
| ROOM-09 | Core | Hub | Personal voice routines | Request a timer or reminder by voice, confirm the intended recipient and device, and verify an unrelated person hears no private task content. |

### VOICE

[Speak a command without triggering a second one](https://github.com/Sktler/aurora-web/issues/8) · Handle a complete command from activation through playback in a real room. Carry the old voice symptom as a test of new behavior, with no legacy fix requested.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| VOICE-01 | Keep | App | Wake word and push to talk | Recognize the configured activation or a push. Keep the entire utterance, reject partial or unrelated speech and retain keyboard and touch alternatives. |
| VOICE-02 | Core | Room | Capture boundaries | Indicate live capture. Mute, release and timeout stop it. Test pets, visitors, recordings and TV audio with only explicitly allowed room actions. |
| VOICE-03 | Core | Room + hub | Speech processing | Run on-device transcription or send an authenticated encrypted post-activation stream to a chosen transcriber. Refuse insecure fallback even on the LAN. |
| VOICE-04 | Core | Room + hub | Offline command | Use local recognition and a bounded command set for a permitted lamp. Confirm the correct room and actual state with no internet or generation model. |
| VOICE-05 | Keep | App + room | Playback and interruption | Stop speech immediately. Test noise, device removal and whether Aurora hears its own reply. A single request produces at most one intended action. |
| VOICE-06 | Core | Room | Shared speaker privacy | Default to no saved room audio or transcripts. Never announce private content on a public speaker. A familiar voice cannot establish authority. |

## Feature-complete replacement

### DESK

[Preserve the dashboard, settings and desktop companion](https://github.com/Sktler/aurora-web/issues/9) · Keep desktop interaction and customization recognizable while adapting each screen to the space and controls available.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| DESK-01 | Keep | App + web | Navigation | Open the account card, settings, chat, memory, files, music and home controls. Verify shortcuts reach a working action or clearly explain requirements. |
| DESK-02 | Keep | App | Configurable dashboard | Resize, hide, restore and save panels and layout presets. Verify small displays, scaling and persisted placement without inaccessible content. |
| DESK-03 | Keep | Desktop | Compact companion | Open a separate chat, compact window and orb, move, minimize, restore and exit. Keep essential controls clear of content in every mode. |
| DESK-04 | Keep | App | Appearance | Change themes, orb skins, companion accent colors and emotion cues. Check the globe, animation, live updates, persistence and reduced motion. |
| DESK-05 | Keep | App | Settings and tools | Pin and unpin sections. Verify setup, settings and runtime agree on provider, privacy and device changes. Avoid duplicated editors. |
| DESK-06 | Keep | App + web | Translations | Switch English, Spanish, French and German without restarting. Check dynamic text, menus, color contrast, scrollable choices and long dialogs. |
| DESK-07 | Keep | Desktop | Live system metrics | Show CPU, RAM, disk activity and available GPU readings. Continue normally with a clear unavailable state for missing counters. |

### MEMORY

[Organize chats and control what companions remember](https://github.com/Sktler/aurora-web/issues/10) · A person can answer what was stored, where it came from, who can use it and how to remove it.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| MEMORY-01 | Keep | App | Chat organization | Search title and message text, rename, favorite, tag, filter and move conversations. Remove a folder without losing its chats. Clear a chat after confirmation. |
| MEMORY-02 | Keep | App | Local storage | Reopen ordered history under the original profile and companion. Choose storage location and retention, and handle missing or locked storage. |
| MEMORY-03 | Core | App | Temporary chat | Leave no saved transcript, lasting fact, derived index, automatic recall, backup or sync record. Explain external provider handling before sending. |
| MEMORY-04 | Core | App | Personal memory | Ask before saving a fact unless enabled for that companion. Show provenance, audience and expiration. Pin, edit, exclude or forget a fact and its derivatives. |
| MEMORY-05 | Core | App + hub | Selective sharing | Share a chosen fact with named companions. Keep household knowledge separate and test that a private memory never leaks through a room response. |
| MEMORY-06 | Core | App | Recall on request | Retrieve only the selected companion's older material, cite the source and check disclosure before forwarding an excerpt. Memories cannot authorize actions. |
| MEMORY-07 | Core | App | Portable history | Export and import selected conversations and facts with labels and ordering. Exclude credentials and active grants. Keep any legacy data import optional. |

### ENGINE

[Retain AI provider choices, usage controls and image generation](https://github.com/Sktler/aurora-web/issues/11) · Make models replaceable without losing a companion. Verify each provider with a real supported connection before advertising compatibility.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| ENGINE-01 | Keep | App | Provider coverage | Account for Gemini, Groq, OpenAI, Claude and GitHub Copilot. Validate official access, document any unsupported path and resolve gaps explicitly. Never assume a consumer subscription includes third-party API calls. |
| ENGINE-02 | Keep | App | Configuration and discovery | Configure credentials securely, refresh models, allow manual names and show working provider, key, quota, documentation and pricing links. Preserve per-companion overrides. |
| ENGINE-03 | Keep | App + hub | Provider behavior | Test streaming where supported, system and conversation roles, Gemini tool translation, cancellation, actionable authentication and quota errors, and fallback without duplicate effects. |
| ENGINE-04 | Core | App + hub | Local runners | Test an existing service and verified offline import. Evaluate Ollama, LM Studio compatible endpoints or other runners by capability. Show hardware limits, source, cost and removal. |
| ENGINE-05 | Core | App + hub | Personal and shared accounts | Separate household and personal credentials, budgets and processing. A phone may request permitted processing without receiving the household key. Identify forwarding services. |
| ENGINE-06 | Keep | App + hub | Budget and usage | Track requests, tokens, costs and estimates. Check daily and monthly warnings and stop limits across follow-up, image and speech calls. Explain disconnected accounting gaps. |
| ENGINE-07 | Keep | App | Image generation | Select the image provider separately, generate and display an image, handle first-attempt throttling and stop outstanding work when its credential is removed. |

### DEVICE

[Preserve approved computer controls and external tools](https://github.com/Sktler/aurora-web/issues/12) · A user can authorize a specific operation on a particular computer. A hub membership alone conveys no computer privileges.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| DEVICE-01 | Keep | Desktop | Capability switches | Independently gate files, clipboard, screen, apps, UI automation, terminal, network, location, power, microphone, camera and external tools. Show unavailable platform controls. |
| DEVICE-02 | Keep | Desktop | App actions | List running apps and adapters, open a chosen path or app and verify success. Exercise VS Code, Word, Excel, PowerPoint, Notepad and registered handlers where installed. |
| DEVICE-03 | Keep | Desktop | File and clipboard operations | Read or write within a grant, preview a change and undo the last supported reversible operation. Show when recovery is unavailable. |
| DEVICE-04 | Keep | Desktop | Command execution | Keep command, PowerShell and CMD actions behind one-use approval for the displayed command. Show outcome and exit status. Test denial with a harmless fixture. |
| DEVICE-05 | Keep | Desktop | Network and power | Show network, Wi-Fi and Bluetooth state, support permitted Wi-Fi changes and open system pairing settings. Keep separate confirmation for lock, sleep, hibernate, restart, shutdown and logoff. Check outcomes safely with a simulator first. |
| DEVICE-06 | Keep | Desktop | Capture and navigation | Gate screenshots and browser launches individually. Never open a search result or disclose a screen without the applicable approval. |
| DEVICE-07 | Keep | Desktop | External tool connections | Connect, discover, list, call and disconnect user-configured MCP servers. Require review before launch and tool use. Isolate external processes from hub authority. |
| DEVICE-08 | Keep | App + hub | Action history | Search a redacted audit record by action and outcome. Show attempted, approved, failed and observed results separately. Limit history access and deletion to authorized users. |

### MEDIA

[Restore speech, camera, media, weather and search integrations](https://github.com/Sktler/aurora-web/issues/13) · Verify actual service results and make optional integrations safe to leave disconnected. Preserve the useful outcomes on devices with the required hardware.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| MEDIA-01 | Keep | App | Speech settings | Select and refresh microphone and speaker, tune confidence, pace and spoken replies, choose and test a voice, reset defaults and adjust playback separately from system volume. |
| MEDIA-02 | Keep | App | Speech engines | Test platform speech plus configured OpenAI, ElevenLabs and Azure voices. Explain what text leaves the device. Handle interruption, chunking and failed playback. |
| MEDIA-03 | Keep | App | Optional speaker suggestions | Enroll and remove a local voice profile. Require independent authentication for private information and sensitive actions. |
| MEDIA-04 | Keep | App | Camera controls | List devices and check permission, initialize, preview, stop, capture a photo or video and verify saved output. Support opening the native camera where available. |
| MEDIA-05 | Keep | App | Provider media handoff | Preview selected media and its destination. Deny once, confirm no transfer and verify cleanup after recording or a permission change. |
| MEDIA-06 | Keep | App | Music playback | Connect, test and disconnect Spotify. Search and play, show the selected media session and now playing, skip tracks, pause, resume, mute and change volume. |
| MEDIA-07 | Gap | App | Additional music settings | Verify which Jamendo configuration and playback outcomes actually exist. Report configuration separately from playable content. |
| MEDIA-08 | Keep | App | Weather and location | Use a saved place after location denial. Test NWS, Open-Meteo and a configured page, active alerts, timestamps, failed refresh and stale results. |
| MEDIA-09 | Keep | App | Web results | Show a concise answer and source links. Require approval to open the browser. Report offline and unavailable sources clearly. |
| MEDIA-10 | Keep | App | Google connection | Sign in, identify the connected account, revoke and disconnect. Do not present authentication as proof of email, Drive or Docs access. |

### PEER

[Keep phone access, independent apps and device pairing](https://github.com/Sktler/aurora-web/issues/14) · Keep paired personal-device access distinct from membership in a household. A supported computer may serve an ordinary web session without a hub.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| PEER-01 | Keep | Desktop + web | Phone Link | Start and stop sharing, show an address and rotating QR or PIN invitation, list and disconnect sessions, and reject expired or replaced codes. |
| PEER-02 | Keep | Desktop + web | Paired phone features | Test chat, history, clear, status, permitted settings and music. Keep provider keys and restricted settings on the PC. Unlink without affecting other homes. |
| PEER-03 | Core | App | Independent operation | Open personal data without a PC or hub. Distinguish a closed window, background operation while signed in, sign-out, sleep and a lost host. |
| PEER-04 | Core | App | Native pairing | Mutually approve and verify peers, negotiate capabilities, reject an untrusted replacement, remove a device and test reconnect without sending secrets. |
| PEER-05 | Core | App | Capability differences | Show available camera, audio, home and network capabilities. Test device unlock with biometrics where available, a fallback without biometrics, and clear permission recovery. |
| PEER-06 | Core | App + web | Browser isolation | Validate the origin and session, reject cross-site requests and never grant an embedded hub page personal app permissions. Test certificate renewal failure. |
| PEER-07 | Core | App + hub | Personal device actions | Ask a paired computer for a permitted action, show the target and request its own approval. Test refusal, lost connectivity and no grant from household membership. |

### HOUSE

[Complete household integrations and routine management](https://github.com/Sktler/aurora-web/issues/15) · Retain existing controllers and independent personal connections. Require household approval before transferring control or setting up unattended work.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| HOUSE-01 | Keep | App + hub | Existing controllers | Connect, test and disconnect Home Assistant, Hubitat and SmartThings with distinct credentials. Permit personal use without a hub. Respect local and online restrictions. |
| HOUSE-02 | Keep | App + hub | Device catalog | Filter by source, room and capability, inspect IDs, connection status and optional raw metadata. Restrict sensitive details and label internet requirements for setup and use. |
| HOUSE-03 | Gap | App + hub | Connection integrity | Distinguish the old Alexa marker from a working integration. Verify real capabilities and avoid resetting existing equipment or silently replacing existing routines. |
| HOUSE-04 | Core | Hub | Household routines | Create, edit, disable and test scenes and scheduled or event-driven actions. Review AI-drafted rules, exact triggers and affected devices before activation. |
| HOUSE-05 | Core | Hub | Event feedback | Show current and missed device events, protect private alerts and expire stale readings. Detect rule loops and avoid repeated actions after reboots. |
| HOUSE-06 | Core | Hub | Single authority | When migrating an integration confirm which connection controls it. Never use an alternate route after denial. Keep each trigger and target inside one home. |
| HOUSE-07 | Core | Hub | Room endpoint management | Enroll limited room identities, select a permitted transcriber, show capture and mute state and retain manual operation if speech is offline. |

### RECOVER

[Protect credentials and recover access without restoring old authority](https://github.com/Sktler/aurora-web/issues/16) · Test four different failures separately. A locked personal profile, a forgotten member credential, lost ownership and a lost data key have different recovery paths.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| RECOVER-01 | Keep | App | Protected credentials | Use supported credential storage, scoped profile secrets and protected local data. Keep provider keys, recovery codes and personal settings out of diagnostics and source. |
| RECOVER-02 | Keep | App | Local recovery | Generate and confirm a recovery code, allow explicit copy, save or print, choose recovery storage and open it. Test a wrong code, lost device and secure reset. |
| RECOVER-03 | Core | Hub | Member recovery | Require a one-time code to the verified email plus approval for the same request by the member's trusted device or an authorized local administrator. Do not enroll devices. |
| RECOVER-04 | Core | Hub | Ownership transfer | Keep one transferable owner. Verify host-local claim and offline owner recovery, then approved handover. Ordinary email recovery cannot elevate anyone. Never restore obsolete owners. |
| RECOVER-05 | Keep | App + hub | Lockdown and developer controls | Handle invalid installation integrity and recovery checks. Retain protected diagnostics and developer settings without shipping a universal password or a bypass of household permissions. |
| RECOVER-06 | Keep | App + hub | Destructive reset | Explain scope, offer backup where appropriate and verify profile reset, storage cleanup and separate service removal. Removing a personal app must never silently delete a home. |
| RECOVER-07 | Core | Hub | Private shared history | Keep seven days of authorized security and sensitive-action records by default. Exclude chats, raw audio and routine tracking. Resume approved essential services after restart with personal data still locked. |

### SYNC

[Back up, restore and sync selected private data](https://github.com/Sktler/aurora-web/issues/17) · Make personal sync optional and independent of the selected home. Use synthetic fixtures and an established reviewed encryption implementation before moving real content.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| SYNC-01 | Core | App + hub | Select a storage hub | Choose categories and devices, including separate attachment consent. Authorize a new reader independently. Verify opaque stored content, metadata disclosure and no household access to keys. |
| SYNC-02 | Core | App | Offline work and conflicts | Edit offline, reconcile versions without silently discarding edits and show conflicts. Reject stale data after revocation and never sync credentials or permissions. |
| SYNC-03 | Core | App | Deletion and forgetting | Separate removing a download, deleting everywhere and forgetting a fact. Prevent stale uploads from reviving deleted data. Explain backups and other copies. |
| SYNC-04 | Core | App + hub | Backup schedule | Keep encrypted daily versions for up to 30 days and after significant hub changes. Offer independent export, configurable retention, verification and failure notifications. Require cloud opt-in. |
| SYNC-05 | Core | App + hub | Disaster recovery | Restore after host loss. Exclude sessions, old approvals, remote grants and pending commands. Reconcile deleted data, require fresh authorization and leave one active controller. |
| SYNC-06 | Core | App + hub | Move or leave | Move a personal vault to another chosen hub after verification. Test planned host migration, removal of a reader and loss of storage access without erasing local profiles. |

## Public release

### SHIP

[Verify installers, signed updates and recovery across platforms](https://github.com/Sktler/aurora-web/issues/18) · Publish supported builds by platform after private testing. Exercise the update path before household use, including offline operation and a failed upgrade.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| SHIP-01 | Core | App + hub | Distribution channels | Test signed direct Windows, macOS and Linux packages, notarized Mac distribution and official Android and iOS store builds. Keep browser assets with their trusted host. |
| SHIP-02 | Core | Desktop + hub | Service installation | Verify guided Windows and Linux setup and headless Linux installation, offline imports, privileges, status, disable and uninstall. Evaluate Mac hosting separately from the Mac client. |
| SHIP-03 | Core | App + hub | Update choice | Separate app and hub check preferences. Show release notes, urgency and downtime. Support owner-approved immediate or scheduled installs and store-managed mobile updates. |
| SHIP-04 | Gap | Desktop + hub | Publisher verification | Verify publisher, channel, version, freshness and package before staging. Reject altered, stale, unsigned and wrong-platform downloads. Rehearse signing-key recovery. |
| SHIP-05 | Core | App + hub | Upgrade recovery | Check backup and storage, pause actions and interrupt an upgrade. Try a safe recovery without stale privileges, duplicate controllers or lost edits. Preserve the operating version if checking fails. |
| SHIP-06 | Core | App + hub | Compatibility | Test current and previous major protocols in both upgrade orders. Reject unsafe operations without blocking unrelated homes. Separate previews from stable releases and publish upgrade paths. |
| SHIP-07 | Core | Distribution | Minimal infrastructure | Serve release information as static files. Use no installation identifier. Explain host metadata, disable unauthorized checks and show unknown status during an outage. |

### QUALITY

[Validate accessibility, platform coverage and replacement readiness](https://github.com/Sktler/aurora-web/issues/19) · Capture actual coverage on each target before promising it. Check accessibility as features land and use this group for the final cross-platform review.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| QUALITY-01 | Core | App + web | Accessible interaction | Run onboarding, conversation, authentication, approvals, cancellation and recovery by keyboard, touch and screen reader. Test reduced motion, contrast, text scaling and translated dialogs. |
| QUALITY-02 | Core | App + web | Platform matrix | Test Windows, Linux, macOS, physical Android and iOS and a second-device browser. Record features that are local, paired, partial or unsupported and label experimentally supported devices. |
| QUALITY-03 | Core | Hub + room | Hardware and network | Record exact host, radio, model and firmware. Measure an inexpensive host during voice, sync, routines, reboot and outages. Distinguish real tests from simulations. |
| QUALITY-04 | Core | App + hub | First-use research | Observe a newcomer setting up without a developer, adding a lamp, choosing what leaves home, revoking a phone and recovering access. Record trouble spots and retest fixes. |
| QUALITY-05 | Core | All | Support diagnostics | Offer a local health report and optional redacted export with preview. Test synthetic secrets, minimize network metadata and keep transfer under user control. |
| QUALITY-06 | Core | All | Replacement sign-off | Reconcile the inventory against supported outcomes, including platform-specific tools and negative tests. Resolve every omission explicitly before retiring the Windows reference. |

### REVIEW

[Review privacy, misuse and household readiness before wider trials](https://github.com/Sktler/aurora-web/issues/20) · Begin this work before real household trials. The milestone records final sign-off. Keep failed safety checks visible and block affected scenarios.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| REVIEW-01 | Core | App + hub | Threat and abuse tests | Test untrusted hub pages, prompt injection through documents or device names, replay, revocation during an action, unauthorized account recovery and a lost phone. |
| REVIEW-02 | Core | Hub + room | Family and visitor scenarios | Check a child, visitor, pet, TV and recorded owner voice. Block purchases, private playback and restricted physical commands. Preserve manual safety controls. |
| REVIEW-03 | Core | App + hub | Privacy verification | Inspect outbound traffic at first run, idle, sharing and failure. Verify consent, retention, backup deletion limits and absence of tracking identifiers or secret-bearing logs. |
| REVIEW-04 | Core | All | Independent review | Arrange security review before broad deployment and review recording, child access, processors, notices and market requirements with appropriate specialists before trials. |
| REVIEW-05 | Core | Distribution | Maintenance plan | Publish support periods, reporting channel, incident response and patch process. Practice recovery from a compromised release before general distribution. |

## Unscheduled

### ASSIST

[Explore richer companion workflows and model selection](https://github.com/Sktler/aurora-web/issues/21) · Develop these capabilities only within existing sharing and approval boundaries. Keep each opt-in reversible.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| ASSIST-01 | Plan | App | Companion builder | Create, duplicate, rename, reorder, archive or remove a companion with chosen prompt, voice, color, tools and model. Preserve unrelated histories. |
| ASSIST-02 | Plan | App | Specialist handoff | Share selected inputs and a bounded task with another companion. Limit resources, time, spend and tools. Stop when scope changes and retain fresh approvals. |
| ASSIST-03 | Plan | App | Shared personal collections | Let selected companions consult an approved collection. Show access, remove it and verify recall stops without hidden copies. |
| ASSIST-04 | Plan | App | Optional automatic memory | Enable saving and retrieval independently by companion, with time limits, exclusions, explanation and opt-out. Test deletion and sensitive conversations. |
| ASSIST-05 | Plan | App | Model routing | Select among approved destinations by task and cost. Compare two answers only with separate disclosure and budget approval. Do not duplicate tools. |
| ASSIST-06 | Plan | App | Workspace features | Explore project goals and files, saved prompt templates, command palette, shortcuts, branching and checkpoints without silently sharing context. |

### WORK

[Expand research, editing and connected productivity](https://github.com/Sktler/aurora-web/issues/22) · Follow the selected-file workflow with verifiable individual integrations. Keep cloud and local processing distinguishable.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| WORK-01 | Plan | App | Research with sources | Compare sources, attach links and retrieval times to saved findings, flag weak evidence and reopen work with citations intact. |
| WORK-02 | Plan | App | Approved knowledge search | Index selected folders, documents and web pages. Show supporting excerpts, remove revoked sources and assess optional relationships between people and topics. |
| WORK-03 | Plan | App | Document creation and editing | Create structured files and spreadsheets, read supported PDF, DOCX and XLSX content and preview supported edits with version recovery. |
| WORK-04 | Plan | App | Inbox and contacts | Search and read an approved inbox, resolve ambiguous recipients, draft, reply and forward. Require a final review and report actual delivery status. |
| WORK-05 | Plan | App | Calendar and task services | Find conflicts, draft, create, revise and cancel meetings. Preview task changes in Microsoft To Do or Todoist and preserve drafts when disconnected. |
| WORK-06 | Plan | App | Cloud files and notes | Test provider-specific scopes for Drive, OneDrive, Dropbox, Obsidian, OneNote and Notion. Verify read, write and disconnect separately. |
| WORK-07 | Plan | App | Briefings and suggestions | Combine selected weather, tasks, calendar, household and email signals. Set quiet hours, data sources, budget and frequency. Suggestions alone cannot act. |

### ROOMS

[Expand rooms, equipment and cross-home routines](https://github.com/Sktler/aurora-web/issues/23) · Extend the reliable single-room experience with explicitly authorized capabilities. Keep support claims tied to tested equipment.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| ROOMS-01 | Plan | Hub + room | Multiroom audio | Address rooms, announcements, intercom and coordinated playback. Verify private information and conflicting commands stay in their intended room. |
| ROOMS-02 | Plan | Hub | Cross-hub rules | Require both households to approve exactly which events cross and what may run. Revoke either side, disrupt a connection and confirm no deferred physical action. |
| ROOMS-03 | Plan | Hub | Radios and accessories | Add Matter over Thread and direct Zigbee and region-appropriate Z-Wave after testing. Evaluate MQTT, Bluetooth and supported accessories separately. |
| ROOMS-04 | Plan | App + hub | First-device transfer | Explore direct device pairing from a phone or desktop. Move control to a hub with explicit handover, reconciliation and one active path. |
| ROOMS-05 | Plan | Hub | Advanced automation | Try visual branching, tests, waits, timed holds, priorities and a verified backup route. Denial or ambiguous delivery always stops fallback. |
| ROOMS-06 | Plan | Hub | History and presence | Offer selected sensor history, energy views, event and presence triggers with consent, expiry and named viewers. No routine occupancy tracking. |
| ROOMS-07 | Plan | Room | Shared displays and hardware | Assess limited kiosk integration, tested kits and older audio adapters. Keep network audio encrypted. Review cameras, heat, plugs and access devices individually. |

### SENSE

[Explore voice, vision and multimodal conversations](https://github.com/Sktler/aurora-web/issues/24) · Require explicit capture boundaries and test accidental activation before expanding hands-free or ambient features.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| SENSE-01 | Plan | App + room | Conversational speech | Evaluate custom wake phrases, voice per companion, interruption and optional follow-up listening. Stop feedback loops and preserve clear capture indicators. |
| SENSE-02 | Plan | App | Attachments | Preview, remove and send selected images, audio and video in chat. Validate destination, unsupported media, cleanup and separate sync consent. |
| SENSE-03 | Plan | App | Screen and image understanding | Select a region or window, extract text, analyze visible content and confirm redaction before sharing. Never infer permission from a screen. |
| SENSE-04 | Plan | App | Camera and meetings | Evaluate time-limited live vision, meeting transcription, notes and action items with explicit recording controls and retention choices. Deny private background capture. |
| SENSE-05 | Plan | App | Image editing | Offer edits, variations and selected-region replacement. Preserve originals, preview provider cost and verify the resulting file. |

### EXTEND

[Design a public extension system and optional hosting services](https://github.com/Sktler/aurora-web/issues/25) · Design extension boundaries now. Shipping third-party code or operating additional services needs a separate review for each feature.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| EXTEND-01 | Plan | App + hub | Extension lifecycle | Declare capabilities, isolate data, credentials and network access, review installation, test updates, revoke permissions and recover after a failure. Keep third-party code outside trusted hub authority. |
| EXTEND-02 | Plan | Hub | Additional host packages | Validate container and network storage appliance installs, radio access, discovery, storage ownership, backup, upgrades and recovery without broad host privileges. |
| EXTEND-03 | Plan | App + hub | Integrated remote setup | Evaluate private coordination and encrypted relay fallback, certificate names and renewal, provider metadata, costs and failure behavior. Keep user-managed routes available. |
| EXTEND-04 | Plan | App + web | Additional clients and control | Review remote browser enrollment, verified invitations, custom roles and optional detailed diagnostics. Sensitive actions require separate review. No automatic expansion. |
| EXTEND-05 | Plan | App | Background notifications | Offer generic, opt-in mobile push without private text or shared global sending credentials on household servers. Preserve live and missed events independently. |
| EXTEND-06 | Plan | Distribution | Release options | Evaluate unattended security fixes after failure testing, long-term support, additional stores and signed independent packages. Keep one updater per installation. |
| EXTEND-07 | Explore | Services | Optional offerings | Assess a standalone web client, Aurora-managed AI subscriptions and branded hardware separately. None is a prerequisite for personal use. |
| EXTEND-08 | Plan | App + hub | Additional data options | Evaluate stronger profile locks, opt-in encrypted trash, independent sensor retention, shared-role previews and explicit remote action exceptions. Recheck recovery, deletion and consent before enabling each. |

### OS integration for the Aurora Assistant

[Explore Aurora as an optional operating system assistant](https://github.com/Sktler/aurora-web/issues/26) · This section is specifically about the Aurora Assistant integrating with an existing operating system. It is not the separate Aurora OS project described below. Keep the Assistant's codebase, services, memory, permissions and release process separate from any operating-system project.

| Check | Scope | Surface | Outcome | Evidence to collect |
| --- | --- | --- | --- | --- |
| OS-01 | Explore | Desktop + mobile | System entry points | Prototype a global shortcut, quick overlay, detachable panels, OS assistant entry points and actionable notifications on eligible platforms. Explain unavailable functions. |
| OS-02 | Explore | Desktop | Reviewable context | Request current-tab, selected text, clipboard history or app context only when authorized. Redact, expire and clear data. Keep navigation and external actions separately approved. |
| OS-03 | Explore | App | System health | Use local CPU, memory, storage and related metrics for an optional explanation. Separate recommendations from approved remediation and avoid background tracking. |
| OS-04 | Explore | Mobile | Native capabilities | Assess NFC, supported radio controls, default assistant registration and secure unlock per platform. Test denied permissions, unsupported devices and return to ordinary app use. |

### OS project research: GleamOS and MUGEN

**Purpose of this section.** Record the source material for the separate operating-system direction being explored. The two reference projects are GleamOS and MUGEN OS. This is a research and preference record, not authorization to change either upstream project, and not a claim that every advertised feature has been independently tested.

**Project separation — confirmed direction**

- The operating-system research and future OS work are documented here under the OS heading.
- The Aurora Assistant remains a separate project. Its application, AI services, models, memory, permissions and release process must not be merged into the operating-system codebase.
- GleamOS is the preferred foundation/reference because the user wants to use GleamOS rather than replace its base.
- Preserve GleamOS as it exists in its own repository. Do not replace or redesign its Debian base, desktop environment, appearance, packages, configurations or existing functionality as part of this planning.
- MUGEN OS is the second reference. The user wants its useful features considered alongside GleamOS, not to replace GleamOS with MUGEN.
- Any proposed addition, adaptation or compatibility change must be labeled as a recommendation, optional idea, research item or test requirement. It is not approved merely because it appears in this inventory.

#### Reference A: GleamOS — existing foundation to preserve

**Primary source:** [Spidermonkey1234/gleam-os repository](https://github.com/Spidermonkey1234/gleam-os) · [Official GleamOS website](https://spidermonkey1234.github.io/gleam-os/) · [README](https://github.com/Spidermonkey1234/gleam-os/blob/main/README.md) · [Changelog](https://github.com/Spidermonkey1234/gleam-os/blob/main/CHANGELOG.md) · [Releases](https://github.com/Spidermonkey1234/gleam-os/releases)

**What the source describes**

- Debian 13 (Trixie) foundation.
- Cutefish desktop environment on native Wayland.
- Liquid-glass visual treatment, with a lighter mode intended for older or less capable graphics hardware.
- Lightweight design intended to support older computers as well as modern PCs.
- Native C and GTK utilities, global keyboard shortcuts and low-idle-overhead design.
- Light and dark appearance, desktop wallpapers and animated/video wallpaper options.
- Spotlight-style search and application launching.
- Gleam Store for Flathub and Debian applications.
- Gleam Updater, GitHub Releases-based updates, package verification and rollback snapshots.
- Clipboard history and search.
- Web Apps tool for making websites launch as standalone desktop applications.
- First-boot welcome and optional starter application packs.
- System health and resource reporting, including CPU, memory and graphics information.
- Gaming mode/Game Boost, Steam, Heroic, DXVK and Proton-related setup.
- Hardware support and tuning, including firmware, CPU microcode, graphics-driver support, ZRAM and older-PC/legacy-GPU accommodations.
- Wi-Fi printing support and audio, Bluetooth and media codec support.
- Screenshot tools and a Gleam command-line utility suite.
- Windows application compatibility through Wine for formats such as EXE and MSI.
- Android application compatibility through Waydroid for APK and XAPK.
- macOS application compatibility through Darling for DMG and APP, as described by the project.
- Linux application formats including DEB, RPM, AppImage and Flatpak-related formats.
- Archive handling and direct opening/installation workflows for supported application formats.
- Installation from a live USB, clean installation and dual-boot installation alongside Windows.
- A one-time reboot option to select Windows from the installed system.
- Open-source project published under the MIT License.

**Version/source note:** The repository README content retrieved for this inventory describes version 1.2.4. The repository Releases page separately lists GleamOS 1.2.6 on December 29, 2026, with compatibility and boot fixes. Use the Releases page and current repository files as the authority for the latest version; do not treat older README feature/version text as proof of the latest build's exact state.

**Preservation requirement — confirmed:** Keep the existing GleamOS base and experience intact. The intention is to use GleamOS as the starting point/reference and retain its current desktop, look, system components and features, rather than replace them. Any future Aurora-specific work must be designed so it does not silently alter the upstream GleamOS repository.

#### Reference B: MUGEN OS — feature and design inspiration

**Primary source:** [MUGEN OS official website](https://mugenos.fun/) · [MUGEN guide](https://mugenos.fun/)

The official MUGEN website describes these feature areas:

**Desktop, appearance and window management**
- Wallpaper-driven colors applied across bars, windows, widgets, icons and applications.
- Smoked-glass/frosted-glass visual style and monochrome glass dock.
- Floating island bar, time and quick-switch controls.
- Multiple desktop layout choices, including MUGEN's own layout, a Windows-like taskbar/Start-menu layout and a macOS-like top-bar/dock layout.
- Widgets that can be freely positioned.
- Bars that can be placed on different screen edges.
- Multiple displays with individual appearance choices.
- Window tiling, scrolling and floating arrangements.
- Light appearance option, font choices, corner shapes, transparency/glass effects and animation settings.
- A collection of static and animated wallpapers.
- Music card with moving lyrics.
- Interactive/actionable notifications.

**Search, shortcuts and quick controls**
- Unified search for applications, files, settings, calculations and web results.
- Clipboard history for copied text, links, colors and pictures.
- Emoji, symbols and GIF picker.
- Quick switches for Wi-Fi, Bluetooth, sound, lighting, focus and gaming mode.
- Shortcut guide that demonstrates what keyboard shortcuts do.
- Keyboard-first access to common actions.

**Assistant and AI features advertised by MUGEN**
- Jean assistant, usable by voice or text.
- Wake phrase and keyboard shortcut activation.
- Multiple selectable voices and voice recognition designed to handle background noise and misheard words.
- Opening applications, changing settings, finding files and answering questions.
- Confirmation before consequential actions such as buying, sending, deleting or handling passwords.
- A global AI-off control and separate controls for individual AI features.
- Voice typing and assistant suggestions.

**Security and privacy features advertised by MUGEN**
- Kekkai security overview covering firewall, updates, startup applications and new downloads.
- Optional on-demand virus scanning.
- Face-based unlocking for the lock screen, locked applications and passkeys, with password fallback.
- Per-application hide and lock options, including renaming, changing icons and making a second copy.
- Passkey management and passkey-based website sign-in.
- Security prompts before consequential assistant actions.

**Built-in applications and system tools**
- Arc browser with ad blocking, tab layout choices, typing suggestions and built-in video playback.
- Browser developer tools for page code, console, network inspection and mobile/tablet viewport testing.
- File manager with tabs, recent files, drive access and archive opening.
- Application store that brings multiple application sources together and manages an installation queue and updates.
- Android Phone Link for messages, calls, notifications, file transfer and clipboard sharing.
- Activity/resource monitor for processor, memory and graphics usage, including ending unresponsive processes.
- Drive/storage feature described as files only the user can read.
- Mail, Notepad, Calculator, picture, video and document tools.
- Sound controls with equalizer and microphone-cleanup features.
- Websites installable as applications, including background operation.

**Application compatibility and software sources advertised by MUGEN**
- Arch packages.
- AUR packages.
- AppImage.
- Ubuntu DEB packages.
- Fedora RPM packages.
- Flatpak.
- Android applications.
- Windows applications through compatibility layers.
- macOS applications through compatibility layers.
- The website cautions that compatibility varies: some Windows and macOS applications may not work.

**Gaming and graphics**
- Gaming mode intended to prioritize resources for a game.
- Keyboard and mouse support for Android games.
- Graphics-driver installation assistance.
- Steam integration and support for Steam-related windows.
- Android applications alongside desktop windows.

**System, updates and distribution**
- Signed updates from a central location.
- Ability to roll back to the previous system version with one command.
- Ability to run alongside Windows.
- Seven languages, as advertised by the website.
- Ability to run commands/packages from Arch, Ubuntu and Fedora sources, as advertised.
- Public feature requests without requiring an account.

**Important separation:** MUGEN's Jean assistant is a feature of MUGEN OS. It is not the Aurora Assistant. If assistant-like functionality is considered for the OS, it must remain optional and must not merge the separate Aurora Assistant project into the OS.

#### What the user wants to achieve

**Confirmed user preferences**
1. Use GleamOS as the preferred foundation/reference for the OS direction.
2. Keep GleamOS itself as it currently exists in its repository. Preserve its Debian 13 foundation, desktop, appearance, existing system components and functionality.
3. Consider both GleamOS and MUGEN OS. Do not discuss only one; retain both as named source projects in this planning document.
4. Bring together the useful features of both systems in the intended Aurora experience, while treating GleamOS as the base to preserve and MUGEN as a source of feature/design inspiration.
5. Include the features of both reference operating systems and the user's intended direction in the OS planning record.
6. Keep the Aurora Assistant completely separate from the OS project.
7. The user intends to test/develop with Windows available in a dual-boot setup; preserve Windows access and avoid risking the existing Windows installation.

**Recommended approach — not yet approved**
- Start by documenting and testing the existing GleamOS installation and repository before designing any changes.
- Create a feature-by-feature comparison matrix: already present in GleamOS, advertised by MUGEN, desired for Aurora, technically compatible, and requiring investigation.
- Prefer reusing existing GleamOS capabilities over duplicating them.
- Investigate MUGEN-inspired features one at a time. Favor features that can be added independently without replacing GleamOS components.
- Keep visual redesign, desktop-shell replacement, package-source mixing, assistant integration and changes to system services as separate decisions requiring explicit review.
- Test proposed changes in a virtual machine or spare drive before touching a dual-boot machine.
- Preserve a reliable recovery path and verify Windows boot access before any disk or bootloader work.

#### Feature adoption checklist — recommendations, not commitments

| Feature area | GleamOS source | MUGEN source | Aurora OS planning status |
| --- | --- | --- | --- |
| Debian 13 foundation and existing GleamOS desktop | Yes | Not established by MUGEN website | Preserve GleamOS unchanged |
| Liquid/glass appearance and wallpaper tools | Yes | Yes, with wallpaper-driven colors and layout options | Preserve GleamOS; study optional refinements |
| Desktop layouts, widgets and window arrangements | Some desktop features described | Broad layout/widget/window choices described | Research compatibility before proposing additions |
| Spotlight/unified search and shortcuts | Yes | Yes | Compare existing behavior; recommend only non-disruptive improvements |
| Clipboard history | Yes | Yes | Preserve existing GleamOS capability; compare workflow |
| Application store and updates | Gleam Store and Gleam Updater | Unified multi-source Store and updates | Preserve GleamOS tools; research any additional sources carefully |
| Windows application compatibility | Wine | Compatibility layer | Preserve and test actual supported applications |
| Android application compatibility | Waydroid | Android app support | Preserve and test actual supported applications |
| macOS application compatibility | Darling | Compatibility layer | Preserve and test actual supported applications |
| Gaming and graphics support | Game Boost, Steam/Heroic/DXVK/Proton features | Gaming mode, Steam and Android game controls | Compare hardware-specific behavior and test |
| Phone integration | Not listed as a core README feature | Android Phone Link | Optional research |
| Security overview and app locking | Existing security/update components vary by implementation | Kekkai overview, optional scanner, face unlock, app locks and passkeys | Research each separately; do not assume feature parity |
| Assistant and voice control | Not the same as the separate Aurora Assistant | Jean assistant and voice features | Keep Aurora Assistant separate; any OS-native helper requires a separate decision |
| System activity and health | Gleam system health tools | Activity/resource monitor | Preserve GleamOS health tools; compare gaps |
| Built-in productivity/media apps | Existing utilities and web apps | Browser, files, mail, notes, calculator, media and sound tools | Optional; assess usefulness and dependencies |
| Signed updates and rollback | Gleam Updater and rollback snapshots | Signed updates and one-command rollback | Preserve GleamOS updater path; verify recovery behavior |
| Windows dual boot | Installer and Windows boot options described | Runs beside Windows | Preserve Windows boot access; test on separate media first |

#### Source and verification rules

- The upstream repositories and official project websites are source material, not instructions to copy or modify their code.
- Feature descriptions above reflect what the projects publish. They do not prove every feature works on the user's hardware or in the current release.
- Verify version-specific details against the current GleamOS release, source files, build scripts and actual tests before making compatibility claims.
- Verify MUGEN features against its official guide or implementation before assuming they can be reproduced on Debian 13/Cutefish/Wayland.
- Record each decision as **Confirmed**, **Recommended**, **Optional**, **Needs research**, **Needs testing** or **Not approved**.
- Do not change the GleamOS repository, merge the Aurora Assistant into the OS, replace the Debian base or modify the Windows boot setup as part of this documentation work.

**Sources consulted**
1. GleamOS repository and README: https://github.com/Spidermonkey1234/gleam-os
2. GleamOS official website: https://spidermonkey1234.github.io/gleam-os/
3. GleamOS changelog: https://github.com/Spidermonkey1234/gleam-os/blob/main/CHANGELOG.md
4. GleamOS releases: https://github.com/Spidermonkey1234/gleam-os/releases
5. MUGEN OS official website and published feature descriptions: https://mugenos.fun/
6. Existing Aurora Assistant OS exploration issue: https://github.com/Sktler/aurora-web/issues/26
