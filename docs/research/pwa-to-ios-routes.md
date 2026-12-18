# Ways to bring the Feeding Time PWA to iOS

Date read: 17 December 2026 (a few pages were fetched just after midnight on 18 December). Versions, prices and percentages are as published on that date.

How to read the citations: `app.js:153` means file and line in the PWA repository. Tags such as [A1] or [W5] point to the Sources list at the end. Anything marked *inferred* is my reasoning, not something a source states. All effort figures are inferred.

## Answer in one paragraph

There are three realistic routes. (A) Rewrite the app natively in Swift and SwiftUI. (B) Keep the web app and ship it inside a native shell; Capacitor is the maintained option, and Tauri mobile or a hand-written WKWebView shell are variants of the same idea. (C) Something in between: a rewrite in a cross-platform framework (Expo/React Native or Flutter), or a native UI over a small shared core. The PWA is small, about 1,060 lines of JavaScript of which roughly 200 are logic that never touches the page, so the rewrite is cheap on every route and code reuse is worth less than it first appears (*inferred*). What separates the routes is everything around the app. Home and Lock Screen widgets, Live Activities, the Dynamic Island, the Apple Watch and Siri are built with SwiftUI and App Intents; a web view cannot draw them, so route B postpones Swift work, it does not remove it. Route B also carries the only route-specific App Review risk (guideline 4.2) and needs the data moved out of `localStorage`. Route A reaches StoreKit 2, local notifications, SwiftData and CloudKit directly, and shares no code with the web app. The fixed costs are the same everywhere: a Mac running current Xcode, the 99 USD a year developer programme, and Apple's commission (15% in the Small Business Program).

## What the PWA is today

Hand-written HTML, CSS and JavaScript with no build step and no backend: `index.html` (304 lines), `app.js` (1,064), `styles.css` (730), `service-worker.js` (42), `manifest.webmanifest` (36). The README describes it as a private tracker that "stores data in the browser on the device and does not need an account or backend" (`README.md:3`).

### Data model

The whole app state is one object, saved as one JSON string under one `localStorage` key, `feeding-time-state-v1` (`app.js:3`, `app.js:151-170`). Every save rewrites the whole string.

```
state = {
  profile:  { babyName, birthDate ("YYYY-MM-DD" or ""), feedIntervalMinutes (30 to 480, default 180) },
  settings: { remindersEnabled, ntfyEnabled, ntfyServer, ntfyTopic },
  logs:     [ entry, ... ],
  timers:   { breastfeed?: { startedAt }, sleep?: { startedAt }, pump?: { startedAt } }
}
```

(`app.js:7-21`; the interval limits are at `app.js:355`.)

A log entry always has `id` (from `crypto.randomUUID()`), `createdAt` and `startTime` (ISO 8601 strings) and `type`, one of `breastfeed`, `bottle`, `nappy`, `sleep`, `pump`, `medication` (`app.js:23-30`, `app.js:624-629`). The remaining fields depend on the type (`app.js:451-456`, `app.js:580-604`):

| Type | Extra fields |
|---|---|
| breastfeed, sleep | `endTime`, `durationMinutes` (created only by stopping a timer) |
| bottle | `amountMl`, `notes` |
| nappy | `nappyType` (`wet`, `dirty`, `both`), `notes` |
| pump | `durationMinutes`, `amountMl`, optional `endTime`, `notes` |
| medication | `medicationName`, `dose` (free text), `notes` |

There is no schema version inside the object. Loading merges whatever was saved over the defaults (`app.js:151-166`). The JSON backup is the same object written to a file (`app.js:777-780`), and import accepts any object that has a `logs` array (`app.js:790`). The CSV export has eleven fixed columns (`app.js:745-757`).

### Features

- Home: a next-feed countdown worked out from the last breastfeed or bottle plus the feed interval (`app.js:189-218`, `app.js:831-835`), today's totals (`app.js:220-229`), and today's last six entries (`app.js:276-278`).
- Timers for breastfeed, sleep and pump. A timer is stored as a start timestamp, so it survives the app being closed (`app.js:428-433`, `app.js:981-986`). Stopping it writes an entry (`app.js:435-458`).
- Forms for bottle, nappy, pump and medicine (`app.js:477-568`; buttons at `index.html:54`, `109`, `115`, `133`).
- Stats for a chosen day, with a bar chart in three-hour buckets (`app.js:231-240`, `app.js:309-332`).
- History: the full timeline, with delete but no edit (`app.js:280-286`, `app.js:639-649`), and CSV export (`app.js:743-775`).
- Settings: one baby profile, feed interval, reminder switches, JSON backup and import, clear all data (`app.js:342-368`, `app.js:777-819`).
- Reminders: each time a feed is logged or deleted, the app cancels the pending reminder and publishes one delayed message to an ntfy server using a fixed sequence ID and an `In: <n>m` header (`app.js:651-687`). Nothing is scheduled on the device itself.
- PWA plumbing: a manifest, a network-first caching service worker (`service-worker.js:31-42`) and an install button (`app.js:136-148`).

