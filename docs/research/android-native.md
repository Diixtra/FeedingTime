# What Android gives a native baby tracker

Date read: 18 December 2026. Versions, prices, percentages and policy dates are as published on that date.

How to read the citations: tags such as [B1] or [P3] point to the Sources list at the end. `app.js:429` means file and line in the PWA repository. [I1] and [I2] are the two earlier research notes in this repository (the iPhone routes and the backup options); the iPhone column of the first table is taken from them and not re-researched. Anything marked *inferred* is my reasoning, not something a source states. All effort figures are inferred.

## Answer in one paragraph

Android gives a native tracker everything the iPhone app will have, but with more of the work left to the app and more variation between phones. Device backup is automatic and on by default for the app: Auto Backup copies the app's database, DataStore and files (up to 25 MB) to the person's Google account about once a day, end-to-end encrypted on Android 9 and later when the phone has a screen lock, and a separate device-to-device transfer moves the same data to a new phone [B1][B3]. It depends on the person having backup switched on with a Google account, and phones without Google services use whatever backup the system builder shipped [B4][B5][B12]. Reminders are the weakest match: there is no "deliver this notification at 14:30" call, so the app sets an alarm and posts the notification itself, and an on-the-minute alarm needs a permission that is either granted by the user in settings or reserved by Google Play for alarm, timer and calendar apps [R1][R2][R3]. A running feed timer is an ongoing notification with a system-drawn stopwatch on every supported version, and a promoted "Live Update" on Android 16 and later [N1][N2]. Widgets (Jetpack Glance), a Wear OS app and tile, app shortcuts, a Quick Settings tile and Play Billing one-off purchases all exist and are all written in Kotlin [W1][O1][V1][V4][P1]. On build routes, Kotlin with Jetpack Compose is what the open-source Android trackers found are built with [C1][C2][C3]; Kotlin Multiplatform and Skip are both stable and free, but neither removes the per-platform work on widgets, timers, watch and purchase, and the logic they would share is about 200 lines [K1][S2][I1]. What the three apps can realistically share is the backup file format, which today has no version number and stores no time zone (`app.js:777-780`).

## Android beside iPhone, feature by feature

The iPhone column summarises [I1] and [I2]. The Android column is this note's findings.

| Feature | iPhone (from the earlier research) | Android |
|---|---|---|
| Device backup | iCloud Backup includes app data in `Documents` and `Library` by default; runs daily when locked, on power and on Wi-Fi; shares the person's 5 GB free iCloud storage; computer backup and Quick Start transfer also exist [I2] | Auto Backup includes the app's files, databases and preferences by default, capped at 25 MB per app, about once a day when idle and on Wi-Fi; end-to-end encrypted on Android 9+ with a screen lock; device-to-device transfer is configured separately [B1][B3]. Needs backup switched on and a Google account [B2][B5]. Google's own pages disagree on whether it counts against the 15 GB [B1][B7] |
| Reminders at a set time | The system delivers a scheduled local notification even when the app is not running; time-sensitive level since iOS 15; AlarmKit on iOS 26+ [I1] | The app schedules an alarm and posts the notification when it fires. Inexact alarms need no permission and may be up to an hour late; exact alarms need a user-granted or Play-restricted permission. Notifications are off until the person allows them on Android 13+. Alarms are lost on restart unless the app re-sets them [R1][R2][R3][R4] |
| Running timer on the lock screen | Live Activity (iOS 16.1+): Lock Screen, Dynamic Island, paired watch; up to eight hours active plus four more on the Lock Screen [I1] | Ongoing notification with a stopwatch the system keeps counting, on all supported versions [N2][N3]. Live Updates on Android 16+: top of the lock screen and notification drawer plus a status-bar chip [N1]. No time limit found in the pages read |
| Home-screen widgets | WidgetKit in SwiftUI; about 40 to 70 refreshes a day; timer text counts by itself; buttons run App Intents [I1] | Jetpack Glance 1.2 (Compose-style code that produces RemoteViews); scheduled refresh no more often than every 30 minutes, but the app can push an update whenever its code runs; buttons can run code without opening the app; home screen only [W1][W2][W3][W5][W7] |
| Watch | Native watchOS app on every route; a Live Activity also appears on a paired Apple Watch [I1] | Separate Wear OS app (Compose for Wear OS), Tiles, complications, ongoing activity; its own APK and release track [O1][O4][O5][O6]. Phone-to-watch data goes through the Wearable Data Layer in Google Play services, which may route through Google's servers [O2] |
| Voice and shortcuts | App Intents expose actions to Siri, Shortcuts, Spotlight and the Action button [I1] | App Shortcuts (long-press on the icon), a Quick Settings tile, and App Actions for Google Assistant using a fixed list of built-in intents; none of the intents read is "log a feed" [V1][V2][V3][V4]. AppFunctions for Gemini is experimental [V5] |
| One-off purchase | StoreKit 2, verified on the device with no server; 15% commission in the Small Business Program [I1] | Play Billing Library 9: a non-consumable one-time product, acknowledged in the app within three days; Google recommends server verification but documents a client-only path [P1][P2][P3]. Fee as read for UK buyers: 10% plus a 5% billing fee on the first 1 million USD a year [P6] |

## Build routes compared

