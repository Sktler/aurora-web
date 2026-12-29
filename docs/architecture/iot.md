# Aurora IoT architecture

**Architecture decisions for Sky and Alex · December 26, 2026**

Imagine two households. One buys a single light and wants to control it with Aurora. The other already has Home Assistant, motion sensors and working routines. The first needs a simple path to direct control. The second needs a way to add Aurora without resetting devices or running the same routine twice.

All eight recommendations and related suggestions were accepted. The [decision record](#decision-record) distinguishes starting behavior from later extensions. Hardware support still requires physical testing. The alternatives below preserve the reasoning behind the choices.

## What we can rely on

- [Application decisions](application.md#decision-record) let a standalone installation use existing Home Assistant, Hubitat and SmartThings connections. New direct pairing and unattended household routines start on the lightweight Aurora hub. Later, a personal app can become the initial controller and transfer eligible devices to a hub.
- [Household permissions](trust.md#decision-record) apply to screens, voice, AI requests and routines. A shared microphone has limited room permissions. Support on-device recognition and encrypted local streaming. Legacy unencrypted audio remains deferred.
- [Data decisions](data.md#decision-record) permit essential routines to resume after state checks. Keep seven days of security and sensitive-action events. Historical sensor collection is off initially. Routine operation must not create a timeline of individual residents.

## Device discovery

### 1. When should Aurora look for new equipment?

**A · Guided discovery.** An authorized person chooses **Add device**, scans a code, enters a setup number or imports selected devices from an existing integration. Open a short discovery window and explain why nearby-device permissions are needed. Confirm the physical device, room and intended use. Keep listening for state changes from devices already linked.

**B · Optional background suggestions.** Also let the hub notice newly advertised compatible equipment and offer it to administrators. Useful for expanding homes, with more background network activity and the possibility of detecting a neighbor's device. Do not enroll equipment automatically or retain a list of unrelated devices.

### 2. What if Aurora finds the same lamp twice?

**A · One confirmed device, one active control connection.** Show likely duplicates and let an administrator identify the physical lamp. Use a safe identification action when supported. Keep both sources visible, choose one for control and retain the lamp’s room and routines when changing it. Two lamps called Kitchen are insufficient evidence of a match.

**B · Also permit a designated backup connection.** Allow a second verified route for specific low-risk actions when the first is known to be unavailable before sending. Never switch after an uncertain result or permission denial. Never cross from local to cloud without explicit permission. Both routes must refer to the same device and support the same action and restrictions.

**Practical consequence.** A command from one tap, voice request or sensor event should produce one intended action. If a routine already exists in another controller, offer to leave it there or help the owner recreate and test it before they disable the original. Do not silently claim another system’s rules.

## Protocols and integrations

### 3. What must work directly in a home with no other controller?

**A · Start with Matter over Wi-Fi or Ethernet.** Demonstrate direct setup with a compatible light, using a phone to assist the hub during pairing. Test a manual setup code as well as a QR code. Show device state and keep working without internet after setup.

**B · Add Matter over Thread next.** Check for a compatible Thread border router and explain when one is needed. Test additional hardware combinations, including battery-powered sensors. Thread support follows the first Wi-Fi and Ethernet path.

Matter is the common device language. Wi-Fi, Ethernet and Thread carry it. Bluetooth Low Energy commonly helps at setup. A Thread border router connects a Thread network to the home network. The Aurora application can control Matter devices without being that router. A Wi-Fi logo alone says nothing about Matter support. See the [Connectivity Standards Alliance FAQ](https://csa-iot.org/all-solutions/matter/matter-faq/) and [Thread Group overview](https://www.threadgroup.org/newsroom/blog/what-is-a-thread-border-router-and-how-is-it-different-from-a-hub-or-a-bridge).

**What “local” means.** Show setup requirements separately from everyday operation. Record whether a device needs a vendor account, an internet connection for setup or a cloud service for specific commands. Test each claim with internet access disabled. A local connection to a bridge proves only the first part of the route.

### 4. Should Aurora manage Zigbee and Z-Wave radios itself?

**A · Connect existing systems first.** Let a compatible controller expose its supported equipment. Show exactly which commands are available and whether the full path needs internet. An existing household can retain working radio networks. A new customer with only a Zigbee bulb still needs a compatible controller.

**B · Also offer direct radio support.** Choose one tested Zigbee coordinator model first, then evaluate a Z-Wave adapter for each intended sales region. Support pairing, removal, network backup, migration and diagnostics before advertising direct control. Users moving equipment from another network may have to pair again.

| Technology | Suggested role | Proof required |
| --- | --- | --- |
| Matter | First direct integration. Use sharing where supported for devices already on another platform. | Check local IPv6 and multicast discovery, fresh pairing, sharing, removal and recovery. Test networks with separate guest or IoT segments. See [Matter deployment notes](https://www.home-assistant.io/integrations/matter/). |
| [Zigbee](https://www.home-assistant.io/integrations/zha/) | Existing bridge first, optional direct coordinator later. | Verify specific models, radio firmware, join, removal and recovery. |
| [Z-Wave](https://www.home-assistant.io/integrations/zwave_js/) | Existing controller first. | Verify region, adapter, security support and migration before recommending a purchase. |
| Home Assistant, Hubitat and SmartThings | Preserve all three integrations. | Identify each integration instance separately. Test actual device behavior. Aurora’s current SmartThings connection uses a cloud API. A local controller can itself depend on cloud equipment. |
| [MQTT](https://www.home-assistant.io/integrations/mqtt/) | Optional later integration for hobbyists and custom sensors through a message broker. | Explicitly map allowed messages to devices. Authenticate publishers, limit permissions and distinguish old retained values from new events. |

## Automation

### 5. How should someone create a routine?

**A · Guided rules and scenes.** A scene sets several devices to known states. A routine adds a trigger and conditions. Offer templates, a plain-language preview, a test without changing equipment and a visible enable switch. AI can draft the same rule from a sentence. The person reviews and authorizes the saved rule. The hub runs it locally without calling AI every time.

**B · Also offer a visual editor.** Add branching, multiple triggers, waits and reusable scenes. It can express more complex behavior. It also needs loop prevention, cancellation, clear permission checks and a way to explain why any step ran or stopped. Keep arbitrary user scripts outside the initial design.

**Example.** When the hall sensor reports motion after sunset, set the hall lamp to 20%. After five minutes without motion, turn it off only if this routine turned it on and nobody changed it since. A pet may trigger this lamp. Motion or a familiar voice never proves an adult is present.

### 6. What wins when a person and a routine disagree?

**A · Respect manual changes.** For ordinary comfort controls, an observed manual change cancels the routine's pending adjustment for that device. Resume at the next independent trigger or when a person resumes the routine. If the integration cannot identify who changed a value, treat an unexpected change as a reason to pause. Keep two routines from repeatedly undoing each other.

**B · Offer explicit hold periods and priorities.** A resident could pause the lighting schedule until morning or choose which routine wins a conflict. Display the winning rule, expiry and the way to cancel it. Priorities never override safety limits, Emergency Stop, required approvals or equipment interlocks.

**For either choice.** A routine has a responsible member and a finite set of authorized targets. Recheck each step, including inside nested scenes. Pause when authority is revoked, the device is replaced or required state is stale. Re-evaluate current conditions after reboot. Do not replay missed commands or old timers. Label partial results and avoid automatically reversing an uncertain physical action.

## Hardware support

### 7. Which equipment should get the first direct-control tests?

**A · Start with lights, buttons and sensors.** Test on/off and brightness on one light, a button and motion or contact input. A plug needs a declared load before automation. An unknown load stays restricted. Keep existing integration capabilities in the preservation plan. Validate sensitive functions separately with simulated devices before physical testing.

Expand in stages from lights, dimmers, buttons and switches to environmental and contact sensors, then plugs, fans, media and blinds. Follow with climate controls and irrigation, then security devices and finally specialist equipment such as appliances, robotic vacuums and energy systems. Keep existing integration functionality in the preservation plan throughout.

**B · Expand the first test group.** Include blinds, heating and cooling, access control or cameras earlier. Each category needs separate permission rules, supported operations, privacy and failure tests. A lock reporting its state and a lock accepting an unlock request are separate capabilities. Earlier testing does not authorize high-impact remote or unattended actions.

### 8. Which hardware will we promise to support?

**A · Bring your own equipment.** Start with users' own computers and devices. Publish compatibility per feature with tested, community-confirmed, experimental, partial and unsupported results. Record exact host, operating system, radio, device model and firmware.

**B · Recommended kits later.** Publish combinations of tested, commercially available computers, microphones, radio adapters and accessories with step-by-step setup and recovery guidance.

**C · Leave branded hardware open.** A preconfigured Aurora appliance would add supplier, update, support, returns and regional obligations. Review the business case and [NIST’s consumer IoT baseline](https://csrc.nist.gov/pubs/ir/8425/final) before committing to production.

## Decision record

| Decision | Starting direction | Extension and guardrails |
| --- | --- | --- |
| 1 · Discovery | A. Guided setup, code entry and selected imports. | Optional B later. Background suggestions require opt-in. Discovery never authorizes control. |
| 2 · Multiple connections | A. Confirm duplicates, use a single active connection. | Controlled B later. Verify the alternate path before sending. No retries after an uncertain physical result or bypassing denials. |
| 3 · Direct Matter | A. Start with Matter over Wi-Fi and Ethernet. | Design for Thread now and add it later. Label fully local, internet needed for setup, internet needed for operation and mixed functionality. |
| 4 · Radios | A. Retain Home Assistant, Hubitat and SmartThings. Use existing controllers first. | B is a long-term goal. Add direct Zigbee and region-appropriate Z-Wave support. Plan for optional MQTT and selected Bluetooth integrations. |
| 5 · Automation | A. Commands, scenes and guided rules, including AI-assisted drafts with preview, permission checks and approval. | B later. Add a visual editor. Saved routines run on the hub without requiring a model. |
| 6 · Conflicts | A. Respect manual changes and cancel conflicting pending steps. | Optional B later. Priorities and timed holds stay within safety rules. Prevent loops, honor Emergency Stop and recheck revocation. |
| 7 · Equipment | A. Lights, buttons and sensors first. | Expand in stages, accounting for a plug’s actual load and separate approval requirements for sensitive actions. |
| 8 · Hardware | A. Use existing equipment and publish compatibility by feature. | B later. Recommend tested hardware kits. C remains open. No commitment to manufacture hardware. |

## Proposed engineering design

1. Give each physical device a stable identity within one hub. Record its endpoints, such as the individual outlets on a power strip, and each verified source separately. Store names for display only. Keep raw vendor details local and out of AI requests by default.
2. Describe the operations the device supports, the current user's narrower permissions, allowed parameter ranges and the consequences of the actual equipment. A new capability after a firmware update needs review. Keep the last observed state and its age separate from the last command.
3. Use one authorization and execution path for screen, voice, AI and routine actions. The chosen adapter translates permitted requests into protocol operations. A successful API response can mean accepted. Confirm a change from reported state when available. Otherwise show unconfirmed. Never retry an uncertain physical action blindly.
4. Give the hub a local scheduler and event subscriptions. Suppress duplicates, bound repeated triggers and stop loops. Use a fresh state check when a connection returns. Keep security-event records short and make diagnostic traces content-free by default. A separate external app can still act outside Aurora's authority.
5. Track device removal and transfer explicitly. Routine references should become unavailable on removal. A replacement with the same name must never inherit grants. A planned hub move can transfer supported pairings only after approval, with one active Aurora controller after handoff.

## First working demonstration

Use a lightweight host, phone, compatible Matter light and existing controller for a motion sensor. Simulate the sensor if necessary and label that test accordingly. Run the same command from the app and a permitted room voice endpoint.

| Scenario | Expected result |
| --- | --- |
| Add the light, then expose it through a second integration | Confirm identity and choose one active connection. One command produces one operation. |
| Cut internet after setup | Local controls and the approved hall rule work. Internet-dependent paths report unavailable. |
| Trigger motion twice, then manually change brightness | The timer updates without duplicate commands. The resident's adjustment survives. |
| Lose the connection after sending a change | Obtain fresh state or show unconfirmed. No second command through another integration. |
| Revoke the rule owner's access, restart the hub or restore an old backup | No expired command executes. Suspended authority remains suspended and stale readings cannot trigger actions. |
| Replace a lamp with a plug using the same name | No prior grants or routines transfer automatically. |
| Ask a room speaker to unlock a simulated door through a scene | Reject the restricted action even when hidden inside another rule. |