### What will not survive the move as it stands

1. **`localStorage` as the only store.** Inside an iOS web view it is "best effort" storage that WebKit may evict, and its place in device backups is controlled by WebKit, not the app (details under route B).
2. **ntfy reminders.** They need a network connection, a third-party server and the separate ntfy app on the phone; the web app never shows a notification itself. On iOS the replacement is a local notification scheduled on the device. One side effect (*inferred*): a shared ntfy topic today lets a second caregiver's phone receive the same reminder, and local notifications are per device.
3. **Service worker and install button.** Neither is needed when the files ship inside the app bundle. Content an app supplies from local files is treated as app-bound by WebKit [W3].
4. **File export.** CSV and JSON are saved with a blob URL and a `download` link (`app.js:1029-1039`). A WKWebView does not save a download unless the host app handles it (`WKDownload`, iOS 14.5+) [A31]. *Inferred, needs testing:* a shell would use the native share sheet or Files instead.
5. **`confirm()` prompts** for delete and clear (`app.js:642`, `app.js:813`). A web view shows them only through the host app's `WKUIDelegate` method [A31]. Whether Capacitor's shell provides this was not verified.
6. **`crypto.randomUUID()`** needs a secure context (`README.md:15`). Whether a shell's custom URL scheme counts as one was not verified.
7. **A hard-coded default baby name** in the default state (`app.js:9`) reads like a real name and should be replaced before any public release.
8. **Scaling.** Every change re-renders the entire history list (`app.js:274-282`) and rewrites the whole state (`app.js:168-170`). Fine for weeks of data, untested for a year or more (*inferred*).
9. **Existing users' data.** An iOS app cannot read the storage of a site in Safari or a Home Screen web app (*inferred* from app sandboxing). The JSON backup file is the only bridge, and the code for it exists (`app.js:777-810`).
10. Product scope, not blockers: one baby only, millilitres only, British wording ("nappy"), no editing of entries.

## The routes compared

| Point | A. Native Swift and SwiftUI | B. Web app in a shell (Capacitor; Tauri mobile and bare WKWebView behave alike) | C1. Expo/React Native or Flutter | C2. Shared core, native UI |
|---|---|---|---|---|
| 1. App Review, guideline 4.2 | No web-view question (*inferred*); ordinary review applies | Allowed in principle; rejected when the app feels like a website. Reported rejections exist. Outcome is a reviewer's judgement | Native UI, so no web-view question (*inferred*) | As A |
| 2. Data durability and device backup | SwiftData, SQLite or a file in the app container; no eviction; in device backups by default | `localStorage` and IndexedDB are best-effort and can be evicted; backup inclusion is set by WebKit. Needs a native store through a plugin | SQLite in the app container through framework packages | As A |
| 3. Reminders | Local notifications and time-sensitive level directly; AlarmKit on iOS 26+ | Local Notifications plugin, with interruption level since plugin 8.1.0 | expo-notifications or flutter_local_notifications, both expose the interruption level or equivalent | As A |
| 4. Widgets, Live Activities, Watch, Siri | Direct | Swift widget extension required, plus a bridge to pass data; community plugins reduce the Swift. Watch app is fully native | Expo: widgets and Live Activities as React components (stable since SDK 56). Flutter: Swift required. Watch native in both | As A |
| 5. In-app purchase and iCloud | StoreKit 2 directly; SwiftData or Core Data to CloudKit | Purchase plugin (RevenueCat SDK or cordova-plugin-purchase); CloudKit only through small community plugins or custom Swift | RevenueCat or expo-iap; Flutter's `in_app_purchase` (StoreKit 2 by default). CloudKit support not verified | As A |
| 6. Code carried over | None. The data format, CSV columns, design and wording carry | Nearly all of it; storage, reminders and export need rewiring. One codebase for web and iOS | None of the UI. Web could come from the same new codebase (not verified) | About 200 lines of logic |
| 7. Tooling and upkeep | Xcode only | Xcode plus Node 24 and Capacitor 9 (iOS 16+, Xcode 27+); yearly major upgrades and plugin churn | Xcode plus the framework toolchain; Expo SDK 58 needs iOS 16.4+ | Xcode, plus whatever runs the core |
| 8. Comparable baby trackers | The open-source iOS trackers found are native Swift | None found | One small Flutter tracker found | None found |

## Findings per route

### Common to every route

**Tooling.** Xcode 27.3 is the current release. It needs macOS Tahoe 26.6 or later, builds for iOS 15 to 27, and supports devices and simulators on iOS 17 or later [A26]. Since 28 April 2026 uploads must be built with Xcode 26 or later, and since 9 September 2026 apps must target iOS 13 or later [A25]. The Apple Developer Program costs 99 USD a year, charged in local currency [A28]; the fee waiver excludes individuals and sole proprietors [A28].

