# Aurora data architecture

**Architecture decisions for Sky and Alex · December 26, 2026**

**Start with three everyday situations.** A family shares a tablet. A power cut restarts the hub at night. Someone deletes a chat while their laptop is offline. Decisions 3, 4, 5 and 6 determine what Aurora can unlock, keep running and recover in those situations.

All eight recommendations and the related suggestions were accepted. The [decision record](#decision-record) separates initial defaults from optional features and planned extensions. The alternatives below preserve the rationale. These choices describe intended behavior, pending implementation and validation.

## What is already settled

- An installed app works locally. Each profile chooses whether to sync, which data to share and which hub stores the end-to-end encrypted copies. Switching households never moves a personal collection.
- Personal clients authorize readers. Hub ownership, membership and ordinary sign-in cannot decrypt personal sync data. The hub website does not receive personal recovery keys. A separately authorized AI request shares only the context the person permits.
- Email recovery requires a verified code plus approval from a trusted device or local administrator. It restores hub sign-in. Owner recovery and private data restoration are separate.
- Room devices support on-device transcription and encrypted local streaming. No saved room audio or transcripts by default. Legacy support is deferred. A deliberately saved personal voice message belongs to the personal profile.

See the [trust decisions](trust.md#decision-record) and [application decisions](application.md#decision-record).

## Storage

### 1. What should a companion remember after a conversation?

**A · Save ordinary chats locally.** Offer a clearly labeled temporary chat that never writes content to history, search, memory, sync or backups. Ask before turning something learned in chat into a lasting companion memory. Let the person inspect, edit and forget saved memories. Make chat retention configurable. Later allow a person to authorize automatic memory creation for a particular companion. Keep this permission off by default and revocable. Temporary chats stay excluded.

**B · Start with temporary chats.** Ask the user to save conversations they want to reopen. This reduces the personal record on the device, but unsaved conversations disappear on exit. A selected outside provider may have its own retention practices under either choice.

**Test the boundary.** An address mentioned in one chat should not appear in another companion's suggestions, on a room speaker or in a household log.

### 2. How much history does a home need?

**A · Keep a short operational record.** Store current state, configuration, schedules and only the prior state needed for rules to work. Start with seven days of local security and sensitive-action events. Show members their own activity. Limit administrator access to the authorized subset. Avoid building a record of who moved through which room.

**B · Offer optional sensor history later.** Let an owner enable a limited history for specific sensors, such as a month of energy use or temperature. Define viewers, expiry and storage limits before collection. A sensor graph can reveal occupancy even without names. Detailed monitoring of individuals remains off by default.

## Encryption and unlocking

### 3. When can someone read a private profile?

**A · Match the type of device.** On a single-person device, allow the person to use the operating system's verified unlock. On a shared device, require a separate profile unlock at each switch and after inactivity. Hide chat previews while locked. Changing profiles closes the previous private view and clears temporary data. Offer stricter Aurora verification at every launch, adjustable lock timing and hidden notification content.

**B · Always require a separate Aurora unlock.** Require verification to open any profile even on an already unlocked personal device. This adds friction when answering a quick message. Give explicit thought to accessibility and recovery on devices without biometrics.

In both cases protect local data at rest with separate keys per profile. Someone who can unlock a shared operating-system account must not automatically unlock every profile. Keep search indexes, downloaded media, thumbnails, temporary files and exports within the same privacy boundary. Device encryption alone cannot protect an open session from an administrator of that computer.

### 4. What runs after a power outage before anyone signs in?

**A · Resume essential home functions automatically.** Allow the hub service to unlock only its operational data through protected platform storage. Resume current, permitted rules after validating state. Keep private profile keys unavailable. Pause sensitive or uncertain operations. Do not replay commands missed during the outage.

**B · Require the owner to unlock household data after every reboot.** This reduces what the computer can access unattended. The home loses Aurora controls and routines until the owner returns. Keep a local recovery screen available.

**Example.** Under A, tomorrow's sunrise lights still work. Last night's missed garage command never runs. The hub cannot read a person's conversations under either option.

## Synchronization

### 5. Can one trusted device receive less than another?

**A · Choose categories per device.** Offer presets for a personal computer, phone and shared tablet. For example, share preferences with a tablet without sharing chats, memories or attachments. Enforce the distinction through separate access to encrypted categories. Hiding content in the interface is insufficient. Room devices have no personal access.

**B · Use one collection per profile.** The person selects the categories once. Every device admitted to that collection can read them all. This simplifies recovery, but a shared tablet must stay outside the collection if it should see less. Either option permits several independent profiles on one device.

**Proposed behavior for both.** Keep selected text available offline. Include attachments only when chosen. Copy only explicitly selected files into Aurora's managed storage. A folder permission never authorizes uploading its contents. Show what is downloaded, what exists only elsewhere and whether the latest backup includes it. If storage runs out, keep the local original and report the incomplete transfer.

### 6. What should Delete and Forget mean?

**A · Remove from active copies immediately.** Make deletion apply to the local profile and every synced copy when it reconnects. Show other affected devices before confirmation. Offer a separate **Remove download** action for freeing space locally. When forgetting a chat, remove its indexes and derived summaries. Show any deliberately saved memories associated with it and offer to remove them too.

**B · Offer an encrypted trash folder.** Allow a brief undo window, for example seven days, with a clear **Delete now** option. Exclude trash from search, AI context and routine backups. Explain how long content remains recoverable.

**An offline laptop must never recreate a deleted conversation.** Keep a minimal encrypted record of deletions. If a device is too far behind to reconcile safely, require a fresh sync before it can upload. Keep conflicting edits for review when neither version was deleted. Handle an edit to a deleted item privately without publishing it again.

Offline devices, earlier backup copies, exported files and previously shared content may survive a deletion. Show the limits of what Aurora can verify. When restoring an old backup, apply known deletions before making data searchable. If no later record survives, show the backup date and require an explicit review before any restored item can sync.

## Backups and restoration

### 7. How much work should someone risk losing?

**A · Offer scheduled, versioned, encrypted backups.** Guide the person through selecting a separate destination such as an external drive or another machine. Start with a daily target and retain up to 30 days of successful versions. Back up the hub after material configuration changes as well. Ask before enabling a cloud destination. Offer a portable manual export and a restore check. Expose storage limits, automatically check new backups and alert the user to failures. Preserve an independent offline copy where possible.

**B · Start with manual encrypted exports and reminders.** Simpler setup, with the risk that the only usable copy is months old. Show the same last successful backup and restore-test dates.

The daily target allows roughly a day of changes to be lost when scheduled backups succeed. Show failures and missed runs. Do not expire the last usable backup silently. Explain what will happen as retention limits approach. Keep an independent offline copy for important data. A synced copy can receive the same accidental deletion as the original.

### 8. How much authority should a replacement hub recover?

**A · Restore configuration, then reauthorize access.** Recover rooms, device descriptions, routine definitions and role templates in an inactive state. Verify the owner locally. Reconnect integrations and review members, devices and routines before enabling them. Hardware may need pairing again. Safer with old backups, more setup for large homes.

**B · Offer an optional migration package.** For a planned move with the old hub available, support transfer of selected integration credentials and device pairings where the integration allows it. Require explicit approval on both hosts, a separately protected package and a verified handoff before activating the new controller. Keep A as the recovery path if the old hub is unavailable.

**Both options.** Never restore active sessions, remote grants, old approvals, queued actions or an earlier owner's authority. Do not reinstate revoked access. Personal recovery uses a surviving authorized client or an encrypted personal copy with the separate personal recovery key. Without either route, resetting sign-in cannot recover private history.

## Decision record

| Decision | Selected approach | Additional requirements |
| --- | --- | --- |
| 1 · Chats and memory | A. Save ordinary chats locally with configurable retention. | Offer temporary chats and editable memories. Require confirmation unless the person opts into automatic memory for that companion. |
| 2 · Household history | A initially. Keep seven days of security and sensitive-action events. | B later. Optional selected sensor history with defined viewers and expiry. No routine per-person tracking. |
| 3 · Profile unlock | A. Device unlock on personal devices and separate profile unlocks on shared ones. | Optional stricter B, auto-lock controls and private notifications. |
| 4 · Unattended restart | A. Resume essential services after checking current authority and state. | Keep personal data locked. Never replay missed physical actions. |
| 5 · Sync | A. Authorize encrypted categories separately for each device. | Make attachments optional. Keep credentials and device permissions local. |
| 6 · Delete and undo | A initially. Delete active copies across sync and prevent old copies from resurfacing. | Separate Remove download, Delete everywhere and Forget. Preserve conflicting edits. Optional encrypted trash later. |
| 7 · Backups | A. Daily encrypted versions for up to 30 days, plus significant hub configuration changes. | Configurable limits, verification, failure notices, manual export, explicit cloud opt-in and independent copies. |
| 8 · Hub replacement | A for disaster recovery. B for planned migration with both hubs available. | Transfer only supported pairings and credentials after approval. Reconcile revocations and leave exactly one active controller. |

## Proposed storage boundaries

| Data | Where it lives | Recovery and transfer |
| --- | --- | --- |
| Conversations, companion names and memories, tags, favorites, folders and preferences | Encrypted local personal profile, scoped by companion where applicable | Selected categories can sync. Personal backup shows exactly what it contains. Rebuild search indexes locally. |
| Provider keys, passwords, sessions, pairing secrets and operating-system permissions | Protected storage on the device using them | Exclude from ordinary sync and exports. Reconnect providers and grant permissions again. Never put an unlock key beside its backup. |
| Rooms, permitted devices, schedules and household policy | Hub-owned operational storage, separate from personal profiles even on the same PC | Separate encrypted household backup. Restore restrictions before resuming work. Only one hub may run the same routine. |
| Personal encrypted copies stored on a chosen hub | Isolated storage with minimal routing and quota metadata | A household administrator cannot decrypt them. Keep personal backups independent. A household restore must never silently resurrect a deleted sync collection. |
| Room audio, temporary transcripts and unsaved previews | Short-lived processing buffers on approved devices | No ordinary history, logs, sync or backups. Keep diagnostic content collection disabled by default. |

## Engineering work we can start

1. Prototype separate local stores for personal profiles and the household service. Use an established encryption library and platform-protected key storage. Validate lock, logout, profile switching and access after restart. Follow [OWASP guidance on separating data and keys](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html).
2. Exchange versioned changes between authorized clients instead of copying a live database between machines. Use stable identities for profiles, companions and records. Merging data must never invoke tools, run schedules or change permissions.
3. Create a consistent, versioned archive with a content inventory. SQLite is a candidate for local data. Its [backup API](https://www.sqlite.org/backup.html) can snapshot the database. Include selected files from the same logical point in time. Verify the encrypted package and test restoring into a separate location before replacing live data. [CISA's backup guidance](https://www.cisa.gov/sites/default/files/2023-10/StopRansomware-Guide-508C-v3_1.pdf#page=5) supports independent offline copies and restore testing.
4. Exercise two profiles and two households with synthetic data. Simulate a stolen phone, a full disk, an offline deletion, concurrent edits, a lost hub, a stale archive, an interrupted restore and a revoked administrator. Check old and new backups for personal content leaks. Never overwrite the only good copy.
5. Preserve portable export and import. If development data needs transfer, test a read-only import of selected records with synthetic fixtures. Retain display names, message order, folders, tags and favorites. Skip old credentials and grants. No legacy migration is required to start the rebuild.
