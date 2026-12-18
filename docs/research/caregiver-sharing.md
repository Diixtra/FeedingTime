# How two caregivers can share a log when we hold nobody's data

Research note for Feeding Time. Sources were read on 2026-12-18 unless a different date is given. Every claim carries a source tag such as [K1]; the tags are listed under "Sources". Anything marked *(inferred)* is my reasoning from the sources, not something a source says outright. All effort figures are inference. This is not legal advice.

This note builds on three earlier ones and does not repeat them: `backup-options.md` [N1] (CloudKit private and shared databases, an encrypted store we run, export, ICO positions, Apple guidelines 4.10 and 5.1.3(ii)), `competitor-pricing.md` [N2] (who shares and who charges) and `uk-law-and-app-review.md` [N3].

## Answer in one paragraph

No single route gives two caregivers a shared log across iPhone and Android, with no effort from them, while we run nothing. The routes that keep us holding nothing are: sending a file and merging it (works everywhere, needs a person to act each time); a file in a cloud both people already use (works, but only through each provider's own sign-in and API if it is to be dependable on both platforms, and a shared folder is harder than a shared file) [D1][D9][F7]; Apple's CloudKit sharing (good between two iPhones, and reachable from Android only through a web sign-in to an Apple Account that Apple documents for "the web or other platforms" but whose licence terms speak of web versions of the app) [K1][K4][K6]; and direct sync over the home Wi-Fi after a QR-code pairing, which one shipping tracker already does between iPhone and Android with no server [T5][T7]. Anything that works while the two phones are apart and needs no cloud account has a relay in the middle. A relay we run stores ciphertext and identifiers, so it breaks "we run no storage" and most likely makes us a controller *(inferred)* [I2]; a third party's relay such as ntfy.sh keeps messages for 12 hours, limits an address to 250 messages a day and promises only "best effort" [R1][R3][R6]; a relay the person supplies keeps us clean but suits very few parents. Every route needs the same merge code on both platforms, and for a log this small a hand-written merge (union by UUID, newest edit wins, deletions kept as markers) is enough; the mature CRDT libraries are stronger on Swift than on Kotlin [M5][M6][M8].

## Options compared

"UK GDPR position" is inferred from ICO guidance in every row. "Build size" is inference: rough working weeks for one developer across both platforms, on top of the shared merge code (see "The merge model"), which is about one to two weeks by itself.

| Option | Set-up for the caregivers | Lag | iPhone and Android together | What we hold | Our UK GDPR position (inferred) | Store-rule risk | Build size (inferred) |
|---|---|---|---|---|---|---|---|
| 1. Send a file by hand and merge | None beyond having the app; each sync is a share-sheet action and a tap to import | Until someone sends; minutes to days | Yes. Messages, email and, on many recent Android phones, Quick Share to AirDrop [P13] | Nothing | Neither controller nor processor for the log | Low | 1 to 2 weeks |
| 2a. Shared file through the system file pickers | Both install the same cloud app, one shares a file, each picks it once in our app | When each app is next opened, plus the provider's own sync delay | Partly. Not iCloud Drive (no Android client) [K7]; third-party providers vary [F10][F11] | Nothing | Same as option 1 | Low to medium (iCloud Drive variant meets 5.1.3(ii)) [G1] | 2 to 4 weeks |
| 2b. Shared file through the provider's API and sign-in | Each signs in to Google, Dropbox or Microsoft inside our app and approves access | When the app is next opened; background runs are at the system's discretion [F3][F9] | Yes, per provider | Nothing on a server. We own the app registration with each provider | Same as option 1; provider policies apply to us [D5] | Medium: provider verification and production approval [D4][D7] | 4 to 8 weeks for the first provider, less for each further one |
| 3. CloudKit sharing | iPhone: accept an iCloud invitation. Android: sign in to an Apple Account in a web view, again every two weeks at most [K2] | System-decided; "may take time" [N1][T12] | iPhone to iPhone: yes. Android: technically reachable, licence position unclear [K1][K6] | Nothing | Unsettled; Apple's agreement makes us responsible for data stored through CloudKit [K6][N3] | Medium to high: 5.1.3(ii) and the licence clause on health information [G1][K6] | iPhone 3 to 6 weeks; Android client a further 4 to 8 weeks |
| 4. Direct sync on the same Wi-Fi after QR pairing | Scan a QR code once; afterwards open both apps on the same network | Until both phones are on the same Wi-Fi with the app open | Yes (Bonjour and Android NSD are the same protocol) [P2]. Shipping precedent [T5] | Nothing | Same as option 1 | Low: local network permission prompts on both platforms [P1][P3] | 3 to 6 weeks |
| 5a. End-to-end encrypted relay we run | Scan a QR code once | Seconds to minutes while the app is open; needs our push server to wake a phone | Yes | Ciphertext for a short time, IP addresses, device or topic identifiers, push tokens | Most likely a controller for what the relay holds | Low to medium: privacy labels must be answered carefully [G2][G3] | 2 to 4 weeks of app work, 1 to 2 weeks of server, then running it |
| 5b. A third party's relay (for example ntfy.sh) | Scan a QR code once | Seconds to minutes while both open the app within the relay's retention (12 hours on ntfy.sh) [R3] | Yes | Nothing | Unclear: we pick the relay and build it in | Low; depends on the relay's terms [R6] | 2 to 4 weeks |
| 5c. A relay or storage the person supplies (WebDAV, Nextcloud, own ntfy) | Run or rent a server and type its address into both phones | When the app is next opened | Yes | Nothing | Same as option 1 | Low | 2 to 3 weeks |
| 6. Riding on something else (shared calendar, chat app, email) | Varies; a shared calendar needs both to subscribe to it | The carrier's own sync | A shared Google calendar is reachable on both *(inferred)* | Nothing | Same as option 1 | Medium: full calendar access is a broad permission [C1] | 2 to 3 weeks, fragile |

## 1. Sending a file by hand and merging it

**How it works.** The PWA already exports its whole state as JSON. On iOS the app presents the system share sheet, which offers "standard services" such as mail and messages [P18]; on Android the Sharesheet does the same job [P15]. To receive, the iOS app declares its own file type so the system offers "open in Feeding Time" [P17], and the Android app declares an intent filter for the type [P16]. The receiving app merges the file into its own log instead of replacing it.

**iPhone to Android nearby.** AirDrop and Quick Share used to be separate. Google announced on 20 November 2025 that Quick Share works with AirDrop, starting with the Pixel 10 family [P12]. Google's help page now lists "Pixel 8a or later" and "certain Samsung, Oppo, OnePlus, Vivo, Xiaomi, Honor, Transsion, and Motorola devices"; the iPhone owner has to set AirDrop to "Everyone for 10 minutes" each time [P13]. On Android phones without that support, Quick Share falls back to a QR code and Google's servers, where files "remain available for download for 24 hours" [P13]. This is something the two people do in the system share sheet; our app only supplies the file *(inferred)*.

**What each caregiver does.** Nothing to set up. Each sync is: export, pick a person or app, and the other person taps the file. To get both phones level, the exchange has to happen in both directions, or one phone sends, the other merges and sends back *(inferred)*.

**Lag.** As long as the people leave it. Nothing arrives by itself.

**Both logging at once.** Harmless, as long as import is a merge. Each phone keeps logging; the next exchange combines them. See "The merge model".

**What we hold.** Nothing. The file passes through whatever the person chose (iMessage, WhatsApp, email), which is their own use of that service *(inferred)*.

**Store rules.** Nothing specific. Google's data safety form does not count data "only processed locally on the user's device", and a transfer "based on a specific user-initiated action" is not "sharing" [G3]. Apple's label counts only data sent off the device "in a way that allows you and/or your third-party partners to access it" [G2].

**Build** *(inferred)*: 1 to 2 weeks on top of the merge code. Export exists already; the work is the custom file type, the import-and-merge screen and a "what changed" summary. A reviewer complaint recorded in the earlier pricing note was about parents "exporting and re-importing files" in another tracker [N2], so this is a fallback more than a feature.

## 2. A file or folder in a cloud both people already use

There are two different ways to build this and they behave differently.

### 2a. Through the system file pickers, with no sign-in in our app

**iOS.** A person can pick a folder "from any of the available file providers"; the app gets a security-scoped URL covering the folder and anything later added to it, and "can even save a bookmark for this URL, letting it access the directory the next time it launches". Access must be wrapped in start and stop calls and go through a file coordinator, which also keeps the app from clashing with the provider's own process over the same file [F1][F2], and Apple warns that resolving a saved bookmark or reading the folder "can fail" [F1]. Third-party clouds appear here through "a File Provider extension" [F1], which means the provider's own app has to be installed *(inferred)*.

**Android.** The Storage Access Framework lets a person pick a file (`ACTION_OPEN_DOCUMENT`) or a folder (`ACTION_OPEN_DOCUMENT_TREE`) from any documents provider, "including external storage volumes and cloud-based storage", and the app can persist the permission across restarts [F4][F5]. A provider is only offered for folder picking if it declares support for parent-child checks (`FLAG_SUPPORTS_IS_CHILD`) [F6][F8]. Developers report that Google Drive and OneDrive do not appear in the folder picker although they do appear in the file picker (Stack Overflow answers from 2015 and 2020; forum source, not re-tested) [F7]. Nextcloud's Android client had the same gap reported in 2016 [F8].

**Is a shared folder reachable from both platforms?**
- iCloud Drive: no. Without an Apple device, iCloud is reached "from any supported web browser" [K7]; there is no Android storage provider for it *(inferred from Apple offering only the website)*.
- Google Drive, Dropbox, OneDrive: each has an app on both platforms. In practice a single file is the dependable unit. A password manager that syncs one database file this way lists Google Drive, OneDrive and iCloud Drive as "full support" through the iOS Files app and Dropbox as "full support, with occasional issues" (tested 2023) [F10]. A notes app that needs a whole folder describes Google Drive as "limited functionality on iOS" and says OneDrive "isn't officially supported" for its folders on iOS and "may not function well" on Android [F11]. Both are practical-experience sources, not platform documentation.
- Whether an item that the other person shared (as opposed to one in your own drive) shows up as writable in each provider's picker was not verified.

**Background.** iOS gives an app refresh task "up to 30 seconds" at a time the system chooses [F3]; Android's WorkManager runs periodic work no more often than every 15 minutes and may delay or skip a run [F9]. Whether a bookmarked third-party folder can be read reliably from an iOS background task was not verified; the dependable moment is when the app is opened *(inferred)*.

**Lag.** The app writes to the provider's local copy; the provider's own app uploads and downloads on its own schedule. Expect "when each person next opens the app, give or take the provider's sync" *(inferred)*.

**Both logging at once.** If both phones rewrite one file, the provider may keep one and set the other aside as a "conflicted copy", which the Ink & Switch local-first essay shows for Dropbox [M2]. Two designs avoid losing data *(inferred)*: each phone writes only its own file and reads the other's (needs folder access), or each phone reads, merges and writes back, and also merges any conflicted copies it finds.

### 2b. Through the provider's own API, with an OAuth sign-in inside our app

**Google Drive.** The `drive.file` scope is "non-sensitive" and covers files "that you open with an app or that the user shares with an app while using the Google Picker API or the app's file picker"; full-drive scopes are "restricted", limited to certain app types, and need a security assessment if restricted data is stored on or transmitted to servers [D1]. The hidden per-app data folder cannot be used for sharing: "You can't share files or folders inside the application data folder" [D2]. So the workable shape is one ordinary file, created by the first caregiver's app, shared in Drive with the second caregiver, who then picks it once so their copy of the app is granted access *(inferred from [D1][D3])*. A public app must still pass Google's brand verification (a homepage on a domain we own and a privacy policy linked from it) [D4] and follow the API Services User Data Policy [D5]. Sign-in on a phone goes through the system browser or Google's mobile libraries [D6].

**Dropbox.** An "App folder" app gets only its own folder; "Full Dropbox" gets everything, and Dropbox reviews whether the broader permission is justified [D7]. Dropbox staff state on its developer forum that "app folders are incompatible with shared folders" [D9], so a shared log needs Full Dropbox access *(inferred)*. A new app starts in development status, where it "can only be linked with up to 500 total Dropbox users", and once it links 50 it has two weeks to get production approval before new links are frozen [D7]. Apps without a server, and open-source apps, are told to use PKCE instead of a client secret [D8].

**OneDrive (Microsoft Graph).** `Files.ReadWrite.AppFolder` gives an app its own folder in a personal OneDrive [D10][D11]. The call that lists items another person shared needs `Files.Read.All` or wider, and that `sharedWithMe` call is marked deprecated, operating "in a degraded state until November, 2026" [D12]. How a personal-account app should now find a shared item was not verified.

**What each caregiver does.** Sign in to the same provider inside our app and approve the consent screen; one shares the file with the other in the provider's own sharing screen; the other picks it once. After that, nothing.

**What we hold.** Nothing on a server: the tokens live on each phone *(inferred)*. We do hold the registration with each provider (client ID, consent screen, privacy policy), and the provider can see which of its users use our app *(inferred)*.

**Store rules.** If the provider is iCloud Drive, guideline 5.1.3(ii) applies: apps "may not store personal health information in iCloud" [G1]. For other providers the Apple and Google forms treat this as data the person sends to their own account; Google's form asks about data "you" collect and exempts user-initiated transfers [G3]. Google Play requires every app to complete the health apps declaration and to publish a privacy policy [G4][G5], and its user data policy counts "health data" as personal and sensitive user data [G6].

**Build** *(inferred)*: 2a is 2 to 4 weeks, mostly handling the ways pickers and bookmarks fail. 2b is 4 to 8 weeks for the first provider on both platforms (sign-in, token refresh, upload with a revision check, error states), plus the provider's verification paperwork, and each provider is a separate integration.

## 3. Apple's CloudKit sharing, and whether Android can reach it

The earlier backup note covers how CloudKit sharing works between Apple devices: the owner shares a zone from their private database, each participant needs "an active iCloud account", and the shared records count against the owner's storage [N1][K5]. This section only adds the Android question.

**Can a non-Apple client reach CloudKit at all?** Yes. Apple's current documentation says: "To access iCloud data from the web or other platforms, you can use CloudKit JS or CloudKit Web Services after obtaining a token" [K1]. The web services are plain HTTPS calls authorised by an API token made in the CloudKit console plus, for anything private, a per-user web auth token [K2].

**Can it reach a share?** The web services include a call that "accepts a share on behalf of the current user" [K3], and CloudKit JS exposes `acceptShares` and a `sharedCloudDatabase` ("the database containing shared records accepted by the current user") [K4].

**How the Android caregiver signs in.** Apple presents its own sign-in page "through a redirect URL so that the user's credentials remain confidential", and Apple's reference says an API token can be used "from a website or an embedded web view in a native app" [K2]. The resulting token "expires 30 minutes after it is created", or after two weeks if the person ticks "Keep me signed in" [K2]. That reference was last updated in 2016; current token lifetimes were not tested. So the Android caregiver would sign in again at least every two weeks *(inferred)*.

**Does the Android caregiver need an Apple device?** An Apple Account can be created on the web or on an Android device [K8], and a web-only account gets "1 GB of free storage" [K7]. Whether a web-only account counts as "an active iCloud account" for accepting a CloudKit share was not verified.

**Licence position.** The developer agreement defines the CloudKit APIs as usable by "Your Applications, Web Software, and/or Your end users", defines Web Software as "web-based versions of Your software applications that have the same title and substantially equivalent features", and permits Web Software to use iCloud "only so long as Your use of the iCloud service in such Web Software is comparable to Your use in the corresponding Licensed Application, as determined in Apple's sole discretion" [K6]. A native Android app is not obviously "web-based" *(inferred)*, so this route rests on Apple's discretion.

**Health information.** Guideline 5.1.3(ii) says apps "may not store personal health information in iCloud" [G1]. The agreement adds that, unless Apple permits it in writing, a developer will not use iCloud or the CloudKit APIs "to create, receive, maintain or transmit any sensitive, individually-identifiable health information" [K6]. Two trackers on the store today share feeds and medication through CloudKit [T10][T12], which shows such apps pass review but not how Apple reads the clause *(inferred)*.

**Lag and conflicts.** Timing is the system's choice on iOS [N1]; an Android web client would have to poll when opened, since CloudKit's push goes to Apple devices *(inferred)*. CloudKit resolves a clash per record, so the merge rules in this note still have to be applied by the app *(inferred)*.

**What we hold and UK GDPR.** Nothing we can read [N1]. The agreement says Apple acts as "Your agent" for personal data stored through CloudKit and leaves the developer responsible for compliance [K6][N3], so the position is weaker than data that never leaves the phone *(inferred, as in the earlier law note)*.

**Build** *(inferred)*: iPhone to iPhone is 3 to 6 weeks (sync engine, share and accept flow, error states). An Android client on the web services is a further 4 to 8 weeks with no Apple library to lean on, and it carries the licence and re-sign-in risks above.

## 4. Direct phone-to-phone sync when the two are together

**What works between iPhone and Android.**
- *Same Wi-Fi, found by Bonjour.* Android's Network Service Discovery "implements the DNS-based Service Discovery (DNS-SD) mechanism", the same protocol family as Bonjour, and Android's guide names Bonjour alongside it [P2]. An iOS app must declare `NSLocalNetworkUsageDescription`, and the first local network use triggers a system alert the person can refuse [P1]. From Android 17, apps targeting it need the new `ACCESS_LOCAL_NETWORK` runtime permission, and the "local network is blocked by default" until granted; `NsdManager` is named as affected [P3].
- *Bluetooth Low Energy.* Both platforms have it; Core Bluetooth supports background use only in limited ways [P9]. Its low data rate suits a small log but it is the fiddliest transport to make reliable *(inferred)*.
- *Wi-Fi Aware.* A Wi-Fi Alliance standard for peer-to-peer links "without an internet connection or access point". Apple added a framework in iOS 26 (iPhone 12 and later), with pairing "for device-to-device and app-to-app use cases" [P5][P6]; Android has had it since 8.0 on phones with the hardware [P7]. An iPhone-to-Android app link over it was not verified in practice.
- *QR codes.* Every phone can show and scan one. A single QR code holds at most 2,953 bytes of binary data [P14], which is plenty for a pairing secret and an address but not for a log that grows by several kilobytes a day *(inferred; size estimate under "The merge model")*.

**What does not work across the two.**
- *Multipeer Connectivity* is an Apple framework for Apple platforms [P4].
- *AirDrop and Quick Share* now interoperate on many phones [P12][P13], but they are system file-sharing features the person drives, not something an app can use to sync silently *(inferred)*. They belong to option 1.
- *NFC.* Core NFC reads and writes tags [P10]; Android's phone-to-phone NFC transfer (Android Beam) was deprecated in API level 29 with the note "this feature is removed" [P11]. There is no phone-to-phone NFC data path that covers both *(inferred)*.
- *Google's Nearby Connections* is documented for Android devices [P8]; iOS support was not verified.

**A shipping example.** Vaava pairs two phones with "a single QR scan" and then keeps them in step "while they can see each other on the network". It works on "iPhone and Android", "both phones need to be on the same Wi-Fi network", the pairing gives the devices "a shared secret, and everything they exchange after that is encrypted with it and signed", and "none of it goes through a Vaava server". The pairing window is about a minute and a half, and the guide warns that a VPN can hide the phones from each other [T5][T7].

**What each caregiver does.** Scan once. After that, sync happens when both phones are on the home Wi-Fi with the app open; iOS will not keep an app listening in the background *(inferred from [F3])*.

**Lag.** Zero to seconds when both are home and in the app; otherwise until the next time they are. A parent at work sees nothing new until they are back.

**Both logging at once.** Same merge as everywhere else; live sync just makes clashes rarer.

**What we hold.** Nothing. Google's form exempts on-device processing [G3] and Apple's label covers only data we or partners can access [G2].

**Build** *(inferred)*: 3 to 6 weeks. The protocol must be written twice (Swift and Kotlin) and tested against each other: discovery, the QR pairing and key exchange, an encrypted session, the state exchange, and the permission-refused paths.

## 5. A relay that passes end-to-end encrypted messages along

Each phone encrypts its changes with a key the two phones agreed by QR code, and posts them to a relay; the other phone collects them when it next connects. Whoever runs the relay sees ciphertext, sizes, times and network addresses.

### 5a. A relay we run

**This breaks "we run no storage".** Messages have to wait somewhere while the other phone is offline, so even a short-lived queue is storage that we operate. To wake an iPhone that is not in the app, a server must also send a push: ntfy's own documentation says iOS "heavily restricts background processing, which sadly makes it impossible to implement instant push notifications without a central server" [R4]. Apple's push service takes requests from a provider holding a certificate or token, and "stores only one notification per bundle ID" for an offline device [R7]; Firebase stores a message for up to 28 days [R8]. Push is a nudge to fetch, not a place to keep a log *(inferred)*.

**UK GDPR.** We would hold ciphertext for a time, IP addresses, a topic or device identifier per household, and push tokens. The ICO says of encryption that "you should not automatically view your use of encryption as an anonymisation technique or assume the encrypted data is not subject to the requirements of data protection law", and frames the test around who can reach both the data and the key [I2]. We would not have the key, but the identifiers and addresses are personal data regardless, and we would be deciding why and how they are processed, which is the definition of a controller [I1]. So: most likely a controller for the relay, with the fee and duties set out in the earlier notes [N1][N3] *(inferred)*.

**Store rules.** Google: data "unreadable by you or anyone other than the sender and recipient as a result of end-to-end encryption does not need to be disclosed", provided no intermediary including the developer can read it; pseudonymous identifiers still must be [G3]. Apple: "collect" means storing data "in a readable form" for longer than the request takes [G2], so the ciphertext is arguably outside the label and the identifiers inside it *(inferred)*.

**A shipping example.** Vaava's paid sharing "uploads syncable Vaava family data from your device to Vaava servers after the app encrypts it". Its policy lists what the server still sees: record and device identifiers, key versions, deletion state, edit timestamps and ciphertext sizes. It issues a recovery key and says it "cannot read your family data or recover a lost key" [T6][T7]. On Google Play it declares user IDs, device IDs and purchase history as collected, and no health data [T8].

### 5b. A third party's relay

**ntfy.sh.** Messages can be up to 4,096 bytes; larger ones become attachments of up to 15 MB that "expire after 3 hours"; the free daily limit is 250 messages per visitor [R1]. Messages are "temporarily cached on our servers (default: 12 hours)", and a client can fetch what it missed with `since=` [R2][R3]. The service logs each request "including your IP address" and the topic name, though "not the message text" [R3]. Without access control "the topic name is your password" [R5]. ntfy LLC "is the data controller for the personal information described in this policy" [R3], and the service is provided "on a 'best effort' basis" with no promise of "uptime, availability, delivery time" [R6].

**What that means here** *(inferred)*:
- We would run nothing and hold nothing.
- A caregiver who does not open the app for more than 12 hours misses messages, so the design also needs a full catch-up exchange, which itself has to pass through the relay as an attachment (gone after 3 hours) or wait until both are online together.
- The 250-a-day limit is per network address, so it is shared with anything else in the household that uses ntfy.sh, including the PWA's existing reminders.
- We would be building a free third-party service into a paid product with no agreement behind it. Whether choosing the relay for our users makes us a controller for the traffic, alone or jointly with the relay's operator, is not answered by anything I read. The ICO's definition turns on who "determines the purposes and means" [I1].

**Other third-party relays.** Iroh's relays "temporarily route encrypted traffic until a direct, P2P connection is feasible" and "do not have access to the data being transmitted" [R11]. Syncthing "can bounce traffic via a relay" from a public pool [R9]. Both carry live connections and keep nothing, so both phones must be online at the same moment, which on phones means both in the app together *(inferred)*.

### 5c. A relay or storage the person supplies

A self-hosted ntfy server lets the owner set how long messages are kept (`cache-duration`) [R4]. A WebDAV folder (Nextcloud and many hosts) can hold the same per-device files as option 2 *(inferred)*. Joplin is a long-running example of an app that leaves storage to the user: "synchronisation is possible with Joplin Cloud, Nextcloud, S3, WebDAV, Dropbox, OneDrive or the local filesystem" [R10]. LunaTracker, an open-source Android baby tracker, syncs "using your WebDAV server for the best privacy" [T15]. We hold nothing and run nothing. The cost is that the caregiver has to have a server and type its address and password into two phones, which rules out most parents *(inferred)*.

**Build** *(inferred)*: the app side is 2 to 4 weeks whichever relay is used (pairing, key agreement, encrypting, posting, catching up). Our own relay adds 1 to 2 weeks plus the running and compliance work. A WebDAV client alone is 2 to 3 weeks.

## 6. Other approaches in real use

**A self-hosted tracker server.** Baby Buddy is a web app a family runs for itself, with third-party phone clients [T16][N2]. This is option 5c with a different shape.

**Sync carried by a chat app or email.** Webxdc mini-apps run inside chat clients such as Delta Chat and are "shared peer-to-peer through your chat" with "no servers needed" beyond the chat itself [R12]. It shows that app state can ride on messaging, but only inside those clients; a store app cannot read the person's WhatsApp, iMessage or mailbox *(inferred)*. The practical form of "sync over a messaging app" is option 1.

**A shared calendar as the carrier.** Both platforms let an app write events to the person's calendars: iOS through EventKit, where reading needs "full access" [C1], and Android through the Calendar Provider with calendar permissions [C2]. If both caregivers subscribe to one shared calendar, each app could write log entries as events and read the other's *(inferred)*. I found no baby tracker doing this. It asks for a broad permission, depends on the calendar service's own sync timing, and puts feeds and nappies into the family calendar. Apple Notes and similar shared notes have no public API for this *(not verified)*.

## The merge model

Every option above ends with two copies of the log that have to become one. The log is well suited to this: entries already have UUIDs and timestamps, and most activity is adding entries.

**The rules.**
1. *Union by UUID.* The merged log holds every entry that either side has. An entry present on one side only is simply added.
2. *Newest edit wins.* When both sides have the same UUID with different contents, keep the version with the later edit stamp. Doing this per field (note, amount, end time) instead of per entry stops one parent's note edit from undoing the other's time correction *(inferred)*.
3. *Deletions are markers, not removals.* A deleted entry stays as a "tombstone" (UUID, deleted flag, stamp). Without it, the other phone's copy would bring the entry back at the next merge. Tombstones for a log this size cost almost nothing, so they can be kept for good; purging them is only safe once every paired phone is known to have seen them *(inferred)*.
4. *The merge must give the same answer in any order and when repeated.* That property is what lets one merge routine serve file exchange, a cloud file, a relay and live Wi-Fi alike. It is the defining feature of conflict-free replicated data types, which "can always be merged into a consistent state... without requiring any special conflict resolution code or user intervention" [M1].

**Clocks that disagree.** Two different times are involved and should be stored separately *(inferred)*: when the feed happened (what the parent sees, and may type in by hand) and when the record was last edited (used only to pick a winner). Phone clocks cannot be trusted for the second: "Clocks drift, sometimes they go backward", and a person can set one wrong [M3]. A hybrid logical clock fixes the common cases: stamps from one phone always increase even if its clock jumps back, and once a phone has seen the other's stamps, its later edits sort after them [M3]. Add the device's ID as a tie-breaker so both phones pick the same winner. A truly simultaneous edit of the same field still has one arbitrary winner; for a baby log that is acceptable *(inferred)*.

**Both logging the same thing.** If each parent separately logs the same 3 am feed, the merge keeps both, because they have different UUIDs. No merge rule can know they are the same event. The remedy is in the interface: flag entries of the same type within a few minutes of each other as possible duplicates *(inferred)*.

**Running timers.** Store a timer as an ordinary entry with a start time and no end time, not as a ticking counter, so it merges like anything else *(inferred)*. Stopping it is an edit that sets the end time, so one parent can start and the other can stop. Pause and resume are safest as a list of segments, each with its own ID. If both phones start a feed timer while out of touch, the merge yields two running timers; the app needs a rule (keep the earlier, or show both and ask). Two trackers advertise timers shared between phones [T1][T10].

**The baby profile.** Treat each field (name, date of birth, sex, photo) as "newest edit wins". The baby's own ID must be created once and adopted by the joining phone at pairing; if each phone made its own baby record, the logs would never line up *(inferred)*. Settings such as units, theme and reminder choices are better left per phone.

**Versions.** The JSON needs a schema version, and an older app must either carry fields it does not understand through a merge untouched or refuse to merge with a newer file, otherwise it silently strips the other phone's data *(inferred)*.

**Size.** At about 30 entries a day and 200 bytes each, a year is roughly 2 MB of JSON before compression *(my estimate, not measured)*. Sending the whole state each time is workable at that size; sending only changes since the last exchange is an optimisation, and is needed for small-message relays such as ntfy (4,096 bytes a message) [R1].

**Library or hand-written?**
- *Automerge* merges concurrent changes "automatically without requiring any central server" and lets an app "inspect the change history" of its data [M4]. Its Swift bindings are maintained (release 0.7.2, December 2025; repository active in October 2026) [M5]. Its Java bindings are at v0.0.9 (April 2026) and mention Gradle "including android" [M6].
- *Yjs.* The Rust port is active, but its Swift bindings last had a release in April 2024 [M7] and the Kotlin bindings were last pushed in January 2023 with no release [M8].
- *Loro* has current Swift bindings (1.19.1, November 2026) [M9]; Kotlin support was not checked.
- These libraries exist to solve concurrent editing of text, lists and nested documents. The log needs a set of records with last-edit-wins fields and tombstones, the simplest structures in that family *(inferred)*. A library would add a native binary to both apps, replace the existing JSON as the stored format, and tie the Android app to pre-1.0 bindings. A hand-written merge is a few hundred lines per platform plus a shared set of test cases that both must pass *(inferred)*. The approach of per-field last-write-wins with hybrid logical clocks in a small hand-written implementation has a public precedent in the "CRDTs for Mortals" work that [M3] walks through.

## How other trackers do it

From each app's own pages and store listings. None was installed or tested.

| App | Platforms | How caregivers connect | What runs on the server side |
|---|---|---|---|
| Pebbi [T1][T2][T3] | iPhone and Android | "Scan a QR code to sync"; no email-and-password account; free for two devices | A central service of its own: "Household sharing uses a central sync service", hosted on Google Cloud Platform with data at rest "in the UK or EU". The policy says records are "kept to provide your ongoing record and sharing until deleted". The App Store label lists data linked to the user. "No account" here does not mean "no server" |
| Vaava, free tier [T4][T5][T7][T9] | iPhone and Android | One QR scan, then sync over the same Wi-Fi | Nothing: "none of it goes through a Vaava server" |
| Vaava Plus (one-off purchase) [T6][T7][T8] | iPhone and Android | Invite by QR or link; recovery key | Vaava's servers store "encrypted content and limited routing information"; the policy lists identifiers, timestamps and ciphertext sizes. Play data safety: user IDs, device IDs, purchase history |
| Private Baby Tracker [T10][T11] | iPhone only | iCloud invitation; "Both parents need their own iPhone and their own Apple Account" | The owner's private CloudKit database and an iCloud share. "No server"; label "No Data Collected" |
| Milksy [T12] | Apple devices | "Private iCloud invitation"; "Everyone needs to be signed in to iCloud" | Apple CloudKit only. It tells users "updates may take time to arrive; Milksy does not promise instant delivery" |
| Baby Tracker (Nighp) [T13][T14] | iPhone, iPad, Android | "Sync group" on the "Baby Tracker Server", joined with an email address and password | Nighp's own server for sync between devices, which receives "all records that you input". Its FAQ lists iCloud and Dropbox under backup; its policy also speaks of a "sync feature with iCloud or Dropbox". Its FAQ has an entry for sync stopping "with a merge error message" |
| LunaTracker [T15] | Android (F-Droid, GPL-3.0) | Both phones point at the same WebDAV address | Whatever WebDAV server the family supplies |
| Baby Buddy [T16][N2] | Web app, third-party phone clients | Family members log in to the family's own server | Self-hosted by the family |
| Huckleberry, Baby Connect, Nara and other large apps [N1][N2] | Both | Account and invitation | The vendor's servers |

What stands out: the two apps that share with no server at all are either Apple-only (CloudKit) or same-Wi-Fi-only (Vaava's free tier). The one tracker found that covers iPhone and Android, works when the phones are apart and claims the server cannot read the data (Vaava Plus) runs its own encrypted store and charges once for it. The one that offers "no account" across both platforms for free (Pebbi) keeps the records on its own service.

## What this means for the decision

Facts that constrain the choice, without recommending one.

1. With one caregiver on iPhone and one on Android, CloudKit sharing stops being a clean answer. Android can reach it only through a web sign-in to an Apple Account, repeated at least every two weeks on the documented token lifetime, under licence wording about web versions of the app [K2][K6]. Between two iPhones it remains the only zero-effort route that leaves us holding nothing [N1].
2. Anything that syncs while the phones are apart, with no cloud account from the caregivers, has a relay in the middle. Our own relay is storage we run, and most likely makes us a controller *(inferred)* [I1][I2]. A third party's free relay has a 12-hour memory, a daily cap and no service promise [R1][R3][R6].
3. "A folder both can reach" is weaker than it sounds. iCloud Drive has no Android client [K7]; Google Drive and OneDrive are reported missing from Android's folder picker [F7]; Dropbox app folders cannot be shared [D9]; Google's app-private folder cannot be shared [D2]. A single shared file per household, reached through the provider's API with a sign-in in our app, is the form that fits the providers' rules *(inferred)*, and each provider is its own integration and approval process [D4][D7].
4. Same-Wi-Fi sync after a QR pairing is proven across iPhone and Android by a shipping tracker with no server [T5]. It needs both phones at home with the app open, and both platforms now put a permission prompt in front of local network use [P1][P3].
5. Sending a file works for every pair of phones and costs the least to build. Quick Share now reaching AirDrop on many Android phones makes the in-person case easier than it was [P12][P13]. It still depends on a person remembering to do it.
6. The owner has said a lag is fine. That removes the need for push, and with it the only hard technical reason to run a server (waking an iPhone in the background) [R4]. Every no-server option syncs at "next time the app is open" or slower.
7. The merge code is common to every option and is the part that protects against data loss. It can be built and tested once, behind file import, before any transport is chosen *(inferred)*. Reviews of competitors show that lost or missing entries are what cost trust fastest [N2].
8. Options can be stacked: the same merge can sit behind file exchange, local Wi-Fi and an optional cloud file, so a household uses whichever its phones allow *(inferred)*.
9. Apple's rule against health information in iCloud touches only the iCloud routes (CloudKit and iCloud Drive) [G1][K6]. Google Play's forms exempt on-device and end-to-end encrypted data from the "collected" list, but every app still files a health apps declaration and a privacy policy [G3][G4][G5].
10. "No account" in a competitor's listing does not mean "no server": Pebbi's records sit on its own sync service [T2]. A product that truly runs nothing can say something the best-known no-account tracker cannot.

## Not verified

- Nothing was built or tested on a device. Every statement about what works between an iPhone and an Android phone comes from documentation, vendors' pages or forum reports.
- The ICO website refused direct requests on 2026-12-18. The two ICO pages quoted were read through Internet Archive copies dated 9 and 13 December 2026. No ICO page was found on a developer whose app sends end-to-end encrypted data through a relay run by someone else, or on a relay operator who never holds the key; the UK GDPR positions in this note are inferences from the general definitions.
- Whether a web-only Apple Account can accept a CloudKit share, the current lifetime of CloudKit web sign-in tokens (the reference is from 2016), and whether Apple would treat an Android app as permitted "Web Software".
- How App Review applies 5.1.3(ii) and the licence clause on health information to a baby log. Two CloudKit-based trackers are on the store; no statement from Apple was found.
- Whether Google Drive, Dropbox and OneDrive appear in Android's folder picker today. The reports are from Stack Overflow (2015 and 2020) and the page could only be read through the site's public API.
- Whether files or folders shared by another person appear, writable, in each provider's iOS File Provider and Android documents provider.
- Whether an iOS background task can reliably read a bookmarked third-party folder.
- How a `drive.file` app is granted access to a file that a second user's copy of the same app created, beyond the one-line scope description; whether picking a folder grants access to its contents.
- How a personal-account OneDrive app should reach shared items now that `sharedWithMe` is deprecated.
- Wi-Fi Aware between an iPhone app and an Android app. Apple's documentation describes app-to-app pairing; press reports say it reaches Android, but only search-result summaries of those were seen.
- Nearby Connections on iOS. Google's overview describes Android; an iOS library may exist and was not checked.
- Bluetooth LE throughput and reliability for this use were not measured or sourced.
- Whether using ntfy.sh as the built-in transport of a paid app is acceptable to its operator. The terms were searched for restrictions on such use and none was found, but the operator was not asked.
- Vaava's and Pebbi's mechanisms are taken from their own descriptions. Vaava's local protocol (discovery method, cipher) is not published on the pages read. Whether Vaava's source is open was not checked.
- Nighp's use of iCloud and Dropbox: the FAQ lists them under backup and the privacy policy mentions syncing with them; which is current was not resolved.
- The classic CRDT paper (Shapiro and others, 2011) and the hybrid logical clocks paper (Kulkarni and others, 2014) could not be fetched; the merge section relies on crdt.tech, the Ink & Switch essay and a developer's write-up instead.
- Loro's Kotlin support, the binary size any CRDT library would add, and Automerge's behaviour on Android were not checked.
- The log size estimate (about 2 MB a year) is arithmetic on assumed numbers, not a measurement of the PWA's data.
- No search for baby trackers that sync through a shared calendar or a chat app found one; the search was a handful of queries, so absence is weak evidence.
- All build-size figures are my own estimates.

## Sources

All read 2026-12-18 unless noted. Apple developer documentation pages were read through the documentation site's own data feed for the same page.

Earlier notes in this folder
- [N1] `backup-options.md`, "What backup can be when we hold nobody's data" (sources read 2026-12-17).
- [N2] `competitor-pricing.md`, "What competing baby trackers charge, and for what" (sources read 2026-12-17).
- [N3] `uk-law-and-app-review.md` (UK law and app review note).

Apple: CloudKit from other platforms, accounts, licence
- [K1] Obtaining an API Token for an iCloud Container. https://developer.apple.com/documentation/cloudkit/obtaining-an-api-token-for-an-icloud-container
- [K2] CloudKit Web Services Reference: Composing Web Service Requests (archived, updated 2016-06-13). https://developer.apple.com/library/archive/documentation/DataManagement/Conceptual/CloudKitWebServicesReference/SettingUpWebServices.html
- [K3] CloudKit Web Services Reference: Accepting Share Records (archived). https://developer.apple.com/library/archive/documentation/DataManagement/Conceptual/CloudKitWebServicesReference/AcceptingShareRecords.html
- [K4] CloudKit JS: CloudKit.Container. https://developer.apple.com/documentation/cloudkitjs/cloudkit.container
- [K5] CKShare. https://developer.apple.com/documentation/cloudkit/ckshare
- [K6] Apple Developer Program License Agreement. https://developer.apple.com/support/terms/apple-developer-program-license-agreement/
- [K7] iCloud User Guide: Apps and features available for web-only accounts. https://support.apple.com/en-gb/guide/icloud/mm1d24b1063e/icloud
- [K8] How to create a new Apple Account. https://support.apple.com/en-gb/108647

Files, pickers and background work
- [F1] Providing access to directories. https://developer.apple.com/documentation/uikit/providing-access-to-directories
- [F2] NSFileCoordinator. https://developer.apple.com/documentation/foundation/nsfilecoordinator
- [F3] Choosing Background Strategies for Your App. https://developer.apple.com/documentation/backgroundtasks/choosing-background-strategies-for-your-app
- [F4] Android: Access documents and other files from shared storage. https://developer.android.com/training/data-storage/shared/documents-files
- [F5] Android: Open files using the Storage Access Framework. https://developer.android.com/guide/topics/providers/document-provider
- [F6] Android: DocumentsContract.Root (FLAG_SUPPORTS_IS_CHILD). https://developer.android.com/reference/android/provider/DocumentsContract.Root
- [F7] Stack Overflow, "Android OPEN_DOCUMENT_TREE intent root locations" (answers dated 2015 and 2020; forum). https://stackoverflow.com/questions/28663778/android-open-document-tree-intent-root-locations
- [F8] Nextcloud Android issue 303, "Support Intent.ACTION_OPEN_DOCUMENT_TREE" (2016; issue tracker). https://github.com/nextcloud/android/issues/303
- [F9] Android: Define work requests (WorkManager). https://developer.android.com/develop/background-work/background-tasks/persistent/getting-started/define-work
- [F10] KeePassium knowledge base, storage provider compatibility (vendor's own test notes, 2021 to 2025). https://support.keepassium.com/kb/sync/
- [F11] Obsidian Help, "Sync your notes across devices" (vendor guidance; read from the help site's public source file). https://help.obsidian.md/sync-notes

Cloud providers' APIs
- [D1] Google Drive API: Choose Google Drive API scopes. https://developers.google.com/workspace/drive/api/guides/api-specific-auth
- [D2] Google Drive API: Store application-specific data. https://developers.google.com/workspace/drive/api/guides/appdata
- [D3] Google Picker: Integrate the Google Picker into desktop and mobile apps. https://developers.google.com/workspace/drive/picker/guides/overview-desktop
- [D4] Google Cloud help: OAuth app verification requirements. https://support.google.com/cloud/answer/13464321
- [D5] Google API Services User Data Policy. https://developers.google.com/terms/api-services-user-data-policy
- [D6] Google: OAuth 2.0 for installed applications. https://developers.google.com/identity/protocols/oauth2/native-app
- [D7] Dropbox Developer Guide. https://www.dropbox.com/developers/reference/developer-guide
- [D8] Dropbox OAuth Guide. https://www.dropbox.com/developers/reference/oauth-guide
- [D9] Dropbox Community, "Unable to share app folder" (staff answer; forum). https://community.dropbox.com/en/discussion/221542/unable-to-share-app-folder
- [D10] Microsoft Graph: Get a special folder by name. https://learn.microsoft.com/en-us/graph/api/drive-get-specialfolder
- [D11] Microsoft Graph permissions reference. https://learn.microsoft.com/en-us/graph/permissions-reference
- [D12] Microsoft Graph: drive: sharedWithMe (deprecated). https://learn.microsoft.com/en-us/graph/api/drive-sharedwithme

Nearby and system sharing
- [P1] TN3179: Understanding local network privacy. https://developer.apple.com/documentation/technotes/tn3179-understanding-local-network-privacy
- [P2] Android: Use network service discovery. https://developer.android.com/develop/connectivity/wifi/use-nsd
- [P3] Android: Local network permission. https://developer.android.com/privacy-and-security/local-network-permission
- [P4] Multipeer Connectivity. https://developer.apple.com/documentation/multipeerconnectivity
- [P5] Wi-Fi Aware (Apple). https://developer.apple.com/documentation/wifiaware
- [P6] Connecting devices for peer-to-peer Wi-Fi. https://developer.apple.com/documentation/wifiaware/connecting-paired-devices
- [P7] Android: Wi-Fi Aware overview. https://developer.android.com/develop/connectivity/wifi/wifi-aware
- [P8] Google: Nearby Connections overview. https://developers.google.com/nearby/connections/overview
- [P9] Core Bluetooth. https://developer.apple.com/documentation/corebluetooth
- [P10] Core NFC. https://developer.apple.com/documentation/corenfc
- [P11] Android: NfcAdapter. https://developer.android.com/reference/android/nfc/NfcAdapter
- [P12] Google blog, "Android Quick Share can now work with iOS's AirDrop" (20 November 2025). https://blog.google/products-and-platforms/platforms/android/quick-share-airdrop/
- [P13] Pixel Phone Help: Use Quick Share on your Android device. https://support.google.com/pixelphone/answer/9286773?hl=en
- [P14] Wikipedia, "QR code", storage table (secondary). https://en.wikipedia.org/wiki/QR_code
- [P15] Android: Send simple data to other apps. https://developer.android.com/training/sharing/send
- [P16] Android: Receive simple data from other apps. https://developer.android.com/training/sharing/receive
- [P17] Defining file and data types for your app. https://developer.apple.com/documentation/uniformtypeidentifiers/defining-file-and-data-types-for-your-app
- [P18] UIActivityViewController. https://developer.apple.com/documentation/uikit/uiactivityviewcontroller

Relays and push
- [R1] ntfy docs: Publishing (limits). https://docs.ntfy.sh/publish/
- [R2] ntfy docs: Subscribe via API. https://docs.ntfy.sh/subscribe/api/
- [R3] ntfy privacy policy (last updated 15 December 2026). https://docs.ntfy.sh/privacy/
- [R4] ntfy docs: Configuration. https://docs.ntfy.sh/config/
- [R5] ntfy docs: FAQ. https://docs.ntfy.sh/faq/
- [R6] ntfy.sh terms of service. https://ntfy.sh/docs/terms/
- [R7] Sending notification requests to APNs. https://developer.apple.com/documentation/usernotifications/sending-notification-requests-to-apns
- [R8] Firebase Cloud Messaging: Set the lifespan of a message. https://firebase.google.com/docs/cloud-messaging/customize-messages/setting-message-lifespan
- [R9] Syncthing docs: Relaying. https://docs.syncthing.net/users/relaying.html
- [R10] Joplin: Synchronisation. https://joplinapp.org/help/apps/sync/
- [R11] Iroh docs: Relays. https://www.iroh.computer/docs/concepts/relay
- [R12] Webxdc. https://webxdc.org/

Store rules
- [G1] App Review Guidelines (page states "Last Updated: October 16, 2026"). https://developer.apple.com/app-store/review/guidelines/
- [G2] App privacy details on the App Store. https://developer.apple.com/app-store/app-privacy-details/
- [G3] Google Play: Provide information for Google Play's Data safety section. https://support.google.com/googleplay/android-developer/answer/10787469?hl=en-GB
- [G4] Google Play: Health content and services. https://support.google.com/googleplay/android-developer/answer/16679511?hl=en-GB
- [G5] Google Play: Health apps declaration. https://support.google.com/googleplay/android-developer/answer/14738291?hl=en-GB
- [G6] Google Play: User Data policy. https://support.google.com/googleplay/android-developer/answer/10144311?hl=en-GB

ICO (read through Internet Archive copies; see "Not verified")
- [I1] What are 'controllers' and 'processors'? (archive copy of 13 December 2026). https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/controllers-and-processors/controllers-and-processors/what-are-controllers-and-processors/
- [I2] Encryption and data protection (archive copy of 9 December 2026). https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/security/encryption/encryption-and-data-protection/

Calendars
- [C1] Accessing the event store (EventKit). https://developer.apple.com/documentation/eventkit/accessing-the-event-store
- [C2] Android: Calendar provider overview. https://developer.android.com/identity/providers/calendar-provider

Merging
- [M1] crdt.tech, "About CRDTs". https://crdt.tech/
- [M2] Ink & Switch, "Local-first software". https://www.inkandswitch.com/essay/local-first/
- [M3] Jared Forsyth, "Hybrid Logical Clocks" (2020; developer blog). https://jaredforsyth.com/posts/hybrid-logical-clocks/
- [M4] Automerge documentation: Welcome. https://automerge.org/docs/hello/
- [M5] automerge-swift (repository and release data from GitHub). https://github.com/automerge/automerge-swift
- [M6] automerge-java. https://github.com/automerge/automerge-java
- [M7] yswift. https://github.com/y-crdt/yswift
- [M8] ykt. https://github.com/y-crdt/ykt
- [M9] loro-swift. https://github.com/loro-dev/loro-swift

Trackers (their own pages and store listings)
- [T1] Pebbi, App Store listing (UK). https://apps.apple.com/gb/app/pebbi-newborn-baby-tracker/id6756668942
- [T2] Pebbi privacy policy. https://pebbi.co/privacy
- [T3] Pebbi FAQ. https://pebbi.co/faq
- [T4] Vaava, App Store listing (UK). https://apps.apple.com/gb/app/baby-tracker-vaava/id6759612808
- [T5] Vaava guide: share baby data over local Wi-Fi (updated 19 November 2026). https://vaava.app/guides/share-baby-data-over-local-wifi/
- [T6] Vaava guide: Plus Family Data Sharing. https://vaava.app/guides/plus-family-data-sharing/
- [T7] Vaava privacy policy. https://vaava.app/privacy/
- [T8] Vaava, Google Play data safety. https://play.google.com/store/apps/datasafety?id=app.vaava&hl=en_GB
- [T9] Vaava, "Why" page (developer's own account of the design; background only). https://vaava.app/why/
- [T10] Private Baby Tracker, App Store listing (UK). https://apps.apple.com/gb/app/private-baby-tracker/id6818406094
- [T11] Private Baby Tracker privacy policy (effective 9 October 2026). https://privatebabytrack.com/privacy
- [T12] Milksy, shared baby tracker page. https://milksy.app/baby-tracker-for-couples/
- [T13] Nighp Baby Tracker privacy policy. https://www.nighp.com/babytracker/babytracker_pp.html
- [T14] Nighp Baby Tracker FAQ. https://nighp.com/babytracker/babytracker_faq.html
- [T15] LunaTracker on F-Droid (version 0.9 added 15 October 2026). https://f-droid.org/en/packages/it.danieleverducci.lunatracker/
- [T16] Baby Buddy. https://github.com/babybuddy/babybuddy