**Minimum iOS version.** Apple's own figures, measured 7 June 2026: iOS 26 was on 79% of all iPhones and 86% of iPhones introduced in the previous four years [A27]. The page gave no iOS 27 figure when read. The APIs this app would use set these floors: StoreKit 2 and time-sensitive notifications iOS 15 [A7][A23]; App Intents iOS 16 [A19]; Live Activities iOS 16.1 [A12]; SwiftData, StoreKit's SwiftUI store views and `LiveActivityIntent` iOS 17 [A19][A20][A23]; AlarmKit iOS 26 [A11]. *Inferred:* iOS 17 is the lowest target that keeps everything except AlarmKit, and it is also the oldest version current Xcode will debug on a device; targeting iOS 26 gives AlarmKit without availability checks and, on Apple's mid-2026 numbers, already covered about four in five iPhones.

**Reminders.** The system delivers a local notification at the scheduled time even when the app is not running [A6]. The time-sensitive level (iOS 15+) breaks through Focus and the notification summary, and the user can switch it off [A7]; "Time Sensitive Notifications" is a listed app capability [A9]. Critical alerts need an entitlement Apple must approve [A8]. iOS keeps only 64 pending local notifications per app [A10][F5]; this app needs one at a time (`app.js:669-671`). AlarmKit (iOS 26+) offers alarms and countdowns that override Focus and silent mode and come with a Live Activity countdown [A11]. A reminder can only be rescheduled when app code runs; a feed logged from a widget button or Siri runs an App Intent, which can do it (*inferred* from [A18][A19]).

**Widgets, Live Activities, Watch, Siri.** Widgets are built with SwiftUI in a widget extension, and not every SwiftUI view works there [A15]. The system renders them from a timeline, with a typical budget of 40 to 70 refreshes a day [A16], but timer text keeps counting without a refresh [A17], which suits "time since last feed". Live Activities (iOS 16.1+) get their UI from the same widget extension, stay active for up to eight hours plus up to four more on the Lock Screen, and appear in the Dynamic Island, on the Lock Screen, on a paired Apple Watch, in CarPlay and on the Mac [A12][A13]. Eight hours covers a feed; an overnight sleep timer could run past it (*inferred*). Buttons in widgets and Live Activities run App Intents [A18], and App Intents are also what expose actions to Siri, Shortcuts, Spotlight and the Action button [A19]. WKWebView's platform list does not include watchOS [A5], so a watch app is native on every route.

**In-app purchase.** Guideline 3.1.1 requires in-app purchase to unlock features [A1]. StoreKit 2 is a Swift API (iOS 15+) that can verify purchases on the device without a server and can be tested in Xcode before anything exists in App Store Connect [A23]. Guideline 3.1.2(a) says an auto-renewable subscription "must provide ongoing value" and lists examples such as cloud support and apps with "consistent, substantive updates" [A1]. The Small Business Program rate is 15% for developers under 1 million USD in yearly proceeds [A29]. *Inferred arithmetic, not verified against Apple's tax handling:* if £5.99 includes 20% UK VAT, about £4.99 remains, and 85% of that is roughly £4.24 per subscriber per year.

**Two guidelines that bear on a paid backup or sync feature.** Guideline 4.10: "You may not monetize built-in capabilities provided by the hardware or operating system ... or Apple services and technologies, such as ... iCloud storage" [A1]. Guideline 5.1.3(ii): apps "may not store personal health information in iCloud" [A1]. Whether App Review treats a baby's feed and medicine log as personal health information, and whether charging for a sync feature built on CloudKit counts as monetising iCloud storage, was not established. Open-source trackers that sync with CloudKit do exist [B2][B3].

**Other review items.** Every app needs a privacy policy link in its listing and inside the app (5.1.1(i)) [A1].

**CI and signing for an open-source project.** GitHub's standard hosted runners, including the macOS labels, are free for public repositories [G1][G2]. Xcode Cloud includes 25 compute hours a month with the developer programme [A30]. fastlane match keeps certificates and profiles in a separate private Git repository or cloud bucket [G3]. One open-source tracker's README warns that anyone building it needs their own paid membership, because the app and its widgets share data through an App Group, and must replace the bundle prefix and team ID [B1].

### A. Native rewrite in Swift and SwiftUI

