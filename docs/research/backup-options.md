# What backup can be when we hold nobody's data

Research note for Feeding Time. Sources were read on 2026-12-17 (the reading session ran a little past midnight into 2026-12-18). Every claim carries a source tag such as [A1]; the tags are listed under "Sources". Anything marked *(inferred)* is my reasoning from the sources, not something a source says outright. This is not legal advice.

## Answer in one paragraph

Once Feeding Time is a native iOS app, its data is already saved for free by iCloud Backup, by a computer backup and by device-to-device transfer, as long as the data sits in the normal folders and the person has backup switched on with room left in the 5 GB free tier that backup shares with photos and files [A1][A3][A4][A8]. We cannot sell that, and App Review says an app may not monetise "iCloud storage" [G1]. Two options keep to "we hold nobody's data": syncing through the person's own iCloud with CloudKit (we cannot read their private database, it costs us nothing beyond the developer programme, and CloudKit sharing is the only no-server way to connect two caregivers who are not in the same Family Sharing group) [C1][C2][C9][C10], and exporting files to a folder the person chooses [F1]. A store that we run, even an end-to-end encrypted one, is cheap to run (roughly nothing to a few pounds a month) [R1][R2] but means we hold ciphertext plus an identifier and purchase records for each person, and the ICO does not treat encrypted data as automatically outside data protection law [I5], so it most likely makes us a controller with a registration fee to consider *(inferred)*. Two App Review clauses sit over the iCloud route and I could not find out how reviewers apply them to a baby log: the ban on monetising iCloud storage [G1] and "may not store personal health information in iCloud" [G1].

## Options compared

"UK GDPR position" is inferred from ICO guidance in every row; see heading 6.

