# Aurora accounts, devices and household access

**Accepted direction · December 2026**

Aurora opens a local profile without a server or Aurora account. One profile can belong to several independent households. The person can separately choose a hub to store encrypted copies of selected personal data. Running a household gives nobody the right to read those copies.

## Decision record

The eight decisions below establish the starting scope. Later capabilities stay off by default. The procedures that follow are proposals pending implementation and security review.

| Decision | Starting point | Optional extension or limit |
| --- | --- | --- |
| 1 · Personal data | Local profiles by default. Allow opt-in end-to-end encrypted sync through a hub the person chooses. | The person selects data and devices. Joining a hub never enables sync. A hub administrator can manage storage without access to plaintext. |
| 2 · Recovery | A, with optional recovery email. Keep member reentry, owner recovery and personal data recovery independent. | Require a code sent to a verified email address plus approval from the member’s existing trusted device or a local administrator. The reset cannot transfer ownership, enroll a device or unlock encrypted data. |
| 3 · Ownership | A. One transferable owner with delegated administrators. | The owner controls administrator appointments, recovery policy, transfer and deletion. Preserve exactly one owner during transfer. |
| 4 · Enrollment | A. Claim the hub at its host and approve new devices locally. Remote access requires a separate grant per member and device. | Plan for B. A hub may later allow verified invitations from away, subject to explicit approval and a secure connection. |
| 5 · Browser and shared displays | A. Ordinary hub sessions for browsers, limited room identities for shared displays. Sensitive approvals require an enrolled personal app. | Consider personal browsers for specific approvals once origin, enrollment, verification and revocation are reliable. Browser approval never grants automatic access to sync keys. |
| 6 · Roles | A. Owner, Administrator, Member, Child and expiring Guest templates, narrowed by room, device, action, time and location. | Add custom roles and exceptions with an effective access preview. Denials and safety restrictions take priority. Nobody can delegate authority they lack. |
| 7 · Sensitive remote actions | A. Allow selected low-risk remote controls. Block remote unlocking, alarm disarming and other high-impact physical changes initially. | Review each candidate separately. Require owner opt-in, eligible users and devices, fresh confirmation and a safety review. Decide camera access separately. Some actions may stay local. |
| 8 · Activity visibility | A. People can see their own activity. Authorized administrators see a short local record of security events and sensitive actions. | Allow optional, visible diagnostics with explicit scope, viewers, retention and deletion. Require affected users' consent for personal detail. Exclude private chats, raw audio, keys and covert tracking. |

**Across future versions.** A software update must never broaden existing grants. A hub advertises its supported features and records which options the owner enabled. Each client and the hub reject unsupported sensitive operations. New permissions start disabled. Test earlier clients against a newer hub before enabling an extension.

## How membership works

- **First owner.** Claim the hub directly at its host with a one-time setup secret. Establish an offline owner recovery method there. Transfer requires fresh verification and the successor's acceptance. Keep the current owner until the change succeeds. Invalidate previous owner-only sessions, privileges and recovery material on transfer.
- **Joining.** An owner or authorized administrator issues a short-lived, single-use invite to one member. Verify the hub identity and approve the first device in person. A trusted personal device may approve another device for that same person locally. Wi-Fi, an email message or a synchronized passkey alone cannot establish device trust.
- **Away from home.** A network route makes the hub reachable. The remote grant permits use by an enrolled member and device. Each action must still be allowed. In the future, let a verified sponsor approve remote enrollment separately, with an independent way to check the invitation and hub identity. Keep initial owner setup and owner recovery at the host.
- **Personal access.** Joining, leaving or owning a household has no effect on other memberships. A hub administrator can reissue membership access. Only the person can add a reader of their encrypted data.

## Personal sync

### What a person would do