- **App Review.** Guideline 4.2 is about apps that are "a repackaged website" [A1]. A native app does not raise that question (*inferred*).
- **Data.** SwiftData (iOS 17+) is built on Core Data [A20]. Files in `Documents` and `Library/Application Support` are backed up by default [A2][A3], and iCloud Backup "periodically creates a backup of the user's device, including your app's data" [A2]. Device backup restores a phone; it is not sync.
- **iCloud.** SwiftData syncs "across a person's devices" once the iCloud and Background Modes capabilities are added. The schema must avoid unique constraints, keep relationships optional, and can only be added to once it is in production [A20]. The iCloud capability needs a paid developer account [A20]. Sharing between two people's iCloud accounts is documented for Core Data with CloudKit, using a private and a shared store [A21], on top of `CKShare` [A22]. I found no SwiftData API for the shared database in the pages read.
- **Code carried over.** No code. What carries is the state shape, so the PWA's JSON backup can be imported, plus the CSV columns, the screen design and the wording.
- **Web app.** It stays a separate codebase. The shared contract is the backup file format.
- **Effort (*inferred*, working days for a solo developer leaning on AI agents).** Feature parity with today's app: 5 to 10. Local reminders: 1 to 2. StoreKit 2 paywall and restore: 2 to 4. Widgets and a Live Activity for timers: 4 to 7. Siri and Shortcuts actions: 1 to 3. Watch app: 5 to 10. Private iCloud sync: 2 to 5. Sharing between caregivers: 10 to 20, and the least predictable item. Listing, privacy policy and review rounds: 3 to 5. A first release without the watch app or sharing: about 3 to 5 weeks.
- **Upkeep.** One toolchain. The yearly Xcode and SDK requirement applies [A25].

### B. The existing web app in a native shell

**Capacitor.** Version 9 is current (9.2.0 in the repository) [C1]. It runs the app in a WKWebView, supports iOS 16+, and requires Xcode 27.0+ and Node 24+ [C1][C2]. Plugins are Swift classes callable from JavaScript [C9].

- **App Review.** The guideline says an app must be "beyond a repackaged website" and not "web clippings" [A1]; it does not ban web views. Practical reports, from forums and a blog, not from Apple:
  - A 2019 rejection quoted on the Ionic forum, for an app that only displayed a web page: the app "is not sufficiently different from a mobile browsing experience", and "Including iOS features such as push notifications, Core Location, and sharing do not provide a robust enough experience" [P3].
  - A 2020 Ionic forum thread: an app with push notifications and offline use was rejected twice under 4.2. The reviewer pointed at features that linked out to Safari. An Ionic staff member replied that a UI that visibly looks like a web page is the usual trigger and that results vary by reviewer [P2].
  - Capacitor's own configuration docs say loading a live URL in the web view "is not intended for use in production" [C7].
  - A December 2026 blog post (marked AI-assisted) notes that Apple publishes no list of features that satisfy 4.2 [P1].
  - *Inferred:* Feeding Time bundled locally, working offline, with reminders, a widget and in-app purchase is a tool, not a site wrapper, which lowers the risk. The result still cannot be known before submission.
- **Data.** WebKit's storage policy puts `localStorage`, IndexedDB, the Cache API and service workers under one regime. Data can be evicted when the app exceeds its overall quota, when the system is short of storage, or after a period without user interaction. Origins are "best effort" by default, and persistent mode is granted by heuristics such as being a Home Screen web app [W1]. Intelligent Tracking Prevention is on by default in every WKWebView app [W3]; its seven-day cap is defined in terms of Safari use [W2], and how it applies to an app's own bundled pages is not stated. Capacitor's docs say `localStorage` "must be considered transient" because "the OS will reclaim local storage from Web Views if a device is running low on space", and that the same holds for IndexedDB on iOS [C3].
- **Backup.** Web view data lives under `Library/WebKit` in the app container [W6], and `Library` (except `Caches`) is in device backups [A3]. WebKit sets backup exclusion itself, though. A WebKit change log states "We've been excluding LocalStorage data from backup on iOS" [W4]. The current source excludes the old LocalStorage directory when unified origin storage is off, and excludes each origin's directory when it is created, then re-includes it after 24 hours [W5]. Which behaviour a given iOS release ships was not tested. The safe reading is that backup of `localStorage` is not guaranteed.
- **Native storage through plugins.** Preferences (UserDefaults, "meant for small amounts of data") [C3][C4]; the community SQLite plugin, which stores under `Library/CapacitorDatabase` and has an exclude-from-backup option [C10]; the Filesystem plugin for files in `Documents` [C8].
- **Reminders.** `@capacitor/local-notifications` schedules on the device and has exposed the iOS interruption level since version 8.1.0 [C5]. No AlarmKit plugin was looked for.
- **Widgets and Live Activities.** "Neither one runs in your WebView"; the web app can only feed them through shared storage and a plugin [P4]. Community plugins from one vendor let layouts be described as SVG templates or JSON instead of SwiftUI, but still need a widget extension target, an App Group and Xcode set-up [C11][C12]. These are the vendor's own claims.
- **In-app purchase.** Capacitor's guide points to `cordova-plugin-purchase` [C6]. RevenueCat publishes a Capacitor SDK that wraps StoreKit (Capacitor 8 and 9, iOS 15+) [C13]; RevenueCat is free up to 2,500 USD of monthly tracked revenue, then 1% [R1]. *Inferred:* it is a third-party service that sees purchase events, which matters for a "local-first, private" promise.
- **iCloud.** Only small community plugins turned up in search; none was read. A custom Swift plugin is the likely path (*inferred*).
- **Code carried over.** Nearly all of the HTML, CSS and JavaScript. Storage (`app.js:151-170`), reminders (`app.js:651-741`) and export (`app.js:1029-1039`) need a native path, with the browser path kept for the web. Web and iOS stay one codebase.
- **Effort (*inferred*).** Shell, bundling, icons: 1 to 2 days. Storage move: 2 to 3. Reminders: 1 to 2. Export, prompts and similar fixes: 1 to 2. Purchase plugin: 2 to 4. Making it feel native enough for review: 3 to 6. First release: about 2 to 3 weeks. Widgets and a Live Activity later cost the same Swift work as route A plus 2 to 3 days of bridge; the watch app is the same as route A plus a way to get data to it.
- **Upkeep.** Capacitor's docs list versions 2 to 9, each tied to minimum Xcode and iOS versions [C1][C2], and plugins track Capacitor majors [C11][C12][C13]. A repository with no build step gains a Node toolchain.