| Point | A. Kotlin and Jetpack Compose, separate from the Swift app | B. Kotlin Multiplatform core, native UI on each side | C. Compose Multiplatform UI on both | D. Skip (Swift and SwiftUI to Android) |
|---|---|---|---|---|
| What is shared with the iPhone app | The backup file format only | Kotlin logic and, optionally, the database layer | Logic and most screens | Logic and most screens, written in Swift |
| Status | Google calls Compose "the modern toolkit for building Android UI" [T13] | Stable on Android and iOS; "officially supported by Google for sharing business logic" [K1][K7] | Stable on Android and iOS [K1]; version 1.13.0, iOS 14+ [K2] | "Stable", free and open source; Swift on Android official since Swift 6.3 (March 2026) [S2][S4][S6] |
| Android system surfaces (widget, timer notification, Wear OS, tile, alarms) | Direct | Direct, in the Android app | Direct, in the Android app (*inferred*: Glance and notifications are not Compose Multiplatform) | Kotlin still needed (*inferred*: Skip's module list has no widget, Wear or Live Update module) [S7] |
| iPhone system surfaces (widgets, Live Activities, StoreKit) | Direct, in Swift | Direct, in Swift; widgets can call the shared core (*inferred*) | Compose content is hosted in a `UIViewController` [K3]; widget and Live Activity extensions stay SwiftUI [I1]; Kotlin can only call Apple APIs exposed to Objective-C, so Swift-only APIs need a Swift wrapper [K4] | Direct: the iOS app is plain SwiftUI with no Skip dependency [S1] |
| Data store | Room or SQLite, DataStore | Room has a multiplatform build (the docs page shows an alpha version) [K7]; using it means not using SwiftData on iPhone (*inferred*) | As B | SwiftData is not in Skip's list of supported frameworks; a SQLite module exists [S3][S7] |
| Purchase | Play Billing directly | Per platform | Per platform | A Skip module wraps StoreKit and Play Billing for one-time products [S7] |
| Tooling | Android Studio, JDK 17 [T2] | Android Studio plus Xcode; the Kotlin build becomes a step in the Xcode build [K8][K9] | As B | macOS 15+, Xcode and Android Studio; the Android build runs from Xcode [S5] |
| Cost in the shipped app | None | Kotlin runtime inside the iOS app (size not measured here) | Compose runtime inside the iOS app (size not measured here) | Native mode adds about 60 MB to the Android bundle; transpiled mode does not [S2] |
| What it would save here (*inferred*) | Nothing shared; about 200 lines written twice | Those 200 lines, written once | The screens too, at the price of a non-SwiftUI iPhone app | The screens too, at the price of an Android app generated from Swift |

## 1. Device backup

**Two mechanisms.** Android 12 and later treat cloud backup (to the person's Google account) and device-to-device transfer (old phone straight to new phone, for example over a cable) as two separate forms of backup, each with its own rules [B3].

**What is included.** By default Auto Backup takes shared preferences, files in the app's internal storage (`getFilesDir()`), files under `getDatabasePath()`, and files in the app's directory on external storage (`getExternalFilesDir()`). It leaves out `getCacheDir()`, `getCodeCacheDir()` and `getNoBackupFilesDir()` [B1].

**Where each storage choice sits.**

| Store | Location | In Auto Backup by default |
|---|---|---|
| Room or plain SQLite | `getDatabasePath()` (the `database` domain) [B1][B11] | Yes |
| DataStore (Preferences or Proto) | `files/datastore/` (the `file` domain) [B10] | Yes; the DataStore page says so explicitly |
| A JSON file or exports written to `filesDir` | `file` domain [B1] | Yes |
| SharedPreferences | `sharedpref` domain [B1] | Yes |
| Anything in the cache or no-backup directory | [B1] | Never, even if a rule tries to include it |

During a cloud backup the system shuts the app down first, so a database is not being written while it is copied [B1][B2].

**Size limit.** 25 MB per app. Above that the system calls `onQuotaExceeded()` and backs up nothing until the data is back under the limit [B1]. *Inferred:* at roughly 200 bytes an entry and 20 entries a day, a year of logs is in the low megabytes, so the limit is far away, but it is a hard cliff, not a gradual one.

**On by default for the app.** Yes. Apps targeting Android 6.0 or later take part automatically; `android:allowBackup` defaults to true, and Google recommends setting it explicitly [B1].

**On by default for the person.** Not established. Backup is a device setting the person can turn on or off, it needs a Google account on the phone, and Google's help page says not all apps back up all their data [B2][B5]. Google's pages do not say what share of people have it on.

**Where it is stored, and whether it counts against storage.** The developer page says backup data goes to "a private folder in the user's Google Drive account", that it "does not count toward the user's personal Google Drive quota", and that there is no charge [B1]. Google's storage help page lists "All data managed through the Android backup settings", including "App data", under what counts towards the 15 GB shared by Gmail, Drive and Photos [B7], and the Android help page says "You can back up to 15 GB of storage at no charge" [B5]. The two statements conflict and I could not resolve them. Either way the amount is at most 25 MB for this app.

**Encryption.** The backup is "end-to-end encrypted on devices running Android 9 or higher using the device's PIN, pattern, or password" [B1]. Google's 2018 description: the key is generated on the phone, protected with the lock-screen secret, and Google cannot read the app data without it [B9]. It applies only once the person has a screen lock and has backup enabled on Android 9 or later [B1]. Restoring on a new phone may ask for the old phone's PIN, pattern or password [B8]. A device-to-device transfer does not go through the server [B1].

**How often.** When all of these hold: backup is enabled, at least 24 hours have passed since the last one, the device is idle, and it is on Wi-Fi (unless the person allowed mobile data). "In practice, these conditions occur roughly every night, but a device might never back up." Nothing is uploaded if the data has not changed [B1]. Only the most recent backup is kept [B1]. Backups are erased if the device is not used for 57 days or if backup is turned off [B6].

**Restore.** Data is restored when the app is installed, before it can be launched, whether from the Play Store or during set-up of a new phone [B1].

**Rules the developer writes.** For Android 12 and later, a `data-extraction-rules` XML file with separate `<cloud-backup>` and `<device-transfer>` sections, each holding `<include>` and `<exclude>` lines by domain and path. For Android 11 and earlier, a `full-backup-content` file; an app that supports both ranges ships both. Adding any `<include>` switches off the include-everything default for that section [B1]. Two attributes matter for a tracker that holds health-like data: `disableIfNoEncryptionCapabilities="true"` on `<cloud-backup>` stops cloud backup on phones that cannot encrypt it, and on Android 11 and earlier `requireFlags="clientSideEncryption"` does the same job [B1]. Since Android 12, setting `allowBackup="false"` stops Google Drive backup but, on some manufacturers' devices, not device-to-device transfer [B3].

**Moving to an iPhone.** From Android 16 QPR2 the same rules file can declare a `<cross-platform-transfer platform="ios">` section naming the iOS app's bundle ID and team ID, so the app's files travel to its iPhone counterpart and back [B1]. What the iPhone app must do to receive them was not researched.

**Testing.** Android Gradle plugin 9.5 has an experimental test type that adds data, backs up, restores and checks the result for cloud, local and device-to-device transfers [T2]; the older manual route is `adb shell bmgr` [B4].

**Phones without Google services.** A device can have zero or more "backup transports", and which ones exist varies by manufacturer; the Google transport is "the active cloud backup transport on most devices" [B4]. Systems built without Google services use something else. Seedvault is the open-source example: it has to be built into the system, backs up app data to a USB drive or a storage provider the person chooses, and encrypts with a recovery phrase [B12]. GrapheneOS ships it [B13]. Seedvault's own FAQ notes that the app's backup opt-out is enforced by the system, so it applies there too, and that an app which has been force-stopped or never opened is skipped [B12] (a project FAQ, not Google documentation). What Huawei or Amazon devices do was not researched.

**What a parent loses if the phone dies** (*inferred from the above*). With backup on and working: whatever was logged since the last nightly backup, usually less than a day. With backup off, no Google account, a phone that never sits idle on Wi-Fi, or more than 57 days since the phone was last used: everything that was not exported. A device-to-device transfer needs the old phone to be working, so it does not help here. The fallback that does not depend on any of this is a file the person saves somewhere else; Android's Storage Access Framework lets an app create a document in, or get lasting access to, a folder the person picks, including folders offered by cloud storage apps [B14]. Scheduling such an export was not researched.

## 2. System features

### Reminders at a set time

- **The shape of the job.** On iPhone the system holds the notification and shows it at the time asked. On Android the app sets an alarm with `AlarmManager`; when it fires, the app's code runs and posts the notification (*inferred from the structure of [R1]*).
- **Inexact alarms** need no special permission. On Android 12 and later the system delivers them within one hour of the requested time unless battery-saving restrictions apply; a time window cannot usefully be shorter than 10 minutes [R1].
- **Exact alarms** (`setExact`, `setExactAndAllowWhileIdle`, `setAlarmClock`) need one of two permissions [R1]:
  - `SCHEDULE_EXACT_ALARM`: the person grants it on an "Alarms & reminders" settings screen. For apps targeting Android 13 or later it is denied by default on new installs on Android 14 and later, and it is not carried over by a backup restore [R1][R2].
  - `USE_EXACT_ALARM`: granted at install and cannot be revoked, but Google Play restricts it. The policy allows it only when the app's "core, user-facing functionality requires precisely timed actions", gives two cases ("an alarm or timer app", "a calendar app that shows event notifications"), reviews apps that declare it, and requires a Play Console declaration [R3]. Whether a baby tracker with a feed timer and feed reminder counts was not established.
- **Doze.** While the phone is idle, ordinary alarms, including `setExact`, wait for the next maintenance window. The `...AllowWhileIdle` variants fire in Doze but no more than once every nine minutes per app. `setAlarmClock` alarms "continue to fire normally" [R5]. One pending feed reminder fits within those limits (*inferred*).
- **Restart.** "By default, all alarms are canceled when a device shuts down." The app re-sets them from a boot receiver, which only works after the person has opened the app at least once [R1].
- **Notification permission.** On Android 13 and later a newly installed app's notifications are off until it asks and the person agrees [R4].
- **Manufacturer battery savers.** The community site Don't kill my app ranks manufacturers by how aggressively they stop background apps; Huawei, Xiaomi, OnePlus and Samsung head its list [R6]. This is a community source, not Google's. *Inferred:* reminders need testing on at least a Samsung phone, and the app needs a screen explaining the battery setting.
- **Rescheduling.** As on iPhone, a reminder can only be re-set when app code runs. Widget buttons and tiles run app code (see below), so a feed logged from them can re-set the reminder (*inferred*).

### A running feed timer on the lock screen

- **Any supported version.** A notification with `setUsesChronometer(true)` shows "an automatically updating display of the minutes and seconds since `when`", and `setChronometerCountDown` turns it into a countdown [N2]. The system draws the count; the app does not have to stay running to update it (*inferred*). `setOngoing(true)` marks it as ongoing [N2]. Since Android 14 a person can swipe away most ongoing notifications, but not while the phone is locked [N4]. What shows on the lock screen is governed by the notification's visibility setting and the person's own lock-screen settings [N3].
- **Android 16 and later: Live Updates.** A promoted ongoing notification appears "at the top of the notification drawer and the lock screen, and as a chip in the status bar" [N1]. To qualify, the notification must use a standard style (not a custom layout), be ongoing, have a title, request promotion, and the app must declare `POST_PROMOTED_NOTIFICATIONS`. The chip can show a running timer when the notification uses a chronometer [N1][N2]. Google's criteria are that the activity is "ongoing, user-initiated, and time-sensitive", and it lists quick access to app features as an inappropriate use [N1]. A feed or sleep timer the parent started fits the wording (*inferred*); manufacturers "can enforce additional criteria", and the person can switch Live Updates off per app [N1].
- **On a watch.** From Wear OS 7, Live Updates may be bridged from the phone to the watch, though "this is not guaranteed" [N6].
- **Foreground services.** A foreground service is not needed just to show a notification (*inferred*). If one were used, its type must be declared, and the catch-all `specialUse` type is reviewed in the Play Console [N5]. One open-source tracker shows its feeding-timer controls on the lock screen through a media-playback service [C1].
- **Compared with iPhone.** A Live Activity has an eight-hour limit [I1]. No comparable limit was found for an Android ongoing notification in the pages read, which matters for an overnight sleep timer; not verified by test.

### Home-screen widgets

- Jetpack Glance "lets you develop and design app widgets using Kotlin APIs" on top of the Compose runtime. It is not interchangeable with ordinary Compose UI: "Avoid mixing the two" [W1]. Version 1.2.0 became stable on 26 August 2026 [W7].
- **Updates.** The scheduled refresh (`updatePeriodMillis`) cannot be more frequent than every 30 minutes, and Google suggests no more than hourly [W2][W5]. Separately, the app can call `update()` or `updateAll()` whenever its own code runs, for example straight after a feed is logged [W2].
- **A ticking "time since last feed".** RemoteViews, which Glance produces, supports `Chronometer` and `TextClock` views that count without a widget refresh [W6]. Glance has no chronometer of its own in the pages read; its `AndroidRemoteViews` interop exists for views Glance lacks [W4]. *Inferred:* the equivalent of iOS timer text is available but takes the interop path.
- **Buttons.** A Glance click can start an activity, a service or a broadcast, or run a callback in the background, so "log a nappy" can work without opening the app [W3].
- **Lock screen.** The widget category `keyguard` is documented as not valid on Android 5.0 and later; only the home screen is [W2].

### Wear OS watch app and tile

- **App.** Compose for Wear OS is Google's recommended UI approach on the watch [O7]. The watch app is a separate APK with its own version code, uploaded and released on a dedicated Wear OS track in the Play Console [O5][O6]. It must declare whether it is standalone; Google recommends that watch apps work without a phone [O3]. Wear OS apps must currently target API level 35 or higher [T5]. The current platform is Wear OS 7.1 [O8].
- **Tile.** A tile is a glanceable card reached by swiping from the watch face, built with the ProtoLayout and Tiles libraries, not Compose [O1].
- **Timer on the watch face.** An ongoing notification paired with an `OngoingActivity`, or a Live Update, puts a tappable indicator on the watch face; timers are a listed use, and Wear OS quality guidelines require it for such cases [O4].
- **Getting the log to the watch.** The Wearable Data Layer API is the only supported phone-to-watch channel. It is part of Google Play services, works only between Wear OS watches and Android phones, and "data transmitted using Data Layer may at some point use Google-owned servers": Bluetooth when connected, otherwise through Google Cloud, end-to-end encrypted [O2]. That sentence bears on a promise that all data stays on the device. Because it is a Google Play services library, it also cannot go into a build for F-Droid's main repository [F2].

### Voice actions and shortcuts

- **App Shortcuts.** Static, dynamic and pinned shortcuts appear on a long-press of the app icon; most launchers show up to four [V1]. Each one launches an intent in the app.
- **Quick Settings tile.** A `TileService` adds a tile to the pull-down panel; Google recommends tiles for actions people need often or fast, and at most two per app. From Android 13 the app can prompt the person to add it [V4].
- **App Actions (Google Assistant).** The app declares capabilities in `shortcuts.xml` that map to Google's built-in intents. The common intents are "open app feature" and in-app search; the health and fitness set is about exercise, food and health statistics. Assistant fulfils a request by launching the app at a screen or showing one of its widgets, and "Google may exercise discretion in surfacing your Action" [V2][V3]. The intent reference pages were last updated in September 2024; they note that the older `actions.xml` way of declaring App Actions is being retired in favour of the shortcuts framework [V3]. How App Actions behave now that Gemini has replaced Assistant on many phones was not verified.
- **AppFunctions.** An Android 16+ API that lets an app offer functions to assistants such as Gemini, described as the on-device equivalent of MCP tools. It is in experimental preview and publishing to Gemini needs an application to a developer preview [V5].
- **Compared with iPhone** (*inferred*). App Intents give one mechanism for Siri, Shortcuts, widgets and Live Activity buttons [I1]. Android splits the same ground between shortcuts, tiles, widget callbacks and assistant integrations, and the voice part is the least settled.

### One-off purchase

- **Two ways to charge once.** A paid app (a price on the listing) or a free app with a one-time in-app product. An app that has ever been offered free cannot later be made paid [P7]. A non-consumable one-time product is "purchased once" and "permanently associated with the user's account" [P9].
- **Library.** Play Billing Library 9.2.1 was released on 8 December 2026. Each major version has a two-year life: version 9 can be used for new apps and updates until 31 August 2028 [P3][P4]. Version 8.1.0 raised its minimum SDK to 23 [P3].
- **Flow.** Query product details, launch the purchase screen, receive the purchase, grant the unlock only when its state is `PURCHASED` (purchases can sit in `PENDING`), then acknowledge it. An unacknowledged purchase is refunded automatically after three days [P1]. `queryPurchasesAsync()` returns what the account already owns, which is how an unlock is restored on a new phone or after a reinstall [P1].
- **Without a server.** Google's guidance is to send the purchase token to "your secure backend" and check it with the Play Developer API before unlocking [P1][P2]. The same page documents the alternative: "If your app is client-only, use `BillingClient.acknowledgePurchase()`" [P1]. Each purchase also carries a signature over its JSON (RSASSA-PKCS1-v1_5) that an app can check on the device [P5]; the current guides read do not walk through doing so. *Inferred:* client-only checking is weaker than StoreKit 2's on-device verification against tampering, and for an open-source app anyone can build an unlocked copy anyway, as [I1] noted for iPhone.
- **Paid apps.** A paid app can call Play's licensing service, which answers whether the account is a recorded purchaser [P8].
- **Fee.** As read on the service-fee page: for buyers in the UK, EEA, US, Australia and Japan, the rate on the first 1 million USD of yearly earnings is 10% plus a 5% billing fee when Google Play Billing is used, including the initial purchase of a paid app [P6]. Fee details belong to a separate ticket and were not examined further.
- **Open source.** Play Billing is a proprietary Google library. F-Droid's main repository forbids Google Play Services and similar proprietary libraries and asks for "a build flavour that does not require these dependencies" [F2].

## 3. Build routes

### A. Kotlin with Jetpack Compose, separate from the Swift app

Everything in sections 1 and 2 is reached directly. Nothing is shared with the iPhone app except the file format. This is the stack of the open-source Android trackers found (below).

### B. Kotlin Multiplatform core with native UI on each side

- Kotlin Multiplatform is stable for Android and iOS, and Google describes it as "officially supported by Google for sharing business logic between Android and iOS" [K1][K7]. Kotlin 2.5.0 was released on 2 December 2026 [K6].
- The shared Kotlin compiles to a framework that the Xcode project links; with the default "direct integration" a script makes the Kotlin build part of the iOS build, and iOS developers need Android Studio or IntelliJ IDEA and some Gradle knowledge [K9]. Swift sees the framework through Objective-C headers, or through Swift export, which is in Beta and requires Kotlin 2.5.0+, Xcode 16+ and an iOS 18+ deployment target [K5].
- Room has a multiplatform version (the docs page shows Room 3 at an alpha version) [K7]. Sharing the database this way means the iPhone app does not use SwiftData, and so gives up the SwiftData-to-CloudKit sync path described in [I2] (*inferred*).
- Building the iOS side still needs a Mac with Xcode [K8].

### C. Compose Multiplatform for the UI on both phones

- Stable on Android and iOS; version 1.13.0 supports iOS 14 and later [K1][K2].
- On iPhone the Compose UI lives inside a `UIViewController` that SwiftUI can embed, and SwiftUI views can be embedded in Compose [K3].
- **Does the iPhone side still reach widgets, Live Activities and StoreKit natively?** Yes, but in Swift, outside the shared UI. Widgets and Live Activities are SwiftUI in a widget extension [I1], and a Compose view controller is not a SwiftUI view (*inferred*: they have to be written separately in Swift). From Kotlin, "a Swift library can be used in Kotlin code if its API is exported to Objective-C with `@objc`. Pure Swift modules are not yet supported" [K4], so Swift-only APIs such as StoreKit 2, ActivityKit and App Intents need a thin Swift layer that the Kotlin side calls (*inferred*).
- *Inferred:* this route conflicts with "pretty native" on iPhone more than the others, because the main screens would not be SwiftUI.

### D. Skip (Swift and SwiftUI, also built for Android)

- Skip describes itself as "stable", "free, open source, and community-funded", with libraries under MPL-2.0 [S2][S3][S4]. It needs macOS 15+, Xcode and Android Studio, and the Android build is driven from Xcode [S5].
- Two modes. Fuse compiles Swift natively with the official Swift SDK for Android (official since Swift 6.3, released March 2026) and adds about 60 MB to the Android app bundle; debugging support is "quite limited". Lite transpiles Swift to Kotlin and adds little [S2][S3][S6]. In both, SwiftUI is translated to Jetpack Compose [S2].
- Apple's "Kit" frameworks, StoreKit included, "are not available, and alternative solutions would need to be found for the Android side" [S3]. Skip publishes a module that wraps StoreKit on iOS and Play Billing on Android and says it "works best for non-consumable one-time-product entitlements" [S7]. Its SwiftUI layer implements part of the local-notification API: a scheduled request is delivered "either immediately or after the next trigger date is reached" [S7]; how that is scheduled on Android, and whether it survives Doze and a restart, was not verified.
- The iPhone app stays ordinary SwiftUI with no Skip dependency [S1]. On Android, a Glance widget, a chronometer notification or Live Update, a Quick Settings tile and a Wear OS app are not in Skip's module list [S7] and would be written in Kotlin beside the generated app (*inferred*).
- Whether a Skip-built Android app can meet F-Droid's toolchain and reproducibility expectations was not verified. F-Droid lists what prebuilt toolchains it allows; the Swift SDK for Android is not named there [F2].

### What sharing would save and cost here

*All inferred.* The earlier research found about 200 lines of logic free of page code: date arithmetic, totals and formatting [I1]. Written by hand with an AI agent, that is on the order of a day per platform, plus tests. Formatting is done by each platform's own date and number APIs in a native app, so the truly shareable part is smaller still: next-feed time, daily totals, three-hour buckets, and reading and writing the backup file.

Against that, route B adds a Gradle-built framework to the Xcode build, a second language in the iPhone repository, and a choice about SwiftData. Routes C and D share screens as well, which is where most of the 5 to 10 days of parity work sits, but each makes one platform's main UI non-native-authored, and neither covers the surfaces in section 2, which are the larger part of the total work on both platforms (compare the effort table in section 4). The piece every route shares at no cost is the file format in section 5.

### What open-source Android baby trackers are built with

Found through F-Droid's search and GitHub's repository search on the date read. Star counts are as shown then.

- **Baby Monito** (GPL-3.0-or-later, on F-Droid, latest version October 2026, Android 7.0+): Kotlin, Jetpack Compose, Room, DataStore, WorkManager. Its listing describes a feeding timer that keeps running with the screen off, timer controls on the lock screen through a media-playback service, exact-alarm and boot permissions for a daily reminder, and an encrypted backup file for moving phones [C1].
- **LunaTracker** (GPL-3.0-only, on F-Droid, latest version October 2026, Android 5.0+): Kotlin; syncs between caregivers through the person's own WebDAV server [C2].
- **Baby Buddy for Android** (MIT, 43 stars, last pushed October 2026): Kotlin with some Java; a client for the self-hosted Baby Buddy web app [C3].
- Small recent projects: **berry** (Kotlin, local-first, MIT) [C4], **BabyNeedsCounter** (Kotlin, a home-screen widget with one-tap counters, MIT) [C5], and one Flutter feeding log [C6].
- No tracker built with Kotlin Multiplatform, Compose Multiplatform or Skip turned up. The search was shallow: one GitHub query and three F-Droid queries.

## 4. Tooling and effort

**Android Studio and JDK.** The current release is Android Studio Rabbit 3 (2026.2.3 Patch 1) [T1]. On a Mac it needs macOS 12 or later, an Apple M1 or newer (Intel support is being phased out), and 16 GB of RAM to run the emulator alongside [T1]. Android Gradle plugin 9.5 (October 2026) needs JDK 17 and Gradle 9.6, and supports up to API level 37 [T2]. Android Studio bundles a JDK [T3]. No paid programme is needed to build, run on a device, or use the emulator; the Play Console account has a one-time 25 USD registration fee [T9].

**Minimum SDK.** The public dashboard page read covers screen and graphics characteristics and points to the Play Console for breakdowns by Android version [T4]. The figures below come from the distribution file Google publishes for Android Studio's new-project wizard, last modified 29 October 2026 [T5a]. Cumulative shares are my arithmetic on that file.

| Minimum SDK | Android version | Share of devices at or above |
|---|---|---|
| 26 | 8.0 | 99.1% |
| 28 | 9 | 97.1% |
| 29 | 10 | 94.0% |
| 30 | 11 | 88.3% |
| 31 | 12 | 77.8% |
| 33 | 13 | 68.2% |
| 34 | 14 | 56.4% |
| 36 | 16 | 26.3% |

What the features need: Auto Backup API 23, end-to-end encrypted backup Android 9 (API 28) [B1]; `java.time` without extra build set-up API 26 [T13]; Compose and Glance now default to API 23 [T13]; Play Billing API 23 [P3]; the exact-alarm permission applies from Android 12 and the notification permission from Android 13 [R1][R4]; Live Updates API 36 [N1]. *Inferred:* a minimum of 26 to 28 gives up 1 to 3% of devices and keeps everything; the newer features are runtime checks on any minimum, because only about a quarter of devices have Android 16.

**Target API level.** Since 31 August 2026 new apps and updates must target Android 16 (API 36) or higher; Wear OS apps must target Android 15 (API 35) or higher [T5]. The requirement has moved up one level each August [T5]; *inferred:* expect API 37 to be required from August 2027. Android 17 (API 37) is out and on about 0.9% of devices [T5a].

**Signing.** Google Play takes an Android App Bundle and generates and signs the APKs itself [T11]. With Play App Signing there are two keys: the upload key, which the developer keeps and Google can reset if lost, and the app signing key, which Google holds. New apps get Google-generated keys by default [T6]. Google's signing guide adds: "If you want to use the same signing key across multiple stores, make sure to provide your own signing key when you configure Play App Signing", and once configured the key cannot be retrieved from Google [T7]. If the developer manages the signing key and loses it, it cannot be reset [T6].

**Play Console gates for a solo developer.** A personal developer account created after 13 November 2023 must run a closed test with at least 12 testers opted in for 14 continuous days before it can apply for production access [T8]. This is calendar time, not work. From 30 September 2026 Android also began requiring developer verification for apps installed on certified devices in four countries, with a global roll-out planned for 2027; apps on Google Play are mostly registered automatically, and distribution only outside Play has its own console [T10]. F-Droid's site carries a banner opposing the change [F1].

**CI on GitHub's free runners.** Standard GitHub-hosted runners are free for public repositories; the Linux runner has 4 CPUs and 16 GB of RAM [G1][G2]. An Android build needs only Linux and a JDK, so unlike the iPhone build it does not need a macOS runner (*inferred*), except on route D, where the build runs from Xcode [S5]. Signing keys go in as encrypted secrets, which GitHub redacts from logs on a best-effort basis [G3].

**Reproducible builds as F-Droid expects them.**

- F-Droid builds every app from source. Reproducible builds are not required but are encouraged [F3].
- Without them, F-Droid signs the app with its own key. That build cannot update, or be updated by, a copy from Google Play signed with a different key; switching means uninstalling, which deletes the app's data [F3]. That is a direct reason to have file export.
- With them, F-Droid rebuilds from source, compares against the developer's own signed APK and, if they match apart from the signature, publishes the developer's APK [F1][F3].
- Known causes of mismatches listed by F-Droid include the baseline profile, PNG crunching and PNGs generated from vector drawables, R8 optimisations, embedded build paths and timestamps, anything built with the NDK, and builds made from Android Studio instead of the command line [F1]. Separately, the Android Gradle plugin embeds an encrypted dependency-metadata block for the Play Console unless `dependenciesInfo` is switched off [T12]; *inferred:* an F-Droid build would switch it off.
- The main repository forbids Google Play Services, Firebase and proprietary tracking or ad libraries, and requires a fully free toolchain; the Android SDK is allowed as a prebuilt [F2]. For this app that means a flavour without Play Billing and without the Wearable Data Layer.
- Play signs what it serves and adds its own stamps to the manifest [T6], so the APK a Play user gets is not the APK F-Droid compares (*inferred*). One key across both stores needs the developer's own key uploaded to Play App Signing [T7].

**Rough size of the work.** *All inferred: working days for a solo developer leaning on AI coding agents, for route A. The iPhone column is copied from [I1].*

| Item | iPhone [I1] | Android |
|---|---|---|
| Feature parity with the PWA | 5 to 10 | 5 to 10 |
| Reminders | 1 to 2 | 2 to 4 (two permissions, boot receiver, inexact fallback, testing on a manufacturer-skinned phone) |
| One-off purchase and restore | 2 to 4 | 2 to 4, plus 1 to 2 for a billing-free flavour |
| Home-screen widget | 4 to 7, together with the Live Activity | 2 to 4 |
| Lock-screen timer | included above | 1 to 3 (ongoing notification, then Live Update on Android 16+) |
| Voice and shortcuts | 1 to 3 | 1 to 2 for shortcuts and a Quick Settings tile; App Actions not estimated |
| Watch | 5 to 10 | 5 to 10 for an app and a tile; phone-to-watch sync is the least predictable part |
| Store listing and review | 3 to 5 | 3 to 5, plus at least 14 calendar days of closed testing with 12 testers |
| Reproducible build and F-Droid submission | not applicable | 2 to 4 |
| First release without the watch app | about 3 to 5 weeks | about 3 to 5 weeks of work, plus the closed-test wait |

The Android total is close to the iPhone total. It is distributed differently: less on widgets and the timer, more on reminders, on testing across manufacturers and on Play's account gates.

## 5. The export file as the contract between the three apps

**What the PWA writes today.** The JSON backup is the whole state object, pretty-printed: `profile`, `settings`, `logs`, `timers` (`app.js:777-780`). From reading the code:

- There is no version field. The storage key carries a "v1" (`app.js:3`), but the file does not.
- Every timestamp comes from `toISOString()` (`app.js:429`, `453-454`, `579`, `598`, `627`), which always produces UTC with milliseconds and a `Z` [X6]. No time zone or offset is stored. Which day an entry belongs to is worked out again from the reading device's current time zone (`app.js:837-840`, `918-919`).
- `birthDate` is a bare `YYYY-MM-DD` string.
- Volumes are whole or fractional millilitres in `amountMl`, defaulting to 0 when the field is empty (`app.js:587`, `596`). The CSV writes 0 as an empty cell (`app.js:764`).
- `durationMinutes` is rounded, with a minimum of 1, and is stored beside `endTime` for timed entries (`app.js:441`, `453-455`).
- Ids come from `crypto.randomUUID()`, a 36-character version 4 UUID (`app.js:626`) [X7].
- The file includes settings (the ntfy server and topic) and any running timers.
- Import accepts any object with a `logs` array and replaces the current state with it; nothing is merged and entries are not checked (`app.js:790-797`).

**What a versioned format should pin down.** The list below is *inferred*; the sources cited are the standards each point rests on.

1. **A format name and an integer schema version at the top level**, for example `"format": "feeding-time-backup", "schemaVersion": 2`. A file with no version is treated as version 1, which is today's PWA shape, so existing exports stay readable. State the rule for readers: accept any version up to the one you know, refuse newer major versions with a clear message, and ignore unknown fields. Ignoring unknown fields is not the default everywhere: in Kotlin's kotlinx.serialization it is off unless `ignoreUnknownKeys` is set [X5].
2. **Timestamps.** One format only: RFC 3339 date-time in UTC with a `Z`, as now [X1]. Say whether fractional seconds are always present, never present, or optional. RFC 3339 makes them optional [X1], the PWA always writes three digits [X6], and Apple's ISO 8601 formatter treats fractional seconds as a separate option [X8]; whether Swift's default JSON date decoding accepts the PWA's timestamps was not tested here, and needs a test file.
3. **Time zone.** A UTC instant alone cannot say what the clock on the wall read. Record the IANA zone the entry was logged in, either per entry or per file, for example `"timeZone": "Europe/London"`. RFC 9557 defines a suffix form, `2022-07-08T00:14:07Z[Europe/Paris]` [X2], but a separate field keeps the timestamp parseable by plain RFC 3339 readers. Then state which zone "today's totals" and the three-hour buckets use: the recorded one or the reader's.
4. **Calendar dates.** `birthDate` is a date, not an instant: `YYYY-MM-DD`, never converted through a time zone. The PWA parses it with `new Date(birthDate)` and then takes the local start of day (`app.js:949`); whether that shifts the date west of Greenwich was not tested.
5. **Units.** Keep the unit in the field name and store one canonical unit: `amountMl` as a number of millilitres, `durationMinutes` or a more exact `durationSeconds`. Display units (fluid ounces, for instance) are a setting, not a stored value. Say what 0 and a missing field mean, since today 0 can mean "not entered" (`app.js:587`). JSON numbers are safest kept within double precision [X4].
6. **Derived values.** If both `endTime` and a duration are stored, say which one wins when they disagree.
7. **Ids.** UUID as a 36-character string, compared without regard to case. The RFC allows either case [X3]; the browser and Kotlin write lowercase, while Apple's `uuidString` example is uppercase [X7][X9]. Pick one case for writing. Ids must be kept on import, never regenerated, because they are what lets a second import of the same file be recognised.
8. **Import behaviour.** Define merge: entries matched by id, new ones added. Decide whether an import can delete or change an existing entry; if entries become editable, an `updatedAt` field and a record of deleted ids are what make merging two phones' files possible.
9. **Enumerations.** List the allowed values of `type` and `nappyType`, and say what a reader does with a value it does not know (keep it and show it generically, or skip the entry). Field names stay as they are, British spelling included, so version 1 files map directly.
10. **What is in the file and what is not.** Device-specific settings (reminder switches, the ntfy topic, purchase state) and running timers are candidates to leave out or to mark as optional. Purchases are restored from the store, not from the file.
11. **One baby or several.** Version 1 holds one profile. Putting entries under a baby with its own id from version 2 avoids a breaking change later.
12. **Encoding and naming.** UTF-8 JSON, a fixed file-name pattern and extension, and the CSV columns listed as a separate, export-only format.
13. **A shared test set.** A JSON Schema file [X10] and a folder of sample files (version 1 from the PWA, version 2, a file with unknown fields, a file with a newer version, a file crossing a clock change) that all three apps run in their tests. This is the one artefact all three codebases can share whatever the build route.

## What this means for the decision

Facts that constrain the choice, not a recommendation.

1. **Kotlin is needed on every route.** Widgets, the timer notification and Live Update, the Quick Settings tile, alarms and the Wear OS app are Android APIs with no cross-platform layer in the pages read [W1][N1][V4][O1][S7]. This mirrors the iPhone finding that Swift is needed on almost every route [I1].
2. **The shareable logic is about 200 lines.** Sharing it saves about a day per platform and costs a second toolchain in one of the two repositories (*inferred*). Sharing screens is where real time would be saved, and both ways of doing that make one platform's main UI less native.
3. **Device backup is free and on by default for the app, but not guaranteed for the person.** It needs backup switched on, a Google account, a nightly idle period on Wi-Fi, and use of the phone within 57 days; the limit is 25 MB [B1][B5][B6]. Phones without Google services depend on the system's own backup [B12].
4. **On-time reminders need a decision about a restricted permission.** The automatic one is for alarm, timer and calendar apps and is reviewed by Play; the other has to be granted by the parent in settings; without either, a reminder may be up to an hour late [R1][R3].
5. **Android reminders and timers behave differently across manufacturers** [R6], and Live Updates exist only on Android 16+, about a quarter of devices [N1][T5a]. The iPhone app has one behaviour to test; the Android app has several.
6. **A watch companion through the standard channel may pass data through Google's servers**, end-to-end encrypted [O2]. That needs squaring with "all data stays on the device", or the watch app must work standalone.
7. **Open source plus F-Droid means two build flavours.** Play Billing and the Wearable Data Layer are proprietary and cannot be in F-Droid's main repository [F2]. A copy installed from F-Droid and a copy from Play cannot update each other unless they share a signing key, which requires giving Play the developer's own key [F3][T7]. A build without billing is an unlocked build.
8. **A solo developer's Play account has a waiting period.** Twelve testers for 14 days before production access [T8].
9. **Purchase checking without a server is allowed but not what Google recommends** [P1][P2].
10. **The backup file is the only thing all three apps share on every route, and today it has no version and no time zone** (`app.js:777-780`). It is also the migration path for PWA users, the way to move between an F-Droid and a Play install, and the fallback when device backup was off.
11. **Toolchain churn is yearly on both platforms.** Target API level rises each August and each Play Billing major version lasts two years [T5][P4].

## Not verified

- Nothing here was run. No app was built, no backup or restore was tested, and no alarm or notification was tried on a device.
- Whether Android device backup counts against the person's 15 GB. Google's developer page and its storage help page say opposite things [B1][B7].
- How many people have Android backup switched on. No figure found.
- Whether Google Play would accept `USE_EXACT_ALARM` for a baby tracker with a feed timer and reminders.
- How late inexact alarms are in practice, and how reminders behave on Samsung, Xiaomi and other manufacturer builds. The only source on manufacturer behaviour is a community site.
- Whether an ongoing chronometer notification or Live Update has any time limit, and how manufacturers' own lock-screen features treat Live Updates.
- Whether lock-screen widgets are available to third-party apps on recent Android versions. The Glance page read says the home screen is the only valid category.
- The status of App Actions under Gemini. The reference pages are from 2024.
- How Play Billing behaves offline, and whether one-time purchases are shared through Play Family Library.
- The service-fee table was read once from Google's help page; fees are covered by a separate ticket.
- What the iPhone app must implement to receive an Android 16 QPR2 cross-platform transfer.
- Skip in practice: how its notification support schedules on Android, whether a Skip app can pass F-Droid's build rules, and the real size of a transpiled build. Skip's claims are the vendor's own.
- The size that a Kotlin Multiplatform or Compose Multiplatform framework adds to an iPhone app.
- Whether Swift's standard JSON date decoding accepts the PWA's millisecond timestamps, and whether the PWA's `birthDate` handling shifts the date in time zones behind UTC.
- Wear OS: how Play handles a one-off purchase made on the phone for a standalone watch app; backup of data held on the watch.
- Backup on Huawei, Amazon and other devices without Google services, beyond Seedvault.
- Google Play's health-app and data-safety declarations for a baby tracker. Not researched here.
- The survey of open-source trackers was a handful of searches; stacks were read from repository language statistics and one build file, not from a full reading of the code.
- All effort figures. They are estimates.

## Sources

All read 18 December 2026.

**Earlier research in this repository**

- [I1] `docs/research/pwa-to-ios-routes.md` (the PWA's data model and features, and the iPhone routes)
- [I2] `docs/research/backup-options.md` (what iCloud device backup covers)

**Android backup**

- [B1] Back up user data with Auto Backup: https://developer.android.com/identity/data/autobackup
- [B2] Data backup overview: https://developer.android.com/identity/data/backup
- [B3] Behavior changes: apps targeting Android 12, backup and restore: https://developer.android.com/about/versions/12/behavior-changes-12#backup-restore
- [B4] Test backup and restore: https://developer.android.com/identity/data/testingbackup
- [B5] Android Help, Back up or restore data on your Android device: https://support.google.com/android/answer/2819582?hl=en-GB
- [B6] Google One Help, Back up your device: https://support.google.com/googleone/answer/9149304?hl=en-GB
- [B7] Google One Help, how your Google storage works: https://support.google.com/googleone/answer/9312312?hl=en-GB
- [B8] Android Help, Switch to a new Android device: https://support.google.com/android/answer/6193424?hl=en-GB
- [B9] Google Security Blog, "Google and Android have your back by protecting your backups" (12 October 2018): https://security.googleblog.com/2018/10/google-and-android-have-your-back-by.html
- [B10] DataStore: https://developer.android.com/topic/libraries/architecture/datastore
- [B11] Room: https://developer.android.com/training/data-storage/room ; Room for Kotlin Multiplatform (shows `getDatabasePath`): https://developer.android.com/kotlin/multiplatform/room
- [B12] Seedvault README: https://github.com/seedvault-app/seedvault ; FAQ: https://github.com/seedvault-app/seedvault/wiki/FAQ
- [B13] GrapheneOS features, encrypted backups: https://grapheneos.org/features
- [B14] Access documents and other files from shared storage: https://developer.android.com/training/data-storage/shared/documents-files

**Reminders**

- [R1] Schedule alarms: https://developer.android.com/develop/background-work/services/alarms
- [R2] Schedule exact alarms are denied by default (Android 14): https://developer.android.com/about/versions/14/changes/schedule-exact-alarms
- [R3] Play Console Help, permissions and APIs that access sensitive information, exact alarm permission section: https://support.google.com/googleplay/android-developer/answer/16558241?hl=en-GB
- [R4] Notification runtime permission: https://developer.android.com/develop/ui/compose/notifications/notification-permission
- [R5] Optimize for Doze and App Standby: https://developer.android.com/training/monitoring-device-state/doze-standby
- [R6] Don't kill my app (community site): https://dontkillmyapp.com/

**Notifications and the lock-screen timer**

- [N1] Create live update notifications: https://developer.android.com/develop/ui/views/notifications/live-update
- [N2] NotificationCompat.Builder reference: https://developer.android.com/reference/androidx/core/app/NotificationCompat.Builder
- [N3] Create a notification, lock screen visibility: https://developer.android.com/develop/ui/compose/notifications/create-notification
- [N4] Behavior changes: all apps (Android 14), non-dismissible notifications: https://developer.android.com/about/versions/14/behavior-changes-all
- [N5] Foreground service types: https://developer.android.com/develop/background-work/services/fgs/service-types
- [N6] Live Updates on Wear OS: https://developer.android.com/training/wearables/notifications/live-updates

**Widgets**

- [W1] Jetpack Glance: https://developer.android.com/develop/ui/compose/glance
- [W2] Create an app widget with Glance: https://developer.android.com/develop/ui/compose/glance/create-app-widget
- [W3] Glance, handle user interaction: https://developer.android.com/develop/ui/compose/glance/user-interaction
- [W4] Glance interoperability: https://developer.android.com/develop/ui/compose/glance/interoperability
- [W5] Create an advanced widget: https://developer.android.com/develop/ui/views/appwidgets/advanced
- [W6] RemoteViews reference: https://developer.android.com/reference/android/widget/RemoteViews
- [W7] Glance release notes: https://developer.android.com/jetpack/androidx/releases/glance

**Wear OS**

- [O1] Tiles: https://developer.android.com/training/wearables/tiles
- [O2] Data Layer API overview: https://developer.android.com/training/wearables/data/overview
- [O3] Standalone versus non-standalone Wear OS apps: https://developer.android.com/training/wearables/apps/standalone-apps
- [O4] Ongoing activities: https://developer.android.com/training/wearables/notifications/ongoing-activity
- [O5] Package and distribute Wear OS apps: https://developer.android.com/training/wearables/packaging
- [O6] Play Console Help, dedicated tracks for form factors: https://support.google.com/googleplay/android-developer/answer/13295490?hl=en-GB
- [O7] Compose for Wear OS: https://developer.android.com/training/wearables/compose
- [O8] Wear OS 7.1: https://developer.android.com/training/wearables/versions/7-1

**Voice and shortcuts**

- [V1] App shortcuts overview: https://developer.android.com/develop/ui/compose/system/shortcuts
- [V2] Google Assistant for Android, App Actions overview: https://developer.android.com/develop/devices/assistant/overview
- [V3] Built-in intents reference: https://developer.android.com/reference/app-actions/built-in-intents ; common: https://developer.android.com/reference/app-actions/built-in-intents/common ; open app feature: https://developer.android.com/reference/app-actions/built-in-intents/common/open-app-feature ; health and fitness: https://developer.android.com/reference/app-actions/built-in-intents/health-and-fitness
- [V4] Create custom Quick Settings tiles: https://developer.android.com/develop/ui/views/quicksettings-tiles
- [V5] Overview of AppFunctions: https://developer.android.com/ai/appfunctions

**Purchase and Google Play**

- [P1] Integrate the Google Play Billing Library: https://developer.android.com/google/play/billing/integrate
- [P2] Fight fraud and abuse (billing security): https://developer.android.com/google/play/billing/security
- [P3] Play Billing Library release notes: https://developer.android.com/google/play/billing/release-notes
- [P4] Play Billing Library version deprecation FAQ: https://developer.android.com/google/play/billing/deprecation-faq
- [P5] Purchase reference: https://developer.android.com/reference/com/android/billingclient/api/Purchase
- [P6] Play Console Help, Service fees: https://support.google.com/googleplay/android-developer/answer/112622?hl=en-GB
- [P7] Play Console Help, Set up your app's prices: https://support.google.com/googleplay/android-developer/answer/6334373?hl=en-GB
- [P8] App licensing overview: https://developer.android.com/google/play/licensing/overview
- [P9] One-time products: https://developer.android.com/google/play/billing/one-time-products

**Kotlin Multiplatform and Compose Multiplatform**

- [K1] Stability of supported platforms: https://kotlinlang.org/docs/multiplatform/supported-platforms.html
- [K2] Compose Multiplatform compatibility and versions: https://kotlinlang.org/docs/multiplatform/compose-compatibility-and-versioning.html
- [K3] Integration with the SwiftUI framework: https://kotlinlang.org/docs/multiplatform/compose-swiftui-integration.html
- [K4] Interoperability with Swift/Objective-C: https://kotlinlang.org/docs/native-objc-interop.html
- [K5] Interoperability with Swift using Swift export: https://kotlinlang.org/docs/native-swift-export.html
- [K6] Kotlin releases: https://kotlinlang.org/docs/releases.html
- [K7] Kotlin Multiplatform on Android Developers: https://developer.android.com/kotlin/multiplatform ; Room for KMP: https://developer.android.com/kotlin/multiplatform/room
- [K8] Kotlin Multiplatform FAQ: https://kotlinlang.org/docs/multiplatform/faq.html
- [K9] iOS integration methods: https://kotlinlang.org/docs/multiplatform/multiplatform-ios-integration-overview.html

**Skip**

- [S1] Skip home page and "What is Skip?": https://skip.dev/ ; https://skip.dev/docs/
- [S2] Skip Fuse vs Lite, and status: https://skip.dev/docs/status/ ; native and transpiled modes: https://skip.dev/docs/modes/
- [S3] Skip FAQ: https://skip.dev/docs/faq/
- [S4] Skip pricing: https://skip.dev/pricing/
- [S5] Skip getting started: https://skip.dev/docs/gettingstarted/
- [S6] Skip blog, "Official Android support in Swift 6.3" (26 March 2026): https://skip.dev/blog/swift-63-android-support/
- [S7] Skip modules: https://skip.dev/docs/modules/ ; skip-marketplace README: https://github.com/skiptools/skip-marketplace ; skip-ui README: https://github.com/skiptools/skip-ui

**Tooling, signing and distribution**

- [T1] Android Studio download page: https://developer.android.com/studio ; install requirements: https://developer.android.com/studio/install
- [T2] Android Gradle plugin 9.5.0 release notes: https://developer.android.com/build/releases/agp-9-5-0-release-notes
- [T3] Java versions in Android builds: https://developer.android.com/build/jdks
- [T4] Distribution dashboard: https://developer.android.com/about/dashboards
- [T5] Play Console Help, Target API level requirements: https://support.google.com/googleplay/android-developer/answer/11926878?hl=en-GB
- [T5a] Android Studio platform distribution data (JSON, last modified 29 October 2026): https://dl.google.com/android/studio/metadata/distributions.json
- [T6] Play Console Help, Use Play app signing: https://support.google.com/googleplay/android-developer/answer/9842756?hl=en-GB
- [T7] Sign your app: https://developer.android.com/studio/publish/app-signing
- [T8] Play Console Help, App testing requirements for new personal developer accounts: https://support.google.com/googleplay/android-developer/answer/14151465?hl=en-GB
- [T9] Play Console Help, Get started with Play Console (registration fee): https://support.google.com/googleplay/android-developer/answer/6112435?hl=en-GB
- [T10] Android developer verification: https://developer.android.com/developer-verification
- [T11] About Android App Bundles: https://developer.android.com/guide/app-bundle
- [T12] Add build dependencies, dependency information for Play Console: https://developer.android.com/build/dependencies
- [T13] Compose UI release notes (default minimum SDK): https://developer.android.com/jetpack/androidx/releases/compose-ui ; Java 8+ API desugaring: https://developer.android.com/studio/write/java8-support ; Jetpack Compose documentation: https://developer.android.com/develop/ui/compose/documentation

**F-Droid**

- [F1] Reproducible Builds: https://f-droid.org/en/docs/Reproducible_Builds/
- [F2] Inclusion Policy: https://f-droid.org/en/docs/Inclusion_Policy/
- [F3] FAQ for app developers: https://f-droid.org/en/docs/FAQ_-_App_Developers/

**GitHub**

- [G1] GitHub Actions billing: https://docs.github.com/en/billing/concepts/product-billing/github-actions
- [G2] GitHub-hosted runners: https://docs.github.com/en/actions/reference/runners/github-hosted-runners
- [G3] Secrets in GitHub Actions: https://docs.github.com/en/actions/concepts/security/secrets

**File format standards and platform behaviour**

- [X1] RFC 3339, Date and Time on the Internet: Timestamps: https://www.rfc-editor.org/rfc/rfc3339
- [X2] RFC 9557, Date and Time on the Internet: Timestamps with Additional Information: https://www.rfc-editor.org/rfc/rfc9557
- [X3] RFC 9562, Universally Unique IDentifiers: https://www.rfc-editor.org/rfc/rfc9562
- [X4] RFC 8259, The JSON Data Interchange Format: https://www.rfc-editor.org/rfc/rfc8259
- [X5] kotlinx.serialization, `ignoreUnknownKeys`: https://kotlinlang.org/api/kotlinx.serialization/kotlinx-serialization-json/kotlinx.serialization.json/-json-builder/ignore-unknown-keys.html
- [X6] MDN, `Date.prototype.toISOString()`: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString
- [X7] MDN, `Crypto.randomUUID()`: https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID
- [X8] Apple, `ISO8601DateFormatter.Options.withFractionalSeconds`: https://developer.apple.com/documentation/foundation/iso8601dateformatter/options/withfractionalseconds ; `JSONDecoder.DateDecodingStrategy.iso8601`: https://developer.apple.com/documentation/foundation/jsondecoder/datedecodingstrategy-swift.enum/iso8601
- [X9] Apple, `UUID.uuidString`: https://developer.apple.com/documentation/foundation/uuid/uuidstring
- [X10] JSON Schema, dialect and vocabulary declaration: https://json-schema.org/understanding-json-schema/reference/schema

**Comparable open-source trackers (found by search, not primary documentation)**

- [C1] Baby Monito on F-Droid: https://f-droid.org/en/packages/com.baldo.babymonito/ ; source: https://gitlab.com/LaBaude32/bam-baby-monito
- [C2] LunaTracker on F-Droid: https://f-droid.org/en/packages/it.danieleverducci.lunatracker/ ; source: https://git.ichibi.eu/penguin86/luna-tracker
- [C3] Baby Buddy for Android: https://github.com/babybuddy/babybuddy-for-android
- [C4] berry: https://github.com/ep150de/berry
- [C5] BabyNeedsCounter: https://github.com/Avihum/BabyNeedsCounter
- [C6] baby-tracker (Flutter): https://github.com/JunbiaoXue/baby-tracker
