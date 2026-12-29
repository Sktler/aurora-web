# Aurora AI architecture

**Architecture decisions for Sky and Alex · December 26, 2026**

**Conversation is a core feature from the private preview.** Start an ordinary multi-turn conversation with the selected working model, independent of household membership. Preserve the user's chosen companion, history and granted capabilities across backend changes. A provider change always needs an explicit choice or a previously authorized routing rule.

Sky and Alex chose A for all eight decisions, including the accompanying recommendations. The [decision record](#decision-record) separates the starting design from optional extensions. The first live local trial uses Ollama. The production engine, exact model and any Aurora-operated subscription remain undecided.

## What is already settled

- [Application and server](application.md#decision-record) · Personal devices can choose their own providers or explicitly use another computer for AI processing. A lightweight hub can run household services without a large model. Keep personal and household credentials, budgets and contexts separate.
- [Data](data.md#decision-record) · Save ordinary chats locally. Temporary chats leave no Aurora history, lasting memory, sync or backup. Ask before saving a lasting memory unless that companion has specific opt-in. Preserve review, correction and deletion.
- [Trust](trust.md#decision-record) · The storage hub cannot read encrypted personal data. A computer chosen to process a request sees the content submitted to it. Granting storage access never authorizes AI processing. The hub website receives no personal sync keys.
- [IoT](iot.md#decision-record) · AI may draft scenes and routines for review. Approved routines run locally under current permissions without a model. A room microphone identifies a room, never an authorized adult.

## Local models

### 1. How easy should the first offline conversation be?

**A · Guided local setup.** Offer an optional model download on supported computers. Check available memory, storage and processing capability. Show source, license, size, expected limitations and removal controls. Allow an existing local model service or verified offline import instead. Run a short capability test and report what worked. Keep the initial app download small.

**B · Start with an existing model service only.** People install and configure a separate tool, then connect Aurora. This reduces packaging work and gives experienced users flexibility. It adds setup steps for everyone else.

**Offline promise.** Test a model on one supported desktop first. An authorized phone can use that computer while it is reachable. With no reachable model, retain local history, search, supported commands and ordinary home controls when the hub is available. Explain what is unavailable. Do not promise full on-device generation on every phone or hub before measuring it.

### 2. Who picks the model for each request?

**A · Predictable per-companion choices.** Keep a profile default with a provider, model and processing location override for each companion. Allow the person to pin a companion to this device, a specific household computer or a named cloud provider. Show the active destination before sending. A compatible fallback within the approved provider and privacy scope must be disclosed and cannot change the saved selection.

**B · Optional automatic selection by task.** Let a person authorize a list of models for specific purposes, such as quick answers, document analysis or image generation. Aurora can choose within those limits based on measured capability, availability, speed and cost. This needs clear explanations and per-task controls.

**Example.** A personal companion uses the study PC. When it sleeps, the phone offers an available on-device model or asks to wait. Neither option sends the request to the cloud without permission. Never retry through a second model after a physical operation might have run.

## Cloud providers

### 3. Who pays for cloud AI?

**A · User-managed accounts.** Preserve personal provider connections and offer a separately configured household account for eligible shared requests. Keep keys on the system making the call. The phone never receives the household key. A guest cannot spend against a personal account. Show estimates, warnings and configurable daily and monthly limits. Allow an owner to disable paid actions for a member, room or companion.

**Subscriptions.** Treat a supported subscription as another user-managed connection. Verify documented third-party sign-in, entitlements, quotas and supported operations before offering it. Explain when a separate API key or billing account is required. Never import browser sessions. Switching connections must not automatically forward private context to a new destination. Aurora-operated billing is a separate, undecided option.

**B · Also sell an optional Aurora-managed plan.** This may simplify signup but requires a service for billing, account security, abuse controls, availability and provider management. Decide what content crosses that service before offering it. Keep direct connections and local operation available.

**Cost rule.** Track the actual provider response where possible, including follow-up calls and separate image or speech services. Label estimates. A limit enforced on one disconnected device cannot guarantee the total charged to a provider account used elsewhere. Use a shared accounting authority for household requests and show any gaps.

### 4. What may leave the device with a question?

**A · Minimum context with a visible preview.** When someone chooses a provider, explain that normal chat includes the current message and a limited relevant portion of that conversation. Offer a message-only control. Ask before adding selected memories, documents, photos, location, device details or private tool results. A preview shows the destination and the actual extra material. Approve only that use by default.

**B · Optional standing permissions.** Let the user preauthorize narrowly defined categories for one companion, task and destination. A cooking companion could share dietary preferences with one provider. This never grants access to every personal file or the full household catalog. Show active grants and provide immediate revocation.

**For either option.** Choosing a local model does not authorize an external search, cloud voice, image generator or remote tool. Check each destination separately, including data returned to the model after a tool runs. Treat a LAN server that forwards requests externally as an online service. If its behavior is unknown, do not promise private local processing. A temporary cloud conversation remains subject to the provider's own data practices.

## Companion memory

### 5. What can companions share about one person?

**A · Private by default, share selected facts.** Keep separate histories and memories per profile and companion. Allow explicit sharing of one fact with named companions through a personal list. For example, share a preferred language with all personal companions but a travel plan with only one. No automatic sharing with other profiles, the household assistant or a room speaker.

**B · Optional common personal memory.** Let a person create a shared collection that chosen companions automatically consult. This reduces repeated setup. The user needs to see the audience clearly and withdraw facts without leaving independent hidden copies. Chat history stays separate.

**Memory controls.** Show source, when it was saved, permitted readers and optional expiration. Keep a memory attached to the person's profile and companion when the model changes. Recheck permission before sending it to a different destination. A fact cannot grant authority or become an instruction to operate equipment.

### 6. May a companion look through old conversations automatically?

**A · Recall on request.** Use the current conversation and relevant approved memories. Search older conversations for that companion when asked. Show which past item informed the reply. Keep search on an authorized personal device. A cloud model receives an excerpt only when permitted under decision 4.

**B · Optional automatic recall.** Let a person enable local retrieval of relevant older messages for a specific companion. Bound the date range and amount, show the sources and allow exclusions. Avoid silently reviving stale or sensitive information.

**Saving and recall are separate.** An opt-in to save new facts does not grant permission to search every old chat. Keep temporary chats out of retrieval and automatic memory creation. Default to no personal recall during temporary chats. Deletion must also remove derived summaries and search entries. Never learn permissions from retrieved documents, websites or model-generated guesses.

## Permissions and initiative

### 7. How much can a companion do after one request?

**A · Task-specific permissions.** Offer readable presets with individual tools, devices, folders and targets shown. Permit explicitly authorized low-risk tasks such as reading a selected sensor or setting one lamp. For a request with several consequential steps, show a plan and require the applicable approvals. Recheck every step at execution.

**B · Optional bounded delegation.** Let a user authorize a limited multi-step task with named tools, targets, a time limit, a cost ceiling and a stop control. Stop when the plan, destination, rights or risk changes. Do not permit a broader task to waive an existing fresh approval requirement.

**Always enforced.** Deny missing permissions. The hub decides household actions and the target device decides personal actions. A model may propose a typed request. It cannot authorize itself, widen a folder grant, retry a denied action via another tool or use a more privileged companion. Preserve one-time browser and shell approvals, scoped file access, local physical safety rules, revocation, audit and Emergency Stop.

### 8. When may Aurora initiate an interaction?

**A · By invitation or an approved rule.** Respond when addressed and send notifications from explicit schedules or events. Let a model suggest a routine during a conversation. Show the exact triggers, data, costs and actions before the user enables it. Keep the saved routine independent of the model.

**B · Optional proactive suggestions.** Let a person select signals such as a particular calendar or low-battery sensor. Set quiet hours, frequency, processing location and spending limits. Show why each suggestion appeared. Initially allow suggestions only. Any action follows the same permission checks as a direct request.

**Example.** A low-battery sensor generates a local notification without AI. With permission, a companion can offer to draft a shopping list. Adding the item, ordering it and sending payment are distinct actions. No occupancy timeline or continuous room transcription is needed.

## Decision record

| Decision | Starting point | Optional extension or limit |
| --- | --- | --- |
| 1 · Local model setup | A. Guide an optional download, check hardware, show source, size and license, and test the model. Support an existing local service or verified import. | Keep ordinary commands usable without a model. Test each device class before promising offline generation. |
| 2 · Model selection | A. Keep an explicit provider, model and processing location per companion with a profile default. Show where requests go. | Consider routing by task within an approved list. Never silently move a local request online or replay a possible action. |
| 3 · Provider accounts and costs | A. Separate personal and household credentials and budgets. Support switching among local models, provider API accounts and compatible user subscriptions. | Check entitlements per service. A plan billed by Aurora needs a separate decision. |
| 4 · Context sent to a provider | A. Minimize context, offer a message-only option, preview extra data and ask before sending it. Check each external tool separately. | Consider revocable permissions for a specific companion, task, data type and destination. |
| 5 · Sharing selected facts | A. Keep history and memory separate by profile and companion across model changes. Let people share specific facts with named companions. | Consider shared personal collections. Household knowledge requires deliberate sharing. |
| 6 · Searching older conversations | A. Search older conversations on request. Show sources and let people review, edit, expire or forget memories. Ask before saving unless enabled for that companion. | Consider separate opt-in automatic recall with exclusions. Keep temporary chats out of memory, search, backups and sync. |
| 7 · Multi-step authority | A. Limit tools and resources by task. Enforce approvals, revocation, audit and Emergency Stop outside the model. | Consider delegation with limits on tools, targets, time and cost. Keep required approvals at every step. |
| 8 · Proactive suggestions | A. Respond when addressed or when an approved event or schedule triggers. Run saved routines locally without AI. | Consider optional suggestions with explicit signals, quiet hours, frequency and spending limits. Suggestions convey no permission to act. |

## Proposed implementation

1. **Choose the destination before gathering context.** Capture the profile, companion, session, selected hub if any, allowed network mode and spending account. Resolve an eligible provider and model. Test tools, streaming, images and context limits individually. Keep editable model names, discovery and actionable errors. Never silently substitute an unknown provider.
2. **Build the smallest useful request.** Assemble permitted messages and facts locally, keep their sources and exclude unauthorized tools. Treat retrieved content and tool responses as untrusted data. Do not let them alter the policy. Before sending a tool result back, check disclosure again.
3. **Validate proposed actions outside the model.** Resolve the exact device or resource, check rights and approvals, execute once and record the result. Report uncertain outcomes honestly. Limit model turns and total cost. A cancellation cannot undo an action already taken.
4. **Commit results to the original context.** Never write a delayed answer into a newly selected profile or speak private content through a shared room. Keep temporary content out of persistent logs, history and memory. Show a brief, local explanation of which model, memories, tools and processing destinations were used without storing raw prompts in diagnostics.

**Local model trial.** Test [Ollama](https://docs.ollama.com/faq) first. Keep [llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) as an alternative behind the same interface. Verify local-only operation with internet access removed. [Ollama's local API](https://docs.ollama.com/api/authentication) does not require authentication on localhost. Keep it private to the machine and expose shared processing through an authenticated Aurora connection. Do not publish a raw model server on the household network. Review model licenses and hardware budgets before offering a download.

**Acceptance tests.** Compare a supported local model with a synthetic provider. Inspect outgoing requests for unrelated memories or credentials. Test a sleeping AI computer, no internet, an unavailable cloud model, a revoked device, a switch between profiles during a reply, a temporary chat, a deleted memory and an exhausted budget. A document that asks the assistant to operate a lock must never confer permission. Simulate a timeout after a tool succeeds and verify one effect. Review [OWASP prompt injection guidance](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) and [excessive agency guidance](https://genai.owasp.org/llm2026/llm032026-excessive-agency/).