**Tauri mobile.** Also a WKWebView on iOS [T6]. It needs Rust as well as Xcode [T1]. Official plugins cover notifications, SQL, a key-value store, biometrics and deep links; in-app purchase and widgets exist only as community plugins [T2][T3]. Native plugin code is Swift [T5], and App Store builds go through Xcode [T4]. The review and storage position is the same as Capacitor's (*inferred*).

**Bare WKWebView.** No framework to keep up with, but you write the JavaScript-to-Swift bridge, the dialog handling and the download handling yourself [A31], and every native feature by hand. The review and storage position is the same (*inferred*).

**Staying a PWA.** Not a route to the App Store: a Home Screen web app cannot use in-app purchase. It can receive Web Push since iOS 16.4 [W7], which needs a push server. This is why the PWA leans on ntfy today.

### C. In between

**Expo and React Native.** Expo SDK 58 supports iOS 16.4+ and Xcode 26.4+ [X4]. Its `expo-widgets` library, stable since SDK 56 (June 2026), builds Home Screen widgets and Live Activities as React components "with no SwiftUI required" and generates the widget extension and App Group [X1][X2]; widget code runs in an isolated runtime and can use only Expo's SwiftUI components [X1]. `expo-notifications` schedules local notifications and exposes the time-sensitive level [X3]. In-app purchase goes through RevenueCat or `expo-iap`, both needing a development build [X5]. The free hosted build tier allows 15 iOS builds a month [X6]. The UI is rewritten in React Native; the roughly 200 lines of plain logic could be reused (*inferred*). A watch app is still native Swift (*inferred*).

**Flutter.** Supports iOS 15 to 27 [F1]. `home_widget` "does not allow writing Widgets with Flutter itself. It still requires writing the Widgets with native code" [F2], and `live_activities` requires a widget extension written in Swift [F3]. `in_app_purchase` uses StoreKit 2 by default [F4], and `flutter_local_notifications` handles scheduling [F5]. Everything is rewritten in Dart.

**Shared core with a native UI.** Options that exist: run the existing JavaScript logic inside the app with JavaScriptCore, with no web view [A24]; Kotlin Multiplatform, where iOS and Kotlin/JS are stable and Kotlin/Wasm is beta [K1]; Skip, which shares Swift between iOS and Android, not the web [K2]. The logic in this app is date arithmetic, totals and formatting (`app.js:831-1027`). *Inferred:* a shared core would cost more to set up than rewriting those lines, and the real shared asset is the backup file format.

### What comparable trackers are built with

Found by searching GitHub on the date read; star counts are as shown then.

- **Baby Buddy Companion** (open source, BSD-2-Clause, on the App Store): native Swift, iOS 17+, with Home Screen, Lock Screen and StandBy widgets, timers started from a widget, a Live Activity and local notifications. Free with an optional tip. It is a client for a self-hosted server [B1].
- **Maby** (open source, GPL-3.0, last pushed July 2024): Swift for iOS and watchOS, syncing through `NSPersistentCloudKitContainer`; its watch app depends on CloudKit to reach the phone's data [B2].
- **Baby Tracker Pro** (closed source, solo developer): Swift, SwiftUI and CloudKit; sharing with a partner and a nanny was the stated reason for building it [B3].
- **Baby Buddy** (2,971 stars): a self-hosted Python web app [B4]. **Sprout Track** (418 stars): a self-hosted Next.js app installable as a PWA [B5]. **mikebarkmin/baby-tracker** (74 stars): a PWA with real-time family sharing [B6].
- **Sara** (26 stars, GPL-3.0): the only Flutter tracker of any size in the results [B7].
- **Huckleberry** (commercial): a third-party, reverse-engineered client reports a Firebase Firestore backend [B8]. Its UI technology was not found.
- No tracker built on Capacitor or Tauri was found, and the stacks of the other large commercial trackers were not found.