| Option | What the person gets | What they need | What it costs us | What we hold | Our UK GDPR position (inferred) | Caregiver sharing |
|---|---|---|---|---|---|---|
| 1. System backup (iCloud Backup, computer backup, device transfer). The free baseline. | Whole-phone restore that includes the app's data [A1][A2] | iCloud Backup on and enough iCloud storage, or a Mac/PC, or the old phone still working [A6][A7][A8] | Nothing | Nothing | Nothing to register for this | No |
| 2. CloudKit private database (the person's own iCloud) | Their log on all their own devices, restored on a new phone after sign-in [C1][C5] | Signed in to iCloud, iCloud allowed for the app, some iCloud storage left [C1][C4][C7] | Included in the Apple Developer Program, 99 USD a year [C3][P1] | Nothing. Private data "isn't visible in the developer portal" [C1] | Neither controller nor processor for the log, because we never process it | Not by itself |
| 3. CloudKit sharing (CKShare) | One shared log for two or more caregivers [C9] | Every caregiver: Apple device, own iCloud account, the app [C9][C10][C11]. No Family Sharing needed *(inferred)* | Same as option 2 | Nothing | Same as option 2 | Yes, Apple devices only |
| 4. End-to-end encrypted store that we run | Backup that works without iCloud; could also carry sharing if we build it | A key that survives losing the phone (password, recovery key, or iCloud Keychain) [E1][E2][K2] | About 0 to 6 USD a month at 10,000 subscribers *(inferred from price lists)* [R1][R2], plus build and compliance time | Ciphertext, an identifier per person, purchase records, server logs | Most likely a controller; fee tier 1 is £52 a year unless an exemption applies [I1][I3][I5] | Only if we build it |
| 5. Export to the person's own storage (Files, chosen folder, iCloud Drive) | A file they own and can open elsewhere [F1] | To pick a folder once; iCloud for iCloud Drive [F1][F7] | Nothing | Nothing | Same as option 2 | No live sharing |

## 1. What ordinary device backup already saves

**What is included.** iCloud Backup "includes app data for the apps you've downloaded on your device" [A1]. Apple's security guide lists "App data" among the backed-up content and says the backup runs daily and "only when the device is locked, connected to a power source and has Wi-Fi access to the internet" [A2]. If an app stores data in iCloud Drive, that data lives in iCloud and is left out of the backup [A1].

**Which folders.** In an iOS app's container, `Documents/` and `Library/` are backed up, with the exception of `Library/Caches`; `tmp/` and the app bundle are not [A3]. Apple's current guidance repeats that `tmp` and `Library/Caches` are excluded by default [A4]. A database or JSON file in `Documents` or `Library/Application Support` is therefore in the backup with no code from us *(inferred from [A3][A4])*.

**Opting out and in.** There is nothing to opt in to; the default is "included". To leave a file out, set its `isExcludedFromBackup` resource value. Apple says to set it again each time the file is saved, and that it is guidance to the system, not a guarantee [A4][A5]. The person can also switch off backup for a single app in Settings, which "removes all of its information from iCloud" [A8].

**Computer backup (Finder, Apple Devices app, iTunes).** It "includes almost all of your device's data and settings". It is not encrypted by default, and Health and Keychain data are only included when "Encrypt local backup" is on [A6][A7]. App data is not in the list of exclusions [A6], so the app's files are saved either way *(inferred)*.

**Device-to-device transfer.** Quick Start offers to "transfer directly from your previous device" or to download from iCloud [A9]. Apple's page does not list what app data moves; I assume it matches a backup *(inferred, see "Not verified")*. It needs the old phone to be working, so it does not help when a phone dies.

**Keychain caveat.** iCloud Backup stores the local keychain encrypted with a key tied to the device, so it restores only to the same device [A2]. Keychain items marked "this device only" do not migrate to a new device [K1]. Any encryption key kept only in the local keychain would not arrive on a replacement phone *(inferred)*.

**What the free 5 GB means.** Everyone gets 5 GB free, shared between backups, iCloud Photos, iCloud Drive and more [A8]. When it runs out, "your device won't be backed up to iCloud" [A8]. UK prices for more: 50 GB £0.99, 200 GB £2.99, 2 TB £8.99 a month [A10]. Backups are kept for 180 days after backup is turned off [A1].

**How common is "off or full".** I found no figure from Apple. Two secondary sources, both weak:
- A 2024 CIRP survey, as reported by iDownloadBlog, says about two-thirds of US iPhone owners pay for iCloud storage (the headline says three in four) [S1]. That leaves roughly a quarter to a third on the free 5 GB. US only.
- A data-recovery vendor's 2026 report says 18.07% of 66,592 of its users had no iCloud backup, and in a separate sample of 4,184 users 48.49% were on the free 5 GB plan [S2]. These are people who came looking for lost data, so the sample is skewed.

**What a parent loses if the phone dies without a backup.** Everything logged since the last successful backup, and the whole history if there never was one and they never exported *(inferred from the above)*. For today's web app the position is worse: WebKit treats website storage as "best-effort" by default, can evict it, and grants persistence on heuristics such as being a Home Screen web app [W1]. I could not confirm whether a Home Screen web app's storage is in an iCloud Backup.

## 2. The person's own iCloud through CloudKit

**Who can read the private database.** "Only the user can access their private database, by default... Data in the private database isn't visible in the developer portal" [C1]. We would hold nothing.

**Can Apple read it.** Third-party app data in iCloud is "always encrypted in transit and on server". With Advanced Data Protection (ADP) on, "CloudKit encrypted fields and assets are end-to-end encrypted" [A11]. Under standard protection Apple keeps the keys so it can help with recovery [A11]. Apple stopped offering ADP to new users in the UK in February 2025 [A12]. So for most UK parents, data in their own iCloud is encrypted but not end-to-end *(inferred from [A11][A12]; see "Not verified" for a wrinkle about encrypted fields)*. Fields are only treated as "encrypted fields" if the developer marks them (`encryptedValues`, or `allowsCloudEncryption` in Core Data), and that choice cannot be changed after the schema goes to production [C6][C8].

**Cost to us.** CloudKit is included in the Apple Developer Program, 99 USD a year [P1]. Private data is stored in the user's account and "counts toward the user's iCloud storage quota" [C1][C3].

**Quotas and limits.** A record may hold at most 1 MB, not counting assets [C12]. A request is limited to about 400 items and 2 MB [C13]. CloudKit can rate-limit and tell the app how long to wait [C14]. If the person's iCloud is full, saves fail with a quota error and the app should send them to iCloud settings [C7]. This is the same 5 GB that iCloud Backup uses [A8], so the two can fail together, although a baby log is tiny next to a phone backup *(inferred)*.

**Needs iCloud sign-in.** "All access to the private and shared databases requires an iCloud account" [C2]. iCloud must also be switched on for the app on each device [C15]. The app should keep working locally without it [C4].

**How SwiftData and Core Data sync works.** SwiftData uses Core Data's `NSPersistentCloudKitContainer` underneath [C5]. Both keep a full local store and mirror it to the private database [C16]. Constraints from Apple's documentation:
- No unique constraints; every relationship must be optional and have an inverse; no "deny" delete rule [C5][C17].
- After the schema is promoted to production it is additive only: no deleting record types or changing existing fields [C5][C17][C18].
- The app needs the iCloud capability and the remote-notifications background mode [C5].
- "The system determines when to synchronize data... There is no API for apps to configure the timing" [C15]. Throttles can last from a second to hours, and Low Power Mode pauses sync [C19].
- SwiftData's CloudKit setting offers only `automatic`, `private` and `none` [C20]. Core Data's container supports public, private and shared databases [C21]. So SwiftData alone cannot do caregiver sharing *(inferred from the API surface)*.
- `CKSyncEngine` is a third route with more control; it works with private and shared databases and its schedule is also "indeterminate" [C21][C22].

**Known problems (secondary sources).** A developer blog series on Core Data with CloudKit reports that shared-database sync is slower than private sync and lists bugs in the system sharing screen at the time of writing, 2021 [S3]. A shipping CloudKit baby tracker tells its users that "updates may take time to arrive" and that it "does not promise instant delivery" [S4]. Apple's own developer forum threads could not be read (see "Not verified").

**May an app charge for it.** The relevant App Review text, last updated 16 October 2026 [G1]:
- 3.1.1: unlocking features must use in-app purchase.
- 3.1.2(a): a subscription "must provide ongoing value"; "cloud support" is listed as an appropriate use; it must work on all the person's devices.
- 4.10: "You may not monetize built-in capabilities provided by the hardware or operating system... or Apple services and technologies, such as Apple Music access, iCloud storage, or Screen Time APIs."
- 5.1.3(ii): apps "may not store personal health information in iCloud."
- 5.1.1(ix): apps "that require sensitive user information should be submitted by a legal entity... and not by an individual developer."

Precedent (secondary): Bear sells "iCloud sync" as part of its paid Bear Pro subscription [S5], so a paid feature delivered through the user's iCloud exists on the store. Whether a paid item described as "backup" would be read as selling iCloud storage is not verified. Whether a feeding and nappy log counts as "personal health information" is also not verified; two large competitors declare "Health" data on their App Store privacy labels [S6][S7], while one CloudKit-based baby tracker is on the store sharing medication records through iCloud [S4].

**App Store privacy label.** Apple defines "collect" as sending data off the device "in a way that allows you and/or your third-party partners to access it" [G2]. Data we cannot read in the person's private database would not be "collected" by us *(inferred)*.

## 3. Sharing between two caregivers outside Family Sharing

**How CloudKit sharing works.** An owner shares a record zone, or a hierarchy of records, from their private database. Each participant then sees those records in their own "shared database", which is "a view into the owner's private database" [C9]. Invitations go out as a share URL through the system sharing screen. A private share can only be joined by the invited iCloud accounts; a share can also be opened to anyone with the link [C9]. The app needs the `CKSharingSupported` key so the link opens it [C11].

**What each person needs.** "Each participant must have an active iCloud account"; up to 100 participants [C10]. Apple's documentation speaks only of "other iCloud users" and its samples are tested with two different Apple accounts [C9][C23]. Family Sharing is not mentioned as a requirement, so two unrelated caregivers can share *(inferred)*. Each needs an Apple device with the app installed *(inferred from [C11])*. An Android caregiver is left out.

**Pitfalls.**
- Shared records count against the owner's iCloud storage. If the owner's storage is full, participants cannot save and "can't do anything about this" [C7].
- A record can belong to only one share [C10].
- With Core Data, the app needs two stores (private and shared), relationships cannot cross shares, and sharing moves the whole object graph into the share's zone [C23].
- SwiftData has no shared-database option [C20].
- Under standard protection, shared iCloud content "is not end-to-end encrypted", and participants' names and Apple Accounts are sent to Apple to set up the share [A11].
- Paying: Apple's Family Sharing for in-app purchases covers "up to five family members" [P2]. A caregiver outside the family group would not inherit a subscription through Apple, so the app would have to decide whether the owner's purchase unlocks the share for everyone *(inferred)*.
- Sync timing is the system's choice, as in heading 2 [C15].

**How competitors do it.** From App Store listings and vendor pages:

| App | How caregivers connect | What the developer declares it collects |
|---|---|---|
| Huckleberry | Account; "Sync with multiple caregivers across devices" [S6] | Linked to you: Health, email, name, user ID, device ID [S6] |
| Baby Tracker (Nighp) | Vendor "sync group"; one subscription can cover the group [S7] | Linked to you: Health, email, name, user ID, content [S7] |
| Baby Connect | Account plus invite; subscription "valid across all devices and family members/caregivers" [S8] | Linked to you: email, user ID, device ID, content [S8] |
| Nara Baby | "Invite partners, grandparents, and caregivers to your Nara account" [S9] | Linked to you: email, name, user ID, content [S9] |
| Pebbi | QR code join, no account, per its own blog [S10] | Linked to you: user ID, device ID, content [S11] |
| Baby Track | Free local tracking; "cloud sync, backup and household sharing are optional Premium features" needing a cloud account [S12] | "Data Not Collected" [S13] |
| Milksy | CloudKit private invitation; "everyone needs to be signed in to iCloud"; sharing is free [S4] | Not linked to you: purchases, user ID [S14] |

The large trackers use an account and the vendor's own server. At least one small tracker uses CloudKit sharing and gives it away. One sells cloud sync, backup and sharing together as the paid tier.

## 4. An end-to-end encrypted store that we run but cannot read

**How apps do it.** One published design (Ente): the app creates a master key on the device; a key derived from the person's password encrypts the master key; only the encrypted master key is stored on the server; a recovery key is created at sign-up, and the recovery key and master key are stored encrypted with each other [E1].

**When the key is lost.** Bitwarden says it "has no way to access, retrieve, or reset your master password"; if recovery fails the account must be deleted and started again [E2]. Apple says that with a recovery key set and lost "you'll be locked out of your account permanently" [E3]. The ICO adds that losing a decryption key "may constitute a personal data breach due to a lack of availability" [I5].

**A way to avoid passwords on iOS.** A keychain item can be marked synchronisable so it follows the person through iCloud Keychain [K2], which Apple end-to-end encrypts by default, including in the UK [A11][A12]. The person would not need to manage a key, but recovery would again depend on their iCloud *(inferred)*.

**Running cost (Cloudflare list prices).**
- R2 storage: 0.015 USD per GB-month today; 0.0185 USD for subscriptions starting on or after 1 January 2027, and for existing ones from 15 March 2027. Writes 4.50 USD per million, reads 0.36 USD per million, no egress charge. Free each month: 10 GB, 1 million writes, 10 million reads [R1].
- Workers: free plan 100,000 requests a day with 10 ms CPU per request; paid plan 5 USD a month including 10 million requests [R2].
- Worked example *(inferred arithmetic; the blob size is an assumption)*: 10,000 subscribers, a 1 MB blob each, one upload a day. That is 10 GB stored, about 300,000 writes and 300,000 Worker requests a month, all inside the free tiers. Keeping seven daily versions makes 70 GB, of which 60 GB is billable: about 1.11 USD a month. On the paid Workers plan the total is about 6 USD a month.

**What it needs.**
- An identifier for the person. StoreKit lets the app attach a UUID (`appAccountToken`) to a purchase, and the same value comes back in the transaction [T1]. That avoids email addresses.
- Purchase checks on the server. The App Store Server API returns signed transaction and subscription status [T2]; App Store Server Notifications V2 push renewals, refunds and expiry to our server [T3]; the app can also send the signed transaction for the server to verify [T4].
- Abuse limits. App Attest lets a server check that requests come from a genuine copy of the app, though not every device supports it [T5]. Workers has a rate-limiting API (approximate, per location) and an account spending limit [R3][R2]. Request bodies are capped at 100 MB on the free plan [R4].
- Deletion. If the app "supports account creation, you must also offer account deletion within the app" [G1]. Even with an anonymous token, people would need a way to erase their stored blob *(inferred)*.
- Location. R2 "location hints" are best effort; "jurisdictional restrictions guarantee objects in a bucket are stored within a specific jurisdiction" [R5].

## 5. Export to the person's own storage, no service at all

**Picking a folder.** Since iOS 13 a person can choose a folder from "the system's local file provider, in iCloud, or in third-party services". The app receives a security-scoped URL, "can even save a bookmark for this URL, letting it access the directory the next time it launches", and must wrap access in start and stop calls and use a file coordinator [F1].

**Scheduling.** iOS does not offer a timer the app controls:
- App refresh tasks: "the system decides the best time to launch your background task" and gives up to 30 seconds [F2].
- Processing tasks "run only when the device is idle" and can be interrupted [F3].
- Background App Refresh can be turned off by the person and is turned off automatically in Low Power Mode [F4][F5].

A nightly export cannot be promised. Exporting when the app is opened or closed is the dependable form: an app gets "a limited amount of time" to finish work as it moves to the background [F2] *(the conclusion is inferred)*.

**The app's own Documents folder.** Setting `UIFileSharingEnabled` shows the app's `Documents` folder to the person in Files [F6][A3]. That folder is on the phone, so it does not survive a dead phone unless a device backup did *(inferred)*.

**iCloud Drive document storage.** With the iCloud Documents capability the app writes files into its "ubiquity container" and iCloud syncs them to the person's other devices [F7][C21]. The call returns nothing if iCloud is unavailable [F8]. Files stored this way sit in iCloud instead of the device backup [A1], use the same iCloud storage [A8], and are not end-to-end encrypted under standard protection [A11].

**Limits of this option.** It is a copy, not sync: no merging between two caregivers *(inferred)*. A bookmark to a third-party provider's folder (Google Drive, Dropbox) depends on that provider's app; I did not verify how well that works from the background.

## 6. What we would hold, and what that makes us under UK GDPR

Background from the ICO and the law:
- A controller "determines the purposes and means of the processing of personal data"; a processor "processes personal data on behalf of the controller" [I2]. The ICO notes this guidance is under review because of the Data (Use and Access) Act [I2].
- A person handling data "in the course of a purely personal or household activity" is outside UK GDPR [I2][L1]. But the regulation "applies to controllers or processors which provide the means for processing personal data for such personal or household activities" [L2].
- Only controllers pay the data protection fee [I4]. Tier 1 (turnover up to £632,000 or no more than 10 staff) is £52 a year, £5 less by direct debit; it rose from £40 on 17 February 2025 [I1][I6].
- Fee exemptions: processing only for staff administration; advertising, marketing and public relations; accounts and records; not-for-profit purposes; personal, family or household affairs; maintaining a public register; judicial functions; or without an automated system. Being exempt from the fee does not remove other data protection duties [I3].
- On encryption: "Is encrypted data still personal information? From your perspective, yes... if you decided to carry out encryption, then the encrypted data is still personal information in your hands." Also: "You should not automatically view your use of encryption as an anonymisation technique" [I5]. On data passed to someone without the key: it "may be anonymous information in their hands", subject to an assessment of whether they could identify people [I7].
- Health data is special category data and is defined broadly as anything that "reveal[s] information about" a person's health status [I8]. A baby's feeding, weight or medicine records may fall inside that *(inferred)*.

**Option 2, CloudKit private database.** We hold nothing; Apple hosts the data in the person's own account and we cannot see it [C1]. We do not process the log, so we are neither controller nor processor for it, and the parent's own use is household activity *(inferred from [I2][L1])*. I found no ICO page that addresses an app developer in exactly this position; recital 18's "provide the means" wording is the reason for caution [L2]. No fee arises from this option alone *(inferred from [I4])*.

**Option 3, CloudKit sharing.** Same as option 2: the shared records stay in the owner's iCloud and Apple handles the invitation [C9][A11]. We hold nothing *(inferred)*.

**Option 4, our own encrypted store.** We would hold ciphertext, an identifier per person, purchase records and server logs. The identifier and purchase records are personal data whatever the status of the ciphertext *(inferred)*. The ICO's wording above does not give a developer-run encrypted store a clear way out, especially as our app is what "decided to carry out encryption" [I5]. The cautious reading is that we are a controller for that store *(inferred)*, which brings the fee question [I1][I3], a duty to delete on request, breach duties that include a lost key [I5], and special category rules if the log counts as health data [I8]. None of the listed fee exemptions obviously covers storing customers' backups; the ICO's self-assessment tool is the place to check [I3][I9].

**Option 5, export.** We hold nothing. The file goes to storage the person chose. Same position as option 2 *(inferred)*.

**Whichever option is chosen.** Selling an app brings some personal data anyway (for example support emails). Whether that alone needs a fee depends on the exemptions [I3] and was not assessed here.

## What this means for the decision

Facts that constrain the choice, without recommending one:

1. A native app gets device backup for free and by default. The gap is people whose iCloud Backup is off or full, and a device backup restores a whole phone; it does not sync or share [A1][A8].
2. App Review forbids monetising "iCloud storage" [G1]. A paid tier built on iCloud has to be something the app does (sync, sharing, automatic export), and how reviewers draw that line is not verified. Paid iCloud sync exists on the store [S5].
3. App Review also says apps "may not store personal health information in iCloud" [G1]. If a baby log counts, options 2, 3 and iCloud Drive export are all affected. Not verified either way.
4. CloudKit, iCloud Drive and iCloud Backup all draw on the same iCloud account and the same 5 GB [A8][C7]. They do not protect the person who has no iCloud or has completely run out of space. Only option 4 or a non-iCloud export folder does.
5. "We hold nothing" plus "caregivers outside Family Sharing" is met only by CloudKit sharing, and only for caregivers on Apple devices with their own iCloud [C9][C10]. SwiftData cannot do it; Core Data, CKSyncEngine or direct CloudKit can [C20][C21].
6. Any store we run, even end-to-end encrypted, means holding personal data in the ICO's default view, plus identifiers [I5]. The running cost is negligible [R1][R2]; the duties are the cost. This is the option that conflicts with "I'm not interested in keeping any data".
7. UK parents cannot newly turn on Advanced Data Protection [A12], so "your own iCloud" in the UK means Apple can technically decrypt it, apart from categories that are end-to-end encrypted by default such as iCloud Keychain [A11].
8. A yearly subscription must "provide ongoing value" and work on all the person's devices [G1]. A one-off export feature fits that less naturally than continuous sync or sharing *(inferred)*.
9. Scheduled background export cannot be guaranteed on iOS [F2][F4]. Sync timing through CloudKit is also the system's choice [C15].
10. Competitors mostly use accounts and their own servers and declare health and contact data; one CloudKit-based tracker gives sharing away for free [S4][S6][S7].

## Not verified

- **No web search tool was available.** I fetched pages directly, and a public search page worked for a handful of queries before it started asking for a human check. Coverage of secondary sources (forums, blogs) is thin as a result.
- Apple Developer Forums threads could not be read (blocked by a browser check), including one about guideline 5.1.3(ii). Reports of real App Review decisions on paid iCloud sync, or on health data in iCloud, were not found.
- How App Review applies 4.10 ("iCloud storage") and 5.1.3(ii) ("personal health information in iCloud") to a baby tracker. Only the guideline text was read.
- Whether 5.1.1(ix) (sensitive information, legal entity) would be raised against an individual developer account for this kind of app.
- Whether CloudKit "encrypted fields" are end-to-end encrypted under standard data protection. Apple's support page ties end-to-end encryption of those fields to Advanced Data Protection [A11]; the developer page says they are encrypted with key material in the user's iCloud Keychain [C6]. I could not reconcile the two.
- What exactly Quick Start's direct transfer copies for third-party apps. Apple's page does not say.
- Whether a Home Screen web app's localStorage is included in iCloud Backup or a computer backup.
- How often people have iCloud Backup off or full. No Apple figure; the two numbers given are from a US survey reported second-hand and a vendor's self-selected sample.
- SwiftData's lack of sharing is inferred from its API options, not from an explicit Apple statement.
- The ICO's view of a developer whose app stores data only in the user's own iCloud. No ICO page on that exact case was found; the positions in heading 6 are inferred from general definitions.
- Whether any data protection fee exemption fits a sole trader selling this app. The ICO self-assessment was not run.
- Whether the ICO Children's Code applies. It covers services "likely to be accessed by children" [I10]; this app is used by adults about a child, and I did not take that further.
- Apple's Developer Program License Agreement terms for iCloud and CloudKit were not read.
- Competitor details come from App Store listings and vendor marketing pages, not from testing the apps. Baby Track's "Data Not Collected" label alongside a cloud account feature was not explained by anything I read. Glow Baby's sharing method was not checked.
- Which jurisdictions Cloudflare R2 offers for guaranteed data location, and Cloudflare's data processing terms.
- Behaviour of bookmarked third-party provider folders (Google Drive, Dropbox) when written to from the background.
- The Which? collective action against Apple over iCloud appeared in search results but was not read.
- Currency: Apple program fee and Cloudflare prices are in USD as published; UK prices were not converted.

## Sources

All read 2026-12-17 unless noted. Apple developer documentation pages were read through the documentation site's own data feed for the same page.

Apple, backup and iCloud
- [A1] What does iCloud back up? https://support.apple.com/en-gb/108770
- [A2] Apple Platform Security: iCloud Backup security. https://support.apple.com/en-gb/guide/security/sec2c21e7f49/web
- [A3] File System Programming Guide: File System Basics (archived Apple documentation). https://developer.apple.com/library/archive/documentation/FileManagement/Conceptual/FileSystemProgrammingGuide/FileSystemOverview/FileSystemOverview.html
- [A4] Optimizing Your App's Data for iCloud Backup. https://developer.apple.com/documentation/foundation/optimizing-your-app-s-data-for-icloud-backup
- [A5] isExcludedFromBackupKey. https://developer.apple.com/documentation/foundation/urlresourcekey/isexcludedfrombackupkey
- [A6] Backup methods for iPhone or iPad. https://support.apple.com/en-gb/108771
- [A7] About encrypted backups on your iPhone, iPad or iPod touch. https://support.apple.com/en-gb/108353
- [A8] Manage your iCloud storage on your Apple device. https://support.apple.com/en-gb/108922
- [A9] Use Quick Start to transfer data to a new iPhone or iPad. https://support.apple.com/en-gb/102659
- [A10] iCloud+ plans and pricing. https://support.apple.com/en-gb/108047
- [A11] iCloud data security overview. https://support.apple.com/en-gb/102651
- [A12] Apple can no longer offer Advanced Data Protection in the United Kingdom to new users. https://support.apple.com/en-gb/122234

Apple, CloudKit, Core Data and SwiftData
- [C1] privateCloudDatabase. https://developer.apple.com/documentation/cloudkit/ckcontainer/privateclouddatabase
- [C2] CKDatabase. https://developer.apple.com/documentation/cloudkit/ckdatabase
- [C3] Build apps using CloudKit. https://developer.apple.com/icloud/cloudkit/
- [C4] CKContainer. https://developer.apple.com/documentation/cloudkit/ckcontainer
- [C5] Syncing model data across a person's devices (SwiftData). https://developer.apple.com/documentation/swiftdata/syncing-model-data-across-a-persons-devices
- [C6] Encrypting User Data. https://developer.apple.com/documentation/cloudkit/encrypting-user-data
- [C7] CKError.Code.quotaExceeded. https://developer.apple.com/documentation/cloudkit/ckerror/code/quotaexceeded
- [C8] allowsCloudEncryption. https://developer.apple.com/documentation/coredata/nsattributedescription/allowscloudencryption
- [C9] Shared Records. https://developer.apple.com/documentation/cloudkit/shared-records
- [C10] CKShare. https://developer.apple.com/documentation/cloudkit/ckshare
- [C11] CKSharingSupported. https://developer.apple.com/documentation/bundleresources/information-property-list/cksharingsupported
- [C12] CKRecord. https://developer.apple.com/documentation/cloudkit/ckrecord
- [C13] CKError.Code.limitExceeded. https://developer.apple.com/documentation/cloudkit/ckerror/code/limitexceeded
- [C14] CKError.Code.requestRateLimited. https://developer.apple.com/documentation/cloudkit/ckerror/code/requestratelimited
- [C15] TN3164: Debugging the synchronization of NSPersistentCloudKitContainer. https://developer.apple.com/documentation/technotes/tn3164-debugging-the-synchronization-of-nspersistentcloudkitcontainer
- [C16] Mirroring a Core Data store with CloudKit. https://developer.apple.com/documentation/coredata/mirroring-a-core-data-store-with-cloudkit
- [C17] Creating a Core Data Model for CloudKit. https://developer.apple.com/documentation/coredata/creating-a-core-data-model-for-cloudkit
- [C18] Deploying an iCloud Container's Schema. https://developer.apple.com/documentation/cloudkit/deploying-an-icloud-container-s-schema
- [C19] TN3163: Understanding the synchronization of NSPersistentCloudKitContainer. https://developer.apple.com/documentation/technotes/tn3163-understanding-the-synchronization-of-nspersistentcloudkitcontainer
- [C20] ModelConfiguration.CloudKitDatabase. https://developer.apple.com/documentation/swiftdata/modelconfiguration/cloudkitdatabase-swift.struct
- [C21] Deciding whether CloudKit is right for your app. https://developer.apple.com/documentation/cloudkit/deciding-whether-cloudkit-is-right-for-your-app
- [C22] CKSyncEngine. https://developer.apple.com/documentation/cloudkit/cksyncengine-5sie5
- [C23] Sharing Core Data objects between iCloud users. https://developer.apple.com/documentation/coredata/sharing-core-data-objects-between-icloud-users

Apple, App Store rules, purchases and programme
- [G1] App Review Guidelines (page states "Last Updated: October 16, 2026"). https://developer.apple.com/app-store/review/guidelines/
- [G2] App privacy details on the App Store. https://developer.apple.com/app-store/app-privacy-details/
- [P1] Apple Developer Program: what's included. https://developer.apple.com/programs/whats-included/
- [P2] Supporting Family Sharing in your app. https://developer.apple.com/documentation/storekit/supporting-family-sharing-in-your-app
- [T1] appAccountToken(_:). https://developer.apple.com/documentation/storekit/product/purchaseoption/appaccounttoken(_:)
- [T2] App Store Server API. https://developer.apple.com/documentation/appstoreserverapi
- [T3] App Store Server Notifications. https://developer.apple.com/documentation/appstoreservernotifications
- [T4] Transaction (StoreKit). https://developer.apple.com/documentation/storekit/transaction
- [T5] Establishing your app's integrity (App Attest). https://developer.apple.com/documentation/devicecheck/establishing-your-app-s-integrity

Apple, files, background work and keychain
- [F1] Providing access to directories. https://developer.apple.com/documentation/uikit/providing-access-to-directories
- [F2] Choosing Background Strategies for Your App. https://developer.apple.com/documentation/backgroundtasks/choosing-background-strategies-for-your-app
- [F3] BGProcessingTask. https://developer.apple.com/documentation/backgroundtasks/bgprocessingtask
- [F4] backgroundRefreshStatus. https://developer.apple.com/documentation/uikit/uiapplication/backgroundrefreshstatus
- [F5] Use Low Power Mode. https://support.apple.com/en-gb/101604
- [F6] UIFileSharingEnabled. https://developer.apple.com/documentation/bundleresources/information-property-list/uifilesharingenabled
- [F7] Configuring iCloud services. https://developer.apple.com/documentation/xcode/configuring-icloud-services
- [F8] url(forUbiquityContainerIdentifier:). https://developer.apple.com/documentation/foundation/filemanager/url(forubiquitycontaineridentifier:)
- [K1] kSecAttrAccessibleWhenUnlockedThisDeviceOnly. https://developer.apple.com/documentation/security/ksecattraccessiblewhenunlockedthisdeviceonly
- [K2] kSecAttrSynchronizable. https://developer.apple.com/documentation/security/ksecattrsynchronizable
- [W1] WebKit blog: Updates to Storage Policy. https://webkit.org/blog/14403/updates-to-storage-policy/

ICO and legislation
- [I1] Guide to the data protection fee. https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee/
- [I2] What are 'controllers' and 'processors'? https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/controllers-and-processors/controllers-and-processors/what-are-controllers-and-processors/
- [I3] Data protection fee: exemptions. https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee/exemptions/
- [I4] Data protection fee: legal definitions. https://ico.org.uk/for-organisations/data-protection-fee/legal-definitions-fees/
- [I5] Encryption and data protection. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/security/encryption/encryption-and-data-protection/
- [I6] Changes to the data protection fee. https://ico.org.uk/for-organisations/data-protection-fee/changes-to-the-data-protection-fee/
- [I7] Pseudonymisation. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/anonymisation/pseudonymisation/
- [I8] What is special category data? https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/special-category-data/what-is-special-category-data/
- [I9] Data protection fee self-assessment. https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee-self-assessment/
- [I10] Children's code: services covered by this code. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/services-covered-by-this-code/
- [L1] UK GDPR, Article 2. https://www.legislation.gov.uk/eur/2016/679/article/2
- [L2] UK GDPR, recital 18. https://www.legislation.gov.uk/eur/2016/679/introduction

Cloudflare
- [R1] R2 pricing. https://developers.cloudflare.com/r2/pricing/
- [R2] Workers pricing. https://developers.cloudflare.com/workers/platform/pricing/
- [R3] Workers Rate Limiting API. https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/
- [R4] Workers limits. https://developers.cloudflare.com/workers/platform/limits/
- [R5] R2 data location. https://developers.cloudflare.com/r2/reference/data-location/

End-to-end encryption designs (vendors' own documentation)
- [E1] Ente architecture. https://ente.com/architecture/
- [E2] Bitwarden: I forgot my master password. https://bitwarden.com/help/forgot-master-password/
- [E3] Set up a recovery key for your Apple Account. https://support.apple.com/en-gb/109345

Secondary sources (blogs, vendor marketing, App Store listings)
- [S1] iDownloadBlog, 21 August 2024, reporting a CIRP survey. https://www.idownloadblog.com/2024/08/21/cirp-survey-apple-icloud-storage-most-popular-apple-service/
- [S2] Gbyte, iCloud Backup Statistics 2026 (data-recovery vendor's own user data). https://www.gbyte.com/blog/icloud-backup-report
- [S3] Fatbobman, Core Data with CloudKit: sharing data in the iCloud (written 2021). https://fatbobman.com/en/posts/coredatawithcloudkit-6/
- [S4] Milksy, shared baby tracker page. https://milksy.app/baby-tracker-for-couples/
- [S5] Bear, features and price of Bear Pro. https://bear.app/faq/features-and-price-of-bear-pro/
- [S6] Huckleberry, App Store listing (UK). https://apps.apple.com/gb/app/huckleberry-baby-tracker/id1169136078
- [S7] Baby Tracker - Newborn Log (Nighp), App Store listing (UK). https://apps.apple.com/gb/app/baby-tracker-newborn-log/id779656557
- [S8] Baby Connect, App Store listing (UK). https://apps.apple.com/gb/app/baby-connect-baby-tracker/id326574411
- [S9] Nara Baby, App Store listing (UK). https://apps.apple.com/gb/app/nara-baby-pregnancy-tracker/id1444639029
- [S10] Pebbi blog, how to share a baby tracker with your partner (a competitor's own comparison). https://pebbi.co/blog/how-to-share-baby-tracker-with-partner
- [S11] Pebbi, App Store listing (UK). https://apps.apple.com/gb/app/pebbi-newborn-baby-tracker/id6756668942
- [S12] Baby Track, shared baby tracker page. https://babytrack.io/shared-baby-tracker/
- [S13] Baby Track, App Store listing (UK). https://apps.apple.com/gb/app/baby-track-newborn-tracker/id6807334506
- [S14] Milksy, App Store listing (UK). https://apps.apple.com/gb/app/milksy-baby-tracker-for-two/id6810681675