1. Open **Personal → Sync**, choose one available hub and select categories such as conversations, companion memories and preferences. Show what the hub will learn and how to turn syncing off. Default to no selection. Keep provider keys, access grants, local permissions, device credentials and recovery secrets out of the sync payload.
2. The installed app prepares a private encrypted collection and offers an offline personal recovery key. Confirm the recovery setup before relying on sync. Store the key separately from the hub owner code and any backups.
3. On a second installed app, connect to the chosen hub. Complete the hub's own access checks. Separately authorize the new reader using an already trusted personal app or the personal recovery key. Verify the intended device independently of the hub. The hub cannot add itself as a reader.
4. Continue working offline against a local copy. On reconnect, verify changes before applying them. Keep both versions of unresolved edits, honor deletions and flag stale or conflicting history. Never transmit an old permission, automation or command as a side effect of restoring personal data.

### What the hub can and cannot do

The installed app encrypts content and sensitive labels before upload. Only authorized personal clients hold the secrets needed to decrypt it. The chosen hub authenticates storage requests, enforces quotas and holds encrypted records. Design for a host operator who can read or change server files, replace the server and alter account records. A hub-supplied list of devices or a password reset is insufficient to authorize a reader.

The operator may see who uses the service, source addresses, timing, record sizes and storage totals. They can deny service, withhold updates, return an older copy, retain encrypted copies or delete them. Minimize this information. Verify authenticity and track the most recent known state on clients. A newly restored device may lack independent evidence of freshness. Preserve local data on uncertainty. Keep a separate encrypted backup under the person's control.