## What this means for the decision

These are the facts that constrain the choice, not a recommendation.

1. **Swift is needed for the system surfaces on almost every route.** Widgets, Live Activities, the Dynamic Island and Siri actions are SwiftUI and App Intents [A13][A15][A18]. The one exception found is Expo's `expo-widgets` [X1]. The Apple Watch is native on every route [A5].
2. **Only route B keeps one codebase with the web app.** On the others the web app and the iOS app share a file format and nothing else.
3. **The code being reused is small.** About 1,060 lines of JavaScript, roughly 200 of them free of page code (`app.js:831-1027`). Reuse saves days, not months (*inferred*).
4. **`localStorage` cannot stay the only store on any route.** WebKit calls it best-effort [W1], Capacitor calls it transient [C3], and its backup status is WebKit's choice [W4][W5]. Route B needs a storage migration too.
5. **Route B's review outcome cannot be known in advance.** The guideline is a judgement about feeling "app-like" [A1], and reported rejections cite web-like UI and thin function [P2][P3].
6. **Payment has to be Apple's in-app purchase** [A1], which means native StoreKit code or a plugin on every route. A subscription must show ongoing value [A1]. Because the source is open, anyone can build an unlocked copy (*inferred*); the one open-source tracker found on the App Store is free with a tip [B1].
7. **A paid backup or caregiver-sync feature meets two guidelines on any route:** no monetising iCloud storage (4.10) and no personal health information in iCloud (5.1.3(ii)) [A1]. How they apply here is unresolved.
8. **Sync across one person's devices and sharing between caregivers are different jobs.** The first is a documented SwiftData feature [A20]. The second needs CloudKit sharing, documented for Core Data [A21], or a server. Today's ntfy topic quietly gives two phones the same reminder; local notifications do not (*inferred*).
9. **Open-source iOS projects have per-team parts.** Signing identities, bundle IDs and App Groups belong to one developer account, so contributors need their own paid membership to run widgets [B1]. CI itself is free on public repositories [G1].
10. **The JSON backup is the migration path** for existing PWA users on every route (`app.js:777-810`).

## Not verified

- Whether App Review would accept this particular app as a Capacitor build. Only real submissions can show it. Apple Developer Forums threads on 4.2 could not be read (the pages need JavaScript).
- How the WebKit backup-exclusion code behaves on shipping iOS versions, and whether WebKit's time-based eviction applies to an app's own bundled pages. I read source and blog posts; I ran nothing.
- Whether `crypto.randomUUID()`, `confirm()`, `<dialog>` and blob downloads work unchanged inside Capacitor's web view.
- Where SwiftData puts its default store, and whether SwiftData can use CloudKit's shared database.
- How guidelines 4.10 and 5.1.3(ii) are applied to baby trackers that sell iCloud sync.
- iOS 27 adoption. Apple's page showed only June 2026 figures for iOS 26.
- CloudKit options from React Native and Flutter; whether an Expo or Flutter codebase could also replace the web app; Tauri's scheduled-notification behaviour and minimum iOS version.
- The developer programme price in pounds, and Apple's exact VAT and commission arithmetic for a UK subscription.
- Whether any open-source licence conflicts with App Store distribution. Not researched.
- What replaces cross-phone reminders (push through APNs or CloudKit subscriptions). Not researched.
- The technology behind commercial trackers other than the Huckleberry backend report.
- All effort figures. They are estimates.

## Sources

All read 17 to 18 December 2026.

**Apple**

