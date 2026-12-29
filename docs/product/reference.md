# Windows coverage and exclusions

**Reference snapshot · December 28, 2026** · [Aurora-os at 911e20c](https://github.com/Sktler/Aurora-os/tree/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e)

The [feature inventory](features.md) is organized around user outcomes. This supporting map accounts for 167 GitHub issue records, 127 tracked app C# and XAML files and 53 test files named `*Tests.cs` in the main Windows test project. It maps sources to features by responsibility. A source file, an old issue status or a test name alone cannot establish that an operation works.

## How to use the old repository

- Consult the linked source and tests for behavior, negative cases and vocabulary. Recreate useful checks against the new implementation. Keep old code, credentials, local databases, demo evidence, CI and build instructions in the old repository.
- The [original connector notes](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/docs/android-connector-protocol.md) describe a Windows and Android peer contract. Use the trust and revocation scenarios as input to the new protocol review. They do not define hub membership or browser authority.
- Existing task and reminder [shortcuts](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/MainWindow.xaml.cs#L335) help compose a prompt. Verify delivery, scheduling and cancellation independently. The old [provider overrides](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/App.xaml.cs#L300) have code and tests even though the original issue remains open.
- The [chat tool dispatcher](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/ViewModels/CompanionViewModel.cs#L460), [system tools](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/SystemTools.cs#L130) and [home handler](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/HomeTools.cs#L73) have separate paths. Confirm an actual state change before claiming success. Treat a connection flag and a working vendor integration as different evidence.
- The previous [Emergency Stop](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/App.xaml.cs#L445) clears an active provider credential. Retain that specific action separately from the three new stop controls. The old [updater](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/WindowsUpdaterService.cs#L294) conditionally checks a checksum. Require publisher verification in the new release flow.
- Legacy Android APK tickets inform build and signing checks only. Apply the agreed store-first distribution model. Existing Windows-specific tools stay on supported targets or approved paired endpoints. Do not promise every native feature to a browser.

## Legacy issue index

The numbers below point to the original repository. There were **85 open and 82 closed** issues in this snapshot. Each is listed once under a primary group or an exclusion. Parent issues and their children can overlap. A reference neither reopens an issue nor transfers its old milestone to the rebuild.

| New group | Previously open | Previously closed |
| --- | --- | --- |
| [START](https://github.com/Sktler/aurora-web/issues/1) | [32](https://github.com/Sktler/Aurora-os/issues/32), [189](https://github.com/Sktler/Aurora-os/issues/189) | [6](https://github.com/Sktler/Aurora-os/issues/6), [36](https://github.com/Sktler/Aurora-os/issues/36), [65](https://github.com/Sktler/Aurora-os/issues/65), [72](https://github.com/Sktler/Aurora-os/issues/72), [102](https://github.com/Sktler/Aurora-os/issues/102), [150](https://github.com/Sktler/Aurora-os/issues/150) |
| [TALK](https://github.com/Sktler/aurora-web/issues/2) | [113](https://github.com/Sktler/Aurora-os/issues/113), [178](https://github.com/Sktler/Aurora-os/issues/178), [179](https://github.com/Sktler/Aurora-os/issues/179) | [37](https://github.com/Sktler/Aurora-os/issues/37), [260](https://github.com/Sktler/Aurora-os/issues/260), [264](https://github.com/Sktler/Aurora-os/issues/264) |
| [STOP](https://github.com/Sktler/aurora-web/issues/3) | — | [96](https://github.com/Sktler/Aurora-os/issues/96), [97](https://github.com/Sktler/Aurora-os/issues/97), [98](https://github.com/Sktler/Aurora-os/issues/98), [101](https://github.com/Sktler/Aurora-os/issues/101), [177](https://github.com/Sktler/Aurora-os/issues/177), [188](https://github.com/Sktler/Aurora-os/issues/188), [239](https://github.com/Sktler/Aurora-os/issues/239), [263](https://github.com/Sktler/Aurora-os/issues/263) |
| [PLAN](https://github.com/Sktler/aurora-web/issues/4) | [134](https://github.com/Sktler/Aurora-os/issues/134), [141](https://github.com/Sktler/Aurora-os/issues/141), [142](https://github.com/Sktler/Aurora-os/issues/142), [145](https://github.com/Sktler/Aurora-os/issues/145), [183](https://github.com/Sktler/Aurora-os/issues/183) | — |
| [SIFT](https://github.com/Sktler/aurora-web/issues/5) | [132](https://github.com/Sktler/Aurora-os/issues/132), [181](https://github.com/Sktler/Aurora-os/issues/181) | — |
| [LINK](https://github.com/Sktler/aurora-web/issues/6) | [24](https://github.com/Sktler/Aurora-os/issues/24), [27](https://github.com/Sktler/Aurora-os/issues/27), [186](https://github.com/Sktler/Aurora-os/issues/186) | — |
| [ROOM](https://github.com/Sktler/aurora-web/issues/7) | [143](https://github.com/Sktler/Aurora-os/issues/143), [146](https://github.com/Sktler/Aurora-os/issues/146), [161](https://github.com/Sktler/Aurora-os/issues/161) | [26](https://github.com/Sktler/Aurora-os/issues/26) |
| [VOICE](https://github.com/Sktler/aurora-web/issues/8) | [184](https://github.com/Sktler/Aurora-os/issues/184), [279](https://github.com/Sktler/Aurora-os/issues/279) | [3](https://github.com/Sktler/Aurora-os/issues/3), [215](https://github.com/Sktler/Aurora-os/issues/215), [217](https://github.com/Sktler/Aurora-os/issues/217), [240](https://github.com/Sktler/Aurora-os/issues/240), [261](https://github.com/Sktler/Aurora-os/issues/261), [278](https://github.com/Sktler/Aurora-os/issues/278) |
| [DESK](https://github.com/Sktler/aurora-web/issues/9) | [180](https://github.com/Sktler/Aurora-os/issues/180) | [5](https://github.com/Sktler/Aurora-os/issues/5), [7](https://github.com/Sktler/Aurora-os/issues/7), [49](https://github.com/Sktler/Aurora-os/issues/49), [84](https://github.com/Sktler/Aurora-os/issues/84), [86](https://github.com/Sktler/Aurora-os/issues/86), [109](https://github.com/Sktler/Aurora-os/issues/109), [121](https://github.com/Sktler/Aurora-os/issues/121), [122](https://github.com/Sktler/Aurora-os/issues/122), [218](https://github.com/Sktler/Aurora-os/issues/218), [220](https://github.com/Sktler/Aurora-os/issues/220), [238](https://github.com/Sktler/Aurora-os/issues/238), [241](https://github.com/Sktler/Aurora-os/issues/241), [242](https://github.com/Sktler/Aurora-os/issues/242), [243](https://github.com/Sktler/Aurora-os/issues/243), [244](https://github.com/Sktler/Aurora-os/issues/244), [245](https://github.com/Sktler/Aurora-os/issues/245), [246](https://github.com/Sktler/Aurora-os/issues/246), [247](https://github.com/Sktler/Aurora-os/issues/247), [248](https://github.com/Sktler/Aurora-os/issues/248), [265](https://github.com/Sktler/Aurora-os/issues/265), [266](https://github.com/Sktler/Aurora-os/issues/266), [267](https://github.com/Sktler/Aurora-os/issues/267), [268](https://github.com/Sktler/Aurora-os/issues/268) |
| [MEMORY](https://github.com/Sktler/aurora-web/issues/10) | [114](https://github.com/Sktler/Aurora-os/issues/114), [123](https://github.com/Sktler/Aurora-os/issues/123) | [108](https://github.com/Sktler/Aurora-os/issues/108), [115](https://github.com/Sktler/Aurora-os/issues/115), [262](https://github.com/Sktler/Aurora-os/issues/262) |
| [ENGINE](https://github.com/Sktler/aurora-web/issues/11) | [105](https://github.com/Sktler/Aurora-os/issues/105), [152](https://github.com/Sktler/Aurora-os/issues/152), [156](https://github.com/Sktler/Aurora-os/issues/156) | [80](https://github.com/Sktler/Aurora-os/issues/80), [82](https://github.com/Sktler/Aurora-os/issues/82), [104](https://github.com/Sktler/Aurora-os/issues/104), [219](https://github.com/Sktler/Aurora-os/issues/219), [221](https://github.com/Sktler/Aurora-os/issues/221), [237](https://github.com/Sktler/Aurora-os/issues/237) |
| [DEVICE](https://github.com/Sktler/aurora-web/issues/12) | [129](https://github.com/Sktler/Aurora-os/issues/129), [155](https://github.com/Sktler/Aurora-os/issues/155), [182](https://github.com/Sktler/Aurora-os/issues/182) | [46](https://github.com/Sktler/Aurora-os/issues/46), [76](https://github.com/Sktler/Aurora-os/issues/76), [99](https://github.com/Sktler/Aurora-os/issues/99), [100](https://github.com/Sktler/Aurora-os/issues/100), [165](https://github.com/Sktler/Aurora-os/issues/165), [277](https://github.com/Sktler/Aurora-os/issues/277) |
| [MEDIA](https://github.com/Sktler/aurora-web/issues/13) | [20](https://github.com/Sktler/Aurora-os/issues/20), [21](https://github.com/Sktler/Aurora-os/issues/21), [31](https://github.com/Sktler/Aurora-os/issues/31) | [4](https://github.com/Sktler/Aurora-os/issues/4), [28](https://github.com/Sktler/Aurora-os/issues/28), [38](https://github.com/Sktler/Aurora-os/issues/38), [216](https://github.com/Sktler/Aurora-os/issues/216), [222](https://github.com/Sktler/Aurora-os/issues/222), [252](https://github.com/Sktler/Aurora-os/issues/252) |
| [PEER](https://github.com/Sktler/aurora-web/issues/14) | [25](https://github.com/Sktler/Aurora-os/issues/25), [34](https://github.com/Sktler/Aurora-os/issues/34), [35](https://github.com/Sktler/Aurora-os/issues/35) | — |
| [HOUSE](https://github.com/Sktler/aurora-web/issues/15) | [162](https://github.com/Sktler/Aurora-os/issues/162) | — |
| [RECOVER](https://github.com/Sktler/aurora-web/issues/16) | — | [58](https://github.com/Sktler/Aurora-os/issues/58), [103](https://github.com/Sktler/Aurora-os/issues/103), [173](https://github.com/Sktler/Aurora-os/issues/173) |
| [SYNC](https://github.com/Sktler/aurora-web/issues/17) | [157](https://github.com/Sktler/Aurora-os/issues/157), [158](https://github.com/Sktler/Aurora-os/issues/158) | — |
| [SHIP](https://github.com/Sktler/aurora-web/issues/18) | [22](https://github.com/Sktler/Aurora-os/issues/22), [23](https://github.com/Sktler/Aurora-os/issues/23), [30](https://github.com/Sktler/Aurora-os/issues/30), [169](https://github.com/Sktler/Aurora-os/issues/169) | [39](https://github.com/Sktler/Aurora-os/issues/39), [43](https://github.com/Sktler/Aurora-os/issues/43) |
| [QUALITY](https://github.com/Sktler/aurora-web/issues/19) | [120](https://github.com/Sktler/Aurora-os/issues/120), [170](https://github.com/Sktler/Aurora-os/issues/170) | — |
| [REVIEW](https://github.com/Sktler/aurora-web/issues/20) | — | [2](https://github.com/Sktler/Aurora-os/issues/2) |
| [ASSIST](https://github.com/Sktler/aurora-web/issues/21) | [106](https://github.com/Sktler/Aurora-os/issues/106), [107](https://github.com/Sktler/Aurora-os/issues/107), [110](https://github.com/Sktler/Aurora-os/issues/110), [111](https://github.com/Sktler/Aurora-os/issues/111), [112](https://github.com/Sktler/Aurora-os/issues/112), [116](https://github.com/Sktler/Aurora-os/issues/116), [117](https://github.com/Sktler/Aurora-os/issues/117) | — |
| [WORK](https://github.com/Sktler/aurora-web/issues/22) | [124](https://github.com/Sktler/Aurora-os/issues/124), [125](https://github.com/Sktler/Aurora-os/issues/125), [126](https://github.com/Sktler/Aurora-os/issues/126), [127](https://github.com/Sktler/Aurora-os/issues/127), [128](https://github.com/Sktler/Aurora-os/issues/128), [130](https://github.com/Sktler/Aurora-os/issues/130), [131](https://github.com/Sktler/Aurora-os/issues/131), [133](https://github.com/Sktler/Aurora-os/issues/133), [154](https://github.com/Sktler/Aurora-os/issues/154), [159](https://github.com/Sktler/Aurora-os/issues/159), [167](https://github.com/Sktler/Aurora-os/issues/167), [168](https://github.com/Sktler/Aurora-os/issues/168), [185](https://github.com/Sktler/Aurora-os/issues/185) | — |
| [ROOMS](https://github.com/Sktler/aurora-web/issues/23) | [33](https://github.com/Sktler/Aurora-os/issues/33), [144](https://github.com/Sktler/Aurora-os/issues/144), [163](https://github.com/Sktler/Aurora-os/issues/163) | — |
| [SENSE](https://github.com/Sktler/aurora-web/issues/24) | [136](https://github.com/Sktler/Aurora-os/issues/136), [137](https://github.com/Sktler/Aurora-os/issues/137), [139](https://github.com/Sktler/Aurora-os/issues/139), [140](https://github.com/Sktler/Aurora-os/issues/140), [147](https://github.com/Sktler/Aurora-os/issues/147), [148](https://github.com/Sktler/Aurora-os/issues/148), [149](https://github.com/Sktler/Aurora-os/issues/149), [151](https://github.com/Sktler/Aurora-os/issues/151), [153](https://github.com/Sktler/Aurora-os/issues/153), [160](https://github.com/Sktler/Aurora-os/issues/160) | — |
| [EXTEND](https://github.com/Sktler/aurora-web/issues/25) | [29](https://github.com/Sktler/Aurora-os/issues/29) | — |
| [OS](https://github.com/Sktler/aurora-web/issues/26) | [118](https://github.com/Sktler/Aurora-os/issues/118), [119](https://github.com/Sktler/Aurora-os/issues/119), [135](https://github.com/Sktler/Aurora-os/issues/135), [138](https://github.com/Sktler/Aurora-os/issues/138), [164](https://github.com/Sktler/Aurora-os/issues/164), [166](https://github.com/Sktler/Aurora-os/issues/166) | — |

## Historical records with no new work item

| Old issue | Reason |
| --- | --- |
| [12](https://github.com/Sktler/Aurora-os/issues/12) | Historical Android build error. |
| [14](https://github.com/Sktler/Aurora-os/issues/14) | Prior Android installation record. |
| [16](https://github.com/Sktler/Aurora-os/issues/16) | Prior Android build record. |
| [18](https://github.com/Sktler/Aurora-os/issues/18) | Prior Android upload record. |
| [67](https://github.com/Sktler/Aurora-os/issues/67) | Historical WPF compilation error. |
| [193](https://github.com/Sktler/Aurora-os/issues/193) | Closed record with no actionable feature. |
| [196](https://github.com/Sktler/Aurora-os/issues/196) | Closed record with no actionable feature. |
| [204](https://github.com/Sktler/Aurora-os/issues/204) | Historical demo QA record. Recheck behaviors through individual features. |
| [210](https://github.com/Sktler/Aurora-os/issues/210) | Windows demo build explicitly retired. No release work or carryover ticket. |

Issue 279 remains untouched. The voice group tests accidental activation in the new design only.

## Code and test index

These links identify relevant implementation examples and tests to inspect. When a group has no corresponding Windows test, create checks from its acceptance criteria. For the optional groups, linked files show points of comparison only. Some shared sources appear under multiple groups.


### START

[Start a private profile on a phone or computer](https://github.com/Sktler/aurora-web/issues/1)

[UserProfile.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Models/UserProfile.cs) · [AppSettings.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/AppSettings.cs) · [ProfileManager.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/ProfileManager.cs) · [FirstRunWindow.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/FirstRunWindow.cs) · [ProfileWindow.xaml](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/ProfileWindow.xaml) · [ProfileWindow.xaml.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/ProfileWindow.xaml.cs) · [SetupWindow.xaml](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/SetupWindow.xaml) · [SetupWindow.xaml.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/SetupWindow.xaml.cs) · [StartupPermissionWindow.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/StartupPermissionWindow.cs)

Test references · [AppSettingsStorageTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/AppSettingsStorageTests.cs) · [ProfileFeatureTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/ProfileFeatureTests.cs) · [StartupDialogFocusTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/StartupDialogFocusTests.cs) · [StartupDispatcherTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/StartupDispatcherTests.cs)

### TALK

[Hold a conversation and choose the model or service](https://github.com/Sktler/aurora-web/issues/2)

[App.xaml](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/App.xaml) · [App.xaml.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/App.xaml.cs) · [ChatMessage.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Models/ChatMessage.cs) · [Companion.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Models/Companion.cs) · [CompanionViewModel.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/ViewModels/CompanionViewModel.cs)

Test references · [CompanionProviderTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/CompanionProviderTests.cs) · [CompanionViewModelTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/CompanionViewModelTests.cs)

### STOP

[Apply permissions and three separate stop controls](https://github.com/Sktler/aurora-web/issues/3)

[ActionApprovalCenter.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/ActionApprovalCenter.cs) · [EmergencyStopButtonService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/EmergencyStopButtonService.cs) · [WindowsPermissionService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/WindowsPermissionService.cs)

Test references · [ActionApprovalCenterTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/ActionApprovalCenterTests.cs) · [CompanionToolAccessTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/CompanionToolAccessTests.cs) · [EmergencyStopButtonServiceTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/EmergencyStopButtonServiceTests.cs) · [EmergencyStopTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/EmergencyStopTests.cs)

### PLAN

[Make tasks, reminders and timers work without a model](https://github.com/Sktler/aurora-web/issues/4)

[MainWindow.xaml](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/MainWindow.xaml) · [MainWindow.xaml.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/MainWindow.xaml.cs)

No dedicated matching test file is mapped to this group.

### SIFT

[Review a document and save an approved copy](https://github.com/Sktler/aurora-web/issues/5)

[FileTools.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/FileTools.cs)

Test references · [ActionRecoveryServiceTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/ActionRecoveryServiceTests.cs)

### LINK

[Install a hub, join two homes and revoke a phone](https://github.com/Sktler/aurora-web/issues/6)

[AuroraDeviceIdentityService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/AuroraDeviceIdentityService.cs) · [AuroraDiscoveryService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/AuroraDiscoveryService.cs) · [AuroraPairingRequestFactory.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/AuroraPairingRequestFactory.cs) · [AuroraPairingService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/AuroraPairingService.cs) · [AuroraTrustedDeviceStore.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/AuroraTrustedDeviceStore.cs)

Test references · [AuroraConnectorSecurityTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/AuroraConnectorSecurityTests.cs)

### ROOM

[Control a real room offline and confirm results](https://github.com/Sktler/aurora-web/issues/7)

[HomeTools.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/HomeTools.cs)

Test references · [SmartHomeCatalogTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/SmartHomeCatalogTests.cs)

### VOICE

[Speak a command without triggering a second one](https://github.com/Sktler/aurora-web/issues/8)

[LiveMicrophoneStream.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/LiveMicrophoneStream.cs) · [VoiceInputNormalizer.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/VoiceInputNormalizer.cs) · [VoiceIntentExpander.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/VoiceIntentExpander.cs) · [VoiceService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/VoiceService.cs) · [VoiceTranscriptFilter.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/VoiceTranscriptFilter.cs) · [WakeWordRecognizer.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/WakeWordRecognizer.cs) · [WakeWordService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/WakeWordService.cs)

Test references · [LiveMicrophoneStreamTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/LiveMicrophoneStreamTests.cs) · [VoiceIntentExpanderTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/VoiceIntentExpanderTests.cs) · [VoicePipelineTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/VoicePipelineTests.cs) · [VoiceTranscriptFilterTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/VoiceTranscriptFilterTests.cs) · [WakeWordMatcherTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/WakeWordMatcherTests.cs) · [WakeWordRecognizerTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/WakeWordRecognizerTests.cs) · [WakeWordServiceTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/WakeWordServiceTests.cs)

### DESK

[Preserve the dashboard, settings and desktop companion](https://github.com/Sktler/aurora-web/issues/9)

[SettingsSection.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Models/SettingsSection.cs) · [AuroraOrbLoader.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/AuroraOrbLoader.cs) · [DashboardLayout.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/DashboardLayout.cs) · [EmotionCues.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/EmotionCues.cs) · [Localizer.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/Localizer.cs) · [MicaHelper.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/MicaHelper.cs) · [SystemMetricsService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/SystemMetricsService.cs) · [ThemeCatalog.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/ThemeCatalog.cs) · [DashboardViewModel.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/ViewModels/DashboardViewModel.cs) · [SettingsNavigationViewModel.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/ViewModels/SettingsNavigationViewModel.cs) · [ChatWindow.xaml](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/ChatWindow.xaml) · [ChatWindow.xaml.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/ChatWindow.xaml.cs) · [Converters.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/Converters.cs) · [DialogLayout.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/DialogLayout.cs) · [Globe3D.xaml](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/Globe3D.xaml) · [Globe3D.xaml.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/Globe3D.xaml.cs) · [IntegrationsWindow.xaml](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/IntegrationsWindow.xaml) · [IntegrationsWindow.xaml.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/IntegrationsWindow.xaml.cs) · [LanguagePicker.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/LanguagePicker.cs) · [LocBindingExtension.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/LocBindingExtension.cs) · [LocExtension.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/LocExtension.cs) · [MainWindow.xaml](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/MainWindow.xaml) · [MainWindow.xaml.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/MainWindow.xaml.cs) · [MiniCompanionWindow.xaml](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/MiniCompanionWindow.xaml) · [MiniCompanionWindow.xaml.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/MiniCompanionWindow.xaml.cs) · [ParticleOrb.xaml](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/ParticleOrb.xaml) · [ParticleOrb.xaml.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/ParticleOrb.xaml.cs) · [SettingsView.xaml](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/SettingsView.xaml) · [SettingsView.xaml.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/SettingsView.xaml.cs)

Test references · [ButtonContrastTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/ButtonContrastTests.cs) · [ComboBoxScrollTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/ComboBoxScrollTests.cs) · [CompactPanelLayoutTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/CompactPanelLayoutTests.cs) · [ConversationPanelTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/ConversationPanelTests.cs) · [DashboardLayoutTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/DashboardLayoutTests.cs) · [EmotionCuesTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/EmotionCuesTests.cs) · [LocalizedDialogLayoutTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/LocalizedDialogLayoutTests.cs) · [LocalizerTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/LocalizerTests.cs) · [ParticleOrbTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/ParticleOrbTests.cs) · [SettingsNavigationTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/SettingsNavigationTests.cs) · [ThemeCatalogTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/ThemeCatalogTests.cs)

### MEMORY

[Organize chats and control what companions remember](https://github.com/Sktler/aurora-web/issues/10)

[MemoryStore.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/MemoryStore.cs) · [ConversationBrowserViewModel.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/ViewModels/ConversationBrowserViewModel.cs) · [ChatWindow.xaml](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/ChatWindow.xaml) · [ChatWindow.xaml.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/ChatWindow.xaml.cs) · [MemoryWindow.xaml](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/MemoryWindow.xaml) · [MemoryWindow.xaml.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/MemoryWindow.xaml.cs)

Test references · [ConversationOrganizationTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/ConversationOrganizationTests.cs)

### ENGINE

[Retain AI provider choices, usage controls and image generation](https://github.com/Sktler/aurora-web/issues/11)

[AIProviderCatalog.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/AIProviderCatalog.cs) · [ClaudeClient.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/ClaudeClient.cs) · [GeminiClient.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/GeminiClient.cs) · [GitHubCopilotClient.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/GitHubCopilotClient.cs) · [GroqClient.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/GroqClient.cs) · [IChatEngine.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/IChatEngine.cs) · [ImageGenClient.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/ImageGenClient.cs) · [OpenAIClient.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/OpenAIClient.cs) · [ProviderErrors.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/ProviderErrors.cs) · [UsageBudgetService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/UsageBudgetService.cs) · [ProviderSettingsViewModel.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/ViewModels/ProviderSettingsViewModel.cs) · [ProviderSettingsView.xaml](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/ProviderSettingsView.xaml) · [ProviderSettingsView.xaml.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/ProviderSettingsView.xaml.cs)

Test references · [DemoReliabilityTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/DemoReliabilityTests.cs) · [ImageGenerationToolTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/ImageGenerationToolTests.cs) · [ProviderCatalogTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/ProviderCatalogTests.cs) · [ProviderSettingsViewModelTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/ProviderSettingsViewModelTests.cs) · [UsageBudgetTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/UsageBudgetTests.cs)

### DEVICE

[Preserve approved computer controls and external tools](https://github.com/Sktler/aurora-web/issues/12)

[ActionAuditLog.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/ActionAuditLog.cs) · [ActionRecoveryService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/ActionRecoveryService.cs) · [AppAdapterService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/AppAdapterService.cs) · [McpService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/McpService.cs) · [SystemTools.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/SystemTools.cs) · [TerminalTools.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/TerminalTools.cs) · [WindowsAutomationService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/WindowsAutomationService.cs) · [CapabilitiesView.xaml](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/CapabilitiesView.xaml) · [CapabilitiesView.xaml.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/CapabilitiesView.xaml.cs) · [CapabilitiesWindow.xaml](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/CapabilitiesWindow.xaml) · [CapabilitiesWindow.xaml.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/CapabilitiesWindow.xaml.cs)

Test references · [ActionAuditLogTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/ActionAuditLogTests.cs) · [AppAdapterServiceTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/AppAdapterServiceTests.cs) · [BrowserApprovalTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/BrowserApprovalTests.cs) · [TerminalToolsTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/TerminalToolsTests.cs)

### MEDIA

[Restore speech, camera, media, weather and search integrations](https://github.com/Sktler/aurora-web/issues/13)

[AudioDeviceCatalog.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/AudioDeviceCatalog.cs) · [CameraService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/CameraService.cs) · [CameraTools.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/CameraTools.cs) · [GoogleAuthClient.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/GoogleAuthClient.cs) · [LocationService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/LocationService.cs) · [MediaControlService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/MediaControlService.cs) · [SpeakerRecognitionService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/SpeakerRecognitionService.cs) · [SpeechFormatter.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/SpeechFormatter.cs) · [SpotifyAuthClient.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/SpotifyAuthClient.cs) · [SpotifyClient.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/SpotifyClient.cs) · [SystemVolumeControl.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/SystemVolumeControl.cs) · [WeatherClient.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/WeatherClient.cs) · [WebSearchClient.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/WebSearchClient.cs) · [MusicPlayerViewModel.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/ViewModels/MusicPlayerViewModel.cs)

Test references · [AudioDeviceTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/AudioDeviceTests.cs) · [CameraServiceTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/CameraServiceTests.cs) · [SpeechFormatterTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/SpeechFormatterTests.cs) · [SpotifyMusicTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/SpotifyMusicTests.cs) · [WeatherClientTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/WeatherClientTests.cs)

### PEER

[Keep phone access, independent apps and device pairing](https://github.com/Sktler/aurora-web/issues/14)

[AuroraConnectorModels.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Models/AuroraConnectorModels.cs) · [AuroraConnectorProtocol.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/AuroraConnectorProtocol.cs) · [AuroraConnectorSession.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/AuroraConnectorSession.cs) · [PhoneLinkPage.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/PhoneLinkPage.cs) · [PhoneLinkService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/PhoneLinkService.cs)

Test references · [AuroraConnectorProtocolTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/AuroraConnectorProtocolTests.cs) · [PhoneLinkServiceTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/PhoneLinkServiceTests.cs)

### HOUSE

[Complete household integrations and routine management](https://github.com/Sktler/aurora-web/issues/15)

[DiscoveredDevice.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Models/DiscoveredDevice.cs) · [HomeAssistantClient.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/HomeAssistantClient.cs) · [HubitatClient.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/HubitatClient.cs) · [SmartHomeCatalogService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/SmartHomeCatalogService.cs) · [SmartThingsClient.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/SmartThingsClient.cs) · [IntegrationsViewModel.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/ViewModels/IntegrationsViewModel.cs)

Test references · [SmartHomeCatalogTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/SmartHomeCatalogTests.cs)

### RECOVER

[Protect credentials and recover access without restoring old authority](https://github.com/Sktler/aurora-web/issues/16)

[AuroraRecoveryService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/AuroraRecoveryService.cs) · [DeveloperPasswordStore.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/DeveloperPasswordStore.cs) · [DeveloperResetVerifier.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/DeveloperResetVerifier.cs) · [InstallationSecurityService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/InstallationSecurityService.cs) · [ProfilePasswordStore.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/ProfilePasswordStore.cs) · [ProfileRecoveryCodeStore.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/ProfileRecoveryCodeStore.cs) · [LockdownWindow.xaml](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/LockdownWindow.xaml) · [LockdownWindow.xaml.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/LockdownWindow.xaml.cs) · [RecoveryCodeWindow.xaml](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/RecoveryCodeWindow.xaml) · [RecoveryCodeWindow.xaml.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/RecoveryCodeWindow.xaml.cs)

Test references · [AuroraRecoveryServiceTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/AuroraRecoveryServiceTests.cs)

### SYNC

[Back up, restore and sync selected private data](https://github.com/Sktler/aurora-web/issues/17)

[RecoveryStorageSettings.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/RecoveryStorageSettings.cs)

No dedicated matching test file is mapped to this group.

### SHIP

[Verify installers, signed updates and recovery across platforms](https://github.com/Sktler/aurora-web/issues/18)

[AssemblyInfo.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Properties/AssemblyInfo.cs) · [WindowsUpdaterService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/WindowsUpdaterService.cs)

Test references · [WindowsUpdaterServiceTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/WindowsUpdaterServiceTests.cs)

### QUALITY

[Validate accessibility, platform coverage and replacement readiness](https://github.com/Sktler/aurora-web/issues/19)

[DiagnosticsWindow.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Views/DiagnosticsWindow.cs)

Test references · [DemoPresentationTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/DemoPresentationTests.cs) · [DemoWindowRegressionTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/DemoWindowRegressionTests.cs) · [XamlWellFormedTests.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/tests/AuroraUpdater.Tests/XamlWellFormedTests.cs)

### REVIEW

[Review privacy, misuse and household readiness before wider trials](https://github.com/Sktler/aurora-web/issues/20)

[ActionApprovalCenter.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/ActionApprovalCenter.cs)

No dedicated matching test file is mapped to this group.

### ASSIST

[Explore richer companion workflows and model selection](https://github.com/Sktler/aurora-web/issues/21)

[Companion.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Models/Companion.cs)

No dedicated matching test file is mapped to this group.

### WORK

[Expand research, editing and connected productivity](https://github.com/Sktler/aurora-web/issues/22)

[FileTools.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/FileTools.cs)

No dedicated matching test file is mapped to this group.

### ROOMS

[Expand rooms, equipment and cross-home routines](https://github.com/Sktler/aurora-web/issues/23)

[SmartHomeCatalogService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/SmartHomeCatalogService.cs)

No dedicated matching test file is mapped to this group.

### SENSE

[Explore voice, vision and multimodal conversations](https://github.com/Sktler/aurora-web/issues/24)

[CameraTools.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/CameraTools.cs)

No dedicated matching test file is mapped to this group.

### EXTEND

[Design a public extension system and optional hosting services](https://github.com/Sktler/aurora-web/issues/25)

[McpService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/McpService.cs)

No dedicated matching test file is mapped to this group.

### OS

[Explore Aurora as an optional operating system assistant](https://github.com/Sktler/aurora-web/issues/26)

[SystemMetricsService.cs](https://github.com/Sktler/Aurora-os/blob/911e20cb271c5c45fd9e3dc39b6a2f1fbea4997e/Aurora.App/Services/SystemMetricsService.cs)

No dedicated matching test file is mapped to this group.