**Endpoint boundary.** Start with independently distributed and verified installed clients. A hub can change the [web code it serves](https://syssec.cispa.de/papers/trust-on-reload-www2026.pdf). Keep personal decryption keys, recovery keys and private sync content out of that page. The browser can still use household functions. Future private web access needs independently trusted client delivery. Someone with administrative control of an unlocked personal endpoint could read its data, including when that endpoint shares a computer with the hub operator.

**AI boundary.** Keep indexing, search and personal memory retrieval on authorized devices. A hub-hosted AI cannot privately process encrypted history under this design. Sending an excerpt to a model, a household tool or a separate provider is a distinct disclosure. Show the destination and require permission. Never silently send decrypted data for processing when a local operation fails.

### Changing devices or hubs

- **Lost phone.** Revoke its membership enrollment at each hub and remove it from the personal sync group separately. Use a reviewed end-to-end encryption system that excludes revoked readers from new content. Previous copies cannot be recalled. Account for offline writers and stale device lists before promising a revocation guarantee.
- **Leaving a household.** If it hosts sync, the storage service may become unavailable immediately. Retain the local profile. Offer a separate backup and a move to another hub from an authorized personal device. A new hub receives no credentials for the old hub.
- **Switching or disabling sync.** Verify the destination copy before retiring the old one. Stop writes to the old destination. Offer deletion, show whether it was acknowledged and explain backup retention. A host operator can retain copies. Turning off sync preserves the local profile.
- **Implementation gate.** Select a maintained, independently reviewed multi-device encryption system before handling real data. Review device verification, key recovery, revocation, offline conflicts and protection against stale or substituted state. Do not design a new cryptographic protocol for Aurora.

## Recovery and email

### What restores what

| Lost access | How to get back in | What remains protected |
| --- | --- | --- |
| Ordinary hub sign-in | Use a one-time code sent to the member’s previously verified address **and** have the same request approved by that member’s existing trusted device **or** an authorized local administrator. | This resets sign-in only. New enrollment, remote permission and personal sync still require their own checks. |
| Local member reentry | If there is no email, preserve the original in-person path. An authorized administrator verifies the person locally, revokes lost access and issues a fresh invitation with reviewed permissions. | This cannot reset a protected sign-in without both proofs. Never downgrade a pending request or copy privileged roles, existing device approvals or personal keys into a new membership. |
| Sole owner loses access | At the physical host, use the offline owner recovery code. Invalidate old owner sessions and replace the used code. | No administrator or mailbox can promote itself to owner. Losing every owner recovery option may require a hub reset. |
| Private history or settings | Use another authorized personal device, or combine the separate personal recovery key with an available encrypted copy from sync or a backup. | A key cannot recreate deleted copies. If every authorized client and the recovery key are lost, even Aurora staff cannot recover the encrypted contents. |

### Proposed email flow

1. **Set up.** The household opts in by configuring an outgoing mail service on its hub, such as its existing SMTP provider. Each member separately verifies a recovery address. Require fresh verification for changes and notify the prior address. Disclose that the operator and mail provider may learn addresses and timing. Avoid including household details or personal content.
2. **Request.** Use the known hub over a trusted connection. The hub returns a consistent response regardless of whether the account exists. Rate-limit requests and guesses. Issue a short-lived, single-use code bound to one hub, member and recovery request. Keep codes out of logs. Never email a personal encryption key or the offline owner code.
3. **Confirm.** After a valid code, show the requesting device, hub and account to the approver. Require fresh verification in the member's existing trusted app or by an authorized administrator locally. The requesting untrusted device cannot approve itself. Reject expired, mismatched, revoked and replayed approvals. An email link alone never completes recovery.
4. **Finish.** Recheck both proofs before allowing only the affected sign-in credential to be replaced. Expire other recovery attempts, invalidate prior sign-in sessions and pending approvals, notify the member and require a fresh login. Do not auto-enroll the requester or restore previous remote access to a replacement device. Review and revoke lost devices separately.
5. **Stay local.** Outgoing mail requires no Aurora-operated service or public hub endpoint. The user must already have a route to the hub. A delivery failure leaves the email reset incomplete. A separate, in-person invitation can restore household access without resetting that credential. Standalone profiles have no hub mailbox dependency.

[NIST distinguishes emailed recovery codes from email authentication](https://pages.nist.gov/800-63-4/sp800-63b.html). Aurora's additional approval is a product decision. Follow [OWASP password reset guidance](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html) for limited reset sessions, abuse prevention and notification. [Mozilla's sync recovery guidance](https://support.mozilla.org/en-US/kb/how-change-or-reset-your-mozilla-account-password) illustrates why changing a sign-in credential and recovering encrypted data are separate operations.

## Architecture boundaries

**For household access, identify the person, the approved client and the specific hub together.** A household appliance, voice endpoint or automation has its own limited identity. A companion or AI model can propose actions within the caller's permissions. It cannot grant permission.

| Record | Scope and purpose |
| --- | --- |
| Personal profile | Local to a person on an installation. Owns private settings, companion data, credential references and a private list of hub links. |
| Personal sync | A profile's optional storage destination, selected categories, independently authorized personal readers and client-side recovery state. Keep private keys on personal devices. A hub has no permission to authorize a new reader. |
| Recovery request | One hub, one member, a short expiry, one verified code result and one independent approval. It can end only in a limited credential reset, cancellation or expiry. |
| Hub link | Connects one profile to a verified hub and that hub's member ID. Use separate credentials and identifiers for each hub. Names, email addresses and network addresses are insufficient to establish identity. |
| Membership | The hub records the person, role, restrictions, status and expiry. One member can have several devices. The same phone can belong to different memberships without sharing grants. |
| Enrollment and session | An enrollment remembers a device for one membership. A session represents an active sign-in and expires. Use a separate limited session for an ordinary browser. Store remote permission independently and make it revocable. |
| Permission and approval | A permission states who may do what to which resource under which conditions. An approval confirms an already permitted request for its exact hub, actor, device, action, target, parameters and expiry. |
| Routine | Store the responsible member, allowed targets and actions. Recheck current rights for each step. Pause routines that lose authority until an eligible person reviews them. |

### How a request is decided

1. Verify the selected hub and signed-in actor. Derive the membership from the verified session. A mismatched or ambiguous target stops the request.
2. Check the active membership, permitted client type, current enrollment where required, remote grant and expiry. A VPN connection alone establishes no privilege. A remote path must not bypass local-only rules.
3. Check the target, action and parameters against household rules, device limits, the actor's grants and any companion restrictions. Missing permission or an explicit denial blocks the action. A grant for one lamp cannot authorize the entire room.
4. Apply safety limits before asking for approval. A blocked request stays blocked. A permitted sensitive action needs fresh, one-time verification on an eligible device. Do not turn speech near a microphone into an unlock prompt.
5. Recheck at execution. The hub controls household equipment. The target personal device separately authorizes and executes local actions. Report the actual result. Never replay uncertain physical operations automatically.
6. End affected sessions, subscriptions and pending approvals on revocation. Signing out ends a session. Removing a device cancels its enrollment. Removing a member cancels all their access to that hub. The hub cannot erase an offline device's existing copies or revoke access to a different hub.

### Scenarios to test together

| Situation | Expected outcome under the starting rules |
| --- | --- |
| A phone belongs to Home as owner and Cabin as guest. Both have a front door. | An approval from Home cannot operate Cabin. A delayed response remains in the original context after switching. |
| A child's profile and an adult's profile share a computer. | Switching profiles clears the adult's active approvals and private view. The child's limits apply to Aurora features within that membership. A hub cannot impose parental controls on an unrelated standalone installation. |
| A visitor, TV or pet activates the room microphone. | Only an explicitly enabled low-risk room command may run. No recognized voice unlocks a profile, reveals private information or authorizes a lock. |
| A guest's visit ends during an open connection. | The hub stops access immediately at expiry, closes subscriptions and rejects previously prepared actions. No pending action runs after reconnection. |
| A phone is stolen while away. | Revoke the phone at each enrolled hub and remove it from the personal sync group. Keep other devices working. Test exclusion from subsequent data, including stale offline clients, without promising to erase old copies. |
| An administrator leaves and had set up a routine. | Remove their permissions, including approval rights. Suspend the affected routine for review. Keep manual equipment controls available. |
| The hub operator creates a new membership or changes the page it serves. | The new user can neither add a personal sync reader nor obtain keys through the hub page. Synthetic private content is absent from server files, logs, diagnostics, backups and household AI prompts. |
| Someone has only the email code or only an administrator's approval. | Reject both. Accept code plus either eligible approver only for the same live request. Test expired codes, a second use, an approval from another hub and a revoked approver. No implicit sign-in or enrollment follows. |
| A member loses their only phone. | A valid code and local administrator approval can restore hub sign-in. Use a separate personal key with an encrypted copy to restore history. Without that key or another authorized client, private content stays locked. |
| Mail delivery or internet access fails. | A failed delivery never completes a reset. Verify offline owner recovery, new local invitations, local profiles and authorized home control still work. |
| Ownership transfers or a sync hub disappears. | Exactly one owner retains authority. The prior owner's recovery material fails. No personal keys transfer. Test a move from a surviving personal device, a stale backup and a deletion made while another device was offline. |
| A new hub version adds an optional capability. | Older memberships acquire no new access. Test browser approval, custom roles, remote high-impact requests and expanded logs with the option disabled and with stale clients. |

### Engineering notes

The current [profile switch](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/ProfileManager.cs#L99) changes application-wide state. The [approval center](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/ActionApprovalCenter.cs#L46) stores some tool grants across the process. Replace these assumptions with operations scoped to the correct profile, hub and session. Preserve one-time, session and persistent grant behavior where appropriate, including [fresh confirmation for browser and shell actions](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/BrowserApprovalTests.cs#L28), [connector revocation](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/AuroraConnectorSecurityTests.cs#L13) and [speaker suggestions](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/SpeakerRecognitionService.cs#L10).

Use [NIST authentication and recovery guidance](https://pages.nist.gov/800-63-4/sp800-63b.html) and its [network trust principles](https://csrc.nist.gov/pubs/sp/800/207/final) as design references. Review [OWASP authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html), [approval of individual operations](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html) and [logging guidance](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) when writing the tests.

Use the [architecture overview](overview.md) and [deployment decisions](deployment.md#decision-record) for installation, private connectivity and upgrade rules.