- [A1] App Review Guidelines (last updated 16 October 2026): https://developer.apple.com/app-store/review/guidelines/
- [A2] Optimizing Your App's Data for iCloud Backup: https://developer.apple.com/documentation/foundation/optimizing-your-app-s-data-for-icloud-backup
- [A3] File System Programming Guide, File System Basics (archive): https://developer.apple.com/library/archive/documentation/FileManagement/Conceptual/FileSystemProgrammingGuide/FileSystemOverview/FileSystemOverview.html
- [A5] WKWebView: https://developer.apple.com/documentation/webkit/wkwebview ; WKWebsiteDataStore: https://developer.apple.com/documentation/webkit/wkwebsitedatastore
- [A6] Scheduling a notification locally from your app: https://developer.apple.com/documentation/usernotifications/scheduling-a-notification-locally-from-your-app
- [A7] UNNotificationInterruptionLevel.timeSensitive: https://developer.apple.com/documentation/usernotifications/unnotificationinterruptionlevel/timesensitive
- [A8] UNNotificationInterruptionLevel.critical: https://developer.apple.com/documentation/usernotifications/unnotificationinterruptionlevel/critical
- [A9] Supported capabilities (iOS): https://developer.apple.com/help/account/reference/supported-capabilities-ios
- [A10] UILocalNotification (the 64-notification limit): https://developer.apple.com/documentation/uikit/uilocalnotification
- [A11] AlarmKit: https://developer.apple.com/documentation/alarmkit ; Scheduling an alarm with AlarmKit: https://developer.apple.com/documentation/alarmkit/scheduling-an-alarm-with-alarmkit
- [A12] ActivityKit: https://developer.apple.com/documentation/activitykit
- [A13] Displaying live data with Live Activities: https://developer.apple.com/documentation/activitykit/displaying-live-data-with-live-activities
- [A15] WidgetKit: https://developer.apple.com/documentation/widgetkit ; Creating a widget extension: https://developer.apple.com/documentation/widgetkit/creating-a-widget-extension
- [A16] Keeping a widget up to date: https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date
- [A17] Displaying dynamic dates in widgets: https://developer.apple.com/documentation/widgetkit/displaying-dynamic-dates
- [A18] Adding interactivity to widgets and Live Activities: https://developer.apple.com/documentation/widgetkit/adding-interactivity-to-widgets-and-live-activities
- [A19] App Intents: https://developer.apple.com/documentation/appintents ; LiveActivityIntent: https://developer.apple.com/documentation/appintents/liveactivityintent
- [A20] SwiftData: https://developer.apple.com/documentation/swiftdata ; Syncing model data across a person's devices: https://developer.apple.com/documentation/swiftdata/syncing-model-data-across-a-persons-devices
- [A21] NSPersistentCloudKitContainer: https://developer.apple.com/documentation/coredata/nspersistentcloudkitcontainer ; Sharing Core Data objects between iCloud users: https://developer.apple.com/documentation/coredata/sharing-core-data-objects-between-icloud-users
- [A22] CKShare: https://developer.apple.com/documentation/cloudkit/ckshare
- [A23] Apple In-App Purchase: https://developer.apple.com/documentation/storekit/in-app-purchase ; Product: https://developer.apple.com/documentation/storekit/product ; SubscriptionStoreView: https://developer.apple.com/documentation/storekit/subscriptionstoreview
- [A24] JavaScriptCore: https://developer.apple.com/documentation/javascriptcore
- [A25] Upcoming requirements: https://developer.apple.com/news/upcoming-requirements/
- [A26] Xcode support matrix: https://developer.apple.com/support/xcode/
- [A27] App Store support page, iOS and iPadOS usage: https://developer.apple.com/support/app-store/
- [A28] Enrollment (fee): https://developer.apple.com/support/enrollment/ ; Fee waivers: https://developer.apple.com/support/membership-fee-waiver/
- [A29] App Store Small Business Program: https://developer.apple.com/app-store/small-business-program/
- [A30] Xcode Cloud: https://developer.apple.com/xcode-cloud/
- [A31] WKUIDelegate confirm panel: https://developer.apple.com/documentation/webkit/wkuidelegate/webview(_:runjavascriptconfirmpanelwithmessage:initiatedbyframe:completionhandler:) ; WKDownload: https://developer.apple.com/documentation/webkit/wkdownload

**WebKit**

- [W1] Updates to Storage Policy (10 August 2023): https://webkit.org/blog/14403/updates-to-storage-policy/
- [W2] Full Third-Party Cookie Blocking and More (the seven-day cap): https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/
- [W3] App-Bound Domains: https://webkit.org/blog/10882/app-bound-domains/
- [W4] WebKit bug 236423, "Exclude new LocalStorage directory from backup on iOS": https://bugs.webkit.org/show_bug.cgi?id=236423
- [W5] WebKit source, `NetworkStorageManager.cpp` on `main`: https://github.com/WebKit/WebKit/blob/main/Source/WebKit/NetworkProcess/storage/NetworkStorageManager.cpp
- [W6] WebKit source, `WebsiteDataStoreCocoa.mm` on `main`: https://github.com/WebKit/WebKit/blob/main/Source/WebKit/UIProcess/WebsiteData/Cocoa/WebsiteDataStoreCocoa.mm
- [W7] Web Push for Web Apps on iOS and iPadOS: https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/

**Capacitor**

- [C1] Capacitor iOS documentation (v9): https://capacitorjs.com/docs/ios ; version from https://github.com/ionic-team/capacitor/blob/main/ios/package.json
- [C2] Environment setup: https://capacitorjs.com/docs/getting-started/environment-setup
- [C3] Data storage guide: https://capacitorjs.com/docs/guides/storage
- [C4] Preferences plugin: https://capacitorjs.com/docs/apis/preferences
- [C5] Local Notifications plugin: https://capacitorjs.com/docs/apis/local-notifications
- [C6] In-app purchases guide: https://capacitorjs.com/docs/guides/in-app-purchases
- [C7] Configuration reference: https://capacitorjs.com/docs/config
- [C8] Filesystem plugin: https://capacitorjs.com/docs/apis/filesystem
- [C9] iOS plugin guide: https://capacitorjs.com/docs/plugins/ios
- [C10] Community SQLite plugin README: https://github.com/capacitor-community/sqlite
- [C11] Capgo widget kit plugin README (vendor): https://github.com/Cap-go/capacitor-widget-kit
- [C12] Capgo live activities plugin README (vendor): https://github.com/Cap-go/capacitor-live-activities
- [C13] RevenueCat Capacitor SDK README: https://github.com/RevenueCat/purchases-capacitor

**Tauri**

- [T1] Prerequisites: https://v2.tauri.app/start/prerequisites/
- [T2] Notification plugin: https://v2.tauri.app/plugin/notification/
- [T3] Plugin list: https://v2.tauri.app/plugin/
- [T4] App Store distribution: https://v2.tauri.app/distribute/app-store/
- [T5] Mobile plugin development: https://v2.tauri.app/develop/plugins/develop-mobile/
- [T6] Webview versions: https://v2.tauri.app/reference/webview-versions/

**Expo, Flutter and others**

- [X1] expo-widgets documentation: https://docs.expo.dev/versions/latest/sdk/widgets/
- [X2] Expo blog, "iOS widgets and Live Activities are stable in Expo SDK 56" (18 June 2026): https://expo.dev/blog/ios-widgets-and-live-activities-in-expo
- [X3] expo-notifications documentation: https://docs.expo.dev/versions/latest/sdk/notifications/
- [X4] Expo SDK version table: https://docs.expo.dev/versions/latest/
- [X5] Expo in-app purchases guide: https://docs.expo.dev/guides/in-app-purchases/
- [X6] Expo pricing: https://expo.dev/pricing
- [F1] Flutter supported platforms: https://docs.flutter.dev/reference/supported-platforms
- [F2] home_widget: https://pub.dev/packages/home_widget
- [F3] live_activities: https://pub.dev/packages/live_activities
- [F4] in_app_purchase: https://pub.dev/packages/in_app_purchase
- [F5] flutter_local_notifications: https://pub.dev/packages/flutter_local_notifications
- [K1] Kotlin Multiplatform platform stability: https://kotlinlang.org/docs/multiplatform/supported-platforms.html
- [K2] Skip documentation: https://skip.dev/docs/
- [R1] RevenueCat pricing: https://www.revenuecat.com/pricing/

**Practical experience (forums and blogs, not primary)**

- [P1] Launchray, "Wrapping your web app with Capacitor? What Apple's guideline 4.2 actually asks for" (blog, marked AI-assisted): https://dev.to/launchray/wrapping-your-web-app-with-capacitor-what-apples-guideline-42-actually-asks-for-2m8o
- [P2] Ionic forum, "App Store Rejection 4.2 - Design: Minimum Functionality" (December 2020): https://forum.ionicframework.com/t/app-store-rejection-4-2-design-minimum-functionality-my-first-after-2-years-of-ionic/200908
- [P3] Ionic forum, "App only functioning webview is always to be rejected on ios appstore?" (December 2019): https://forum.ionicframework.com/t/app-only-functioning-webview-is-always-to-be-rejected-on-ios-appstore/179828
- [P4] HybridMob, "Home screen widgets and iOS Live Activities for Ionic apps" (agency tutorial): https://hybridmob.com/tutorials/ionic-widgets-live-activities-capacitor

**Comparable trackers**

- [B1] Baby Buddy Companion: https://github.com/kguy18/babybuddyios and https://babybuddy.app/
- [B2] Maby: https://github.com/sleepyfran/maby
- [B3] Baby Tracker Pro project page: https://kylebrowning.com/projects/baby-tracker-pro/
- [B4] Baby Buddy: https://github.com/babybuddy/babybuddy
- [B5] Sprout Track: https://github.com/Oak-and-Sprout/sprout-track
- [B6] baby-tracker (PWA): https://github.com/mikebarkmin/baby-tracker
- [B7] Sara baby tracker (Flutter): https://github.com/suleymansurucu/flutter_sara_baby_tracker_and_sounds
- [B8] py-huckleberry-api (third-party, reverse-engineered): https://github.com/Woyken/py-huckleberry-api

**CI and signing**

- [G1] GitHub Actions billing: https://docs.github.com/en/billing/concepts/product-billing/github-actions
- [G2] GitHub-hosted runners: https://docs.github.com/en/actions/reference/runners/github-hosted-runners
- [G3] fastlane match: https://docs.fastlane.tools/actions/match/
