# Which open-source licences work for an app sold on the App Store

Research note for Feeding Time. Date read: 2026-12-17 (a few pages and App Store lookups were fetched just after midnight UK time on 2026-12-18). Prices are from the UK App Store on that date.

This is not legal advice. It reports what the licence texts, Apple's published terms and the projects' own files say. Anything marked **(inferred)** is my reading, not a statement from a source.

## Answer in one paragraph

All six licences (GPL-2.0, GPL-3.0, AGPL-3.0, MPL-2.0, Apache-2.0, MIT) are approved by the Open Source Initiative, and none of them stops a sole copyright holder from selling their own app on the App Store, because a licence binds the people who receive the code, not the person who owns it. The well-known conflict is narrower: the GPL family forbids adding "further restrictions", Apple's terms add some, and so an App Store build that contains GPL code owned by someone who has not agreed can be taken down on that person's complaint. That is what happened to GNU Go in 2010 and VLC in 2011; VLC came back in 2013 only after relicensing. Apple's terms still contain restrictions of the same kind today. MPL-2.0, Apache-2.0 and MIT have no such conflict. No open-source licence can forbid a free clone, because the Open Source Definition requires free redistribution and bans field-of-use limits; licences that do forbid it (Business Source Licence, PolyForm, "for auditing only") are source-available, not open source. What actually stands between the source and a free clone on the App Store is a mix of: the GPL-versus-Apple conflict, which the owner can waive for themselves but others cannot **(inferred)**; a name and icon that are kept out of the code licence; App Review guidelines 4.1, 4.3 and 5.2 plus Apple's report and dispute forms; and, for some apps, a server-side purchase check or withheld assets. The public record of clones is thin: the clearest case, iGBA (a copy of the GPL-licensed GBA4iOS), was pulled by Apple within days in April 2024, yet a listing with the same name and seller is on the UK store today.

## Licences against App Store compatibility and clone protection

| Licence | OSI approved | Owner selling their own code on the App Store | Other people's code under this licence inside an App Store app | What it does about a free clone |
|---|---|---|---|---|
| GPL-2.0 | Yes | Allowed; the owner is not bound by their own licence | Conflict. Section 6 bans "further restrictions"; the FSF says Apple's terms are such restrictions. GNU Go and VLC were removed on this basis | Clone must stay GPL with source. A third party publishing it on the App Store is in the same conflict unless the owner permits it **(inferred)** |
| GPL-3.0 | Yes | Allowed, same reason | Same conflict (section 10). Section 7 lets the copyright holder add an "additional permission", which projects have used for an App Store exception | Same as GPL-2.0. Section 7(e) lets the owner decline to grant trade mark rights |
| AGPL-3.0 | Yes | Allowed, same reason | Same conflict; the FSF says its analysis applies "to all versions of the GNU GPL and AGPL" | Same as GPL-3.0. The extra network clause (section 13) matters only when modified code runs on a server **(inferred: little effect for an offline app)** |
| MPL-2.0 | Yes | Allowed | No conflict. Section 3.2(b) lets the binary be distributed under different terms if the source stays available. VideoLAN: "The MPLv2 is applicable for distribution on the App Store" | Clone is allowed, including on the App Store. Changed MPL files must be published. Section 2.3 grants no trade mark rights |
| Apache-2.0 | Yes | Allowed | No conflict. Section 4 allows "additional or different license terms" for derivative works | Clone is allowed and may be closed source. Section 6 grants no trade mark rights |
| MIT | Yes | Allowed | No conflict. The text permits sublicensing and selling | Clone is allowed and may be closed source. The text says nothing about trade marks |

Sources for this table: licence texts ([GPL-2.0](https://www.gnu.org/licenses/old-licenses/gpl-2.0.html), [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html), [AGPL-3.0](https://www.gnu.org/licenses/agpl-3.0.html), [MPL-2.0](https://www.mozilla.org/en-US/MPL/2.0/), [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0), [MIT](https://opensource.org/license/mit)); the [OSI licence list](https://opensource.org/licenses); the [GPL FAQ](https://www.gnu.org/licenses/gpl-faq.html#DeveloperViolate); the FSF's [2010 analysis](https://www.fsf.org/blogs/licensing/more-about-the-app-store-gpl-enforcement); VideoLAN's [2013 press release](https://www.videolan.org/press/ios2out.html).

## Example apps

| App | Licence of the public source | How it charges (UK App Store) | How it handles clones, and what is on record |
|---|---|---|---|
| [Blink Shell](https://github.com/blinksh/blink) | GPL-3.0 | Free download, subscription. In-app purchases include Blink+ £19.99; the site says "$19.99/year" after a two-week trial ([store](https://apps.apple.com/gb/app/id1594898306), [site](https://blink.sh/)) | Source is buildable. Its Mosh dependency carries a written promise not to enforce the GPL against App Store distribution ([COPYING.iOS](https://github.com/mobile-shell/mosh/blob/master/COPYING.iOS)). No clone report found |
| [NetNewsWire](https://github.com/Ranchero-Software/NetNewsWire) | MIT | Free; the project asks people not to send money ([note](https://github.com/Ranchero-Software/NetNewsWire/blob/main/Technotes/HowToSupportNetNewsWire.markdown)) | No trade mark statement found in README, LICENSE or CONTRIBUTING. No clone report found |
| [Signal](https://github.com/signalapp/Signal-iOS) | AGPL-3.0 | Free; one in-app purchase listed, "Signal Secure Backups" £1.99 ([store](https://apps.apple.com/gb/app/id874139669)) | Contributors must sign a [CLA](https://signal.org/cla/). Signal's older C library carried an explicit App Store permission (see section 1) |
| [Ice Cubes](https://github.com/Dimillian/IceCubesApp) | AGPL-3.0 | Free; tips from £0.99 to £12.99 and a £0.99 monthly supporter subscription ([store](https://apps.apple.com/gb/app/id6444915884)) | No trade mark or fork wording found in the README. No clone report found |
| [Mastodon for iOS](https://github.com/mastodon/mastodon-ios) | GPL-3.0 | Free | README: "also dual-licensed to Apple for the purposes of publishing the app on the App Store", so contributors must sign a CLA. Name and logo are trade marks; forks must use "a unique name and icon" |
| [Bitwarden](https://github.com/bitwarden/ios) | GPL-3.0 | Free app with no in-app purchases listed ([store](https://apps.apple.com/gb/app/id1137397744)); paid plans are sold elsewhere **(inferred from the missing in-app purchases)** | Contributor Agreement required ([docs](https://contributing.bitwarden.com/contributing/)). Trade marks reserved ([guidelines](https://github.com/bitwarden/server/blob/main/TRADEMARK_GUIDELINES.md)) |
| [Standard Notes](https://github.com/standardnotes/app) | AGPL-3.0 | Free app; "Professional Plan" £119.99 in-app ([store](https://apps.apple.com/gb/app/id1285392450)) | The paid plan is tied to an account service **(inferred)**. No clone report found |
| [Organic Maps](https://github.com/organicmaps/organicmaps) | Apache-2.0 | Free; funded by donations | Uses a DCO, not a CLA, and takes no copyright from contributors ([LEGAL](https://github.com/organicmaps/organicmaps/blob/master/LEGAL)). Asks forks for visible attribution. Forked in 2025 as [CoMaps](https://github.com/comaps/comaps) (Apache-2.0), on the App Store under its own name since 2025-06-28 |
| [Overamped](https://github.com/JosephDuffy/Overamped) (paid Safari extension) | None: source is public "for auditing purposes only" and "may not be used, shared, or copied without prior permission" | Paid, £1.99 ([store](https://apps.apple.com/gb/app/id1573901090)) | Not open source. README says a fork uploaded to the App Store "would be illegal" and asks to be told about one |
| [Dark Reader for Safari](https://darkreader.org/safari/) | MIT for the [extension repo](https://github.com/darkreader/darkreader) | Paid, £4.99 ([store](https://apps.apple.com/gb/app/id1438243180)) | The site warns: "Beware of cheap clones with manipulated ratings." A UK store search for "dark reader safari" returns several similarly named apps from other sellers |
| [Working Copy](https://workingcopy.app/) | Closed, as far as I could find (see Not verified) | Free download; Pro unlock £24.99 ([store](https://apps.apple.com/gb/app/id896694807)) | Not applicable |
| [Threema](https://github.com/threema-ch/threema-ios) | AGPL-3.0 | Paid up front, £6.99 ([store](https://apps.apple.com/gb/app/id578665578)) | The server checks the signed App Store receipt before creating an ID, so "a self-compiled app ... cannot be used to create a new Threema ID" |
| [KeePassium](https://github.com/keepassium/KeePassium) | GPL-3.0 | Free with premium in-app purchases (£1.99, £17.99, £24.99 tiers listed); separate Pro app £69.99 ([store](https://apps.apple.com/gb/app/id1435127111)) | README asks people not to submit forks to the App Store, citing the GPL conflict, and accepts no code contributions for the same reason |
| [Strongbox](https://github.com/strongbox-password-safe/Strongbox) | AGPL-3.0 code, but the project says the repo is "not compliant with the OSI definition" | Pro £2.99 a month, £24.99 a year, £79.99 lifetime ([store](https://apps.apple.com/gb/app/id897283731)) | Leaves out "images, artwork, build configs, metadata" on purpose "to make piracy more difficult" |
| [OsmAnd](https://github.com/osmandapp/Osmand/blob/master/LICENSE) | GPL-3.0 for code, CC BY-NC-ND 4.0 for artwork | Free download; purchases and subscriptions such as "OsmAnd Pro Annual" £39.99 ([store](https://apps.apple.com/gb/app/id934850257)) | Licence file: publishing apps that use its UI/UX to Google Play, Amazon or the "Apple Store" "must be done with written permission" |
| [Pocket Casts](https://github.com/Automattic/pocket-casts-ios) | MPL-2.0 | Free download; Plus £3.99 a month or £39.99 a year ([store](https://apps.apple.com/gb/app/id414834813)) | No clone report found |
| [Passepartout](https://github.com/passepartoutvpn/passepartout) | GPL-3.0 | Free download; one-off purchases such as "Core (iOS)" £24.99 ([store](https://apps.apple.com/gb/app/id1433648537)) | Contributors certify their work under the MIT licence, which leaves the owner free to ship it under any terms ([CLA.rst](https://github.com/passepartoutvpn/passepartout/blob/master/CLA.rst)) |
| [iDOS 3](https://github.com/litchie/dospad) | GPL-2.0 for code | Paid, £4.99 ([store](https://apps.apple.com/gb/app/id1580768213)) | README: assets "are copyrighted and provided for your personal use only. Do not redistribute without a written permission" |
| [VLC](https://github.com/videolan/vlc-ios) | MPL-2.0 and GPL-2.0-or-later | Free | Name and cone logo are registered trade marks ([legal page](https://www.videolan.org/legal.html)) |
| GBA4iOS and [Delta](https://github.com/rileytestut/Delta) | GBA4iOS: GPL-2.0 according to its developer (secondary source). Delta: AGPL-3.0 | Delta is free | iGBA, a copy of GBA4iOS with adverts, reached the App Store in April 2024 and was removed by Apple within days (see section 4) |
| [Maby](https://github.com/sleepyfran/maby) (baby tracker) | GPL-3.0 | Was free | README: the developer no longer has a developer account and says "You can freely fork this and publish it yourself". A different seller's "Maby: Baby Tracker & Care" appeared on 2026-10-04; I did not check whether it uses this code |
| [Baby Buddy Companion](https://github.com/kguy18/babybuddyios) (client for the self-hosted [Baby Buddy](https://github.com/babybuddy/babybuddy)) | BSD-2-Clause | Free with an optional tip | The repo ships without the telemetry and purchase keys, so a build from source has neither |
| [xDrip4iOS](https://github.com/JohanDegraeve/xdripswift) (glucose monitor) | GPL-3.0 | Not on the App Store; build it yourself or use a personal TestFlight | Not applicable |

Licence values are from each repository's licence file or README, cross-checked with the GitHub API on the date read. Store prices and seller names are from the UK App Store pages and Apple's public lookup service.

## 1. How each licence interacts with Apple's App Store terms

### What Apple's terms say today

- **Usage rules.** The Apple Media Services terms require that "Your use of the Services and Content must follow the rules set forth in this section", including personal, non-commercial use, limits on the number of devices and accounts, and no tampering with "security technology" ([US text](https://www.apple.com/legal/internet-services/itunes/us/terms.html), last updated 14 September 2026; [UK text](https://www.apple.com/legal/internet-services/itunes/uk/terms.html), last updated 9 December 2026).
- **Standard licence to the user.** If the developer supplies no licence of their own, Apple's standard one applies. It grants "a nontransferable license", bars redistribution, and bars modification "except ... to the extent as may be permitted by the licensing terms governing use of any open-sourced components included with the Licensed Application" (same pages, "Licensed Application End User License Agreement").
- **A custom licence is allowed but has a floor.** A developer may supply their own end-user licence, but it must be "a non-transferable license to use the Licensed Application on any Apple-branded Products that the end user owns or controls and as permitted by the Usage Rules", and it "may not provide for usage rules ... in conflict with" Apple's terms ([Developer Program Licence Agreement](https://developer.apple.com/support/terms/apple-developer-program-license-agreement/), Schedule 1 section 3.2, Schedule 2 section 4.2 and the "Instructions for Minimum Terms of Developer's End-User License Agreement").
- **The developer agreement on open source.** Section 3.3.4 A(v): "If Your Application ... includes any FOSS, You agree to comply with all applicable FOSS licensing terms." Section 5.1: the licensing terms of the app and of any FOSS in it must "not conflict with the digital signing or content protection aspects of the Program", must not "purport to require Apple ... to disclose" keys or signing methods, and Apple "may immediately cease distribution" if a conflict is found (same agreement). The agreement defines FOSS to include the GPL and LGPL.

So the developer promises Apple that the app's licensing does not conflict with Apple's terms, and Apple's terms give the end user less than the GPL gives.

### The history

- **GNU Go, May 2010.** The FSF, which owns GNU Go, told Apple that an iPhone port was being distributed in breach of GPL-2.0 section 6 ("You may not impose any further restrictions on the recipients' exercise of the rights granted herein"). Apple removed the app rather than change its terms ([FSF news](https://www.fsf.org/news/2010-05-app-store-compliance), [FSF analysis](https://www.fsf.org/blogs/licensing/more-about-the-app-store-gpl-enforcement)).
- **The FSF's position.** The usage rules "are imposed on you no matter how the software is licensed", so a separate GPL grant from the developer does not cure the problem, and "this analysis would apply to all versions of the GNU GPL and AGPL" ([FSF analysis](https://www.fsf.org/blogs/licensing/more-about-the-app-store-gpl-enforcement)). I found no later FSF statement withdrawing or updating this.
- **VLC, 2010 to 2011.** A third-party company published an iOS port of VLC. One VLC copyright holder, Rémi Denis-Courmont, complained to Apple that the App Store's terms contradict the GPL ([FSF post](https://www.fsf.org/blogs/licensing/vlc-enforcement)). Apple removed the app on 7 January 2011, telling the publisher the dispute "could not be resolved amicably between the parties" ([Ars Technica](https://arstechnica.com/gadgets/2011/01/vlc-for-ios-vanishes-2-months-after-eruption-of-gpl-dispute/), secondary source).
- **VLC's return, 2011 to 2013.** VideoLAN "does not require copyright assignment", so changing the licence needed every author's consent. The engine moved to LGPL in December 2011: "All the developers have agreed to the relicensing, but a famous one, who refused to answer. His code was therefore rewritten" ([VideoLAN](https://www.videolan.org/press/lgpl-libvlc.html)). VLC for iOS returned on 18 July 2013, "bi-licensed under both the Mozilla Public License Version 2 as well as the GNU General Public License Version 2 or later. The MPLv2 is applicable for distribution on the App Store" ([VideoLAN](https://www.videolan.org/press/ios2out.html)). Its licence file now says any commit "implicitely allows VideoLAN to relicense this software to any OSI-approved license" ([COPYING](https://github.com/videolan/vlc-ios/blob/master/COPYING)).

### The current state

- GPL and AGPL apps are on the App Store today: Blink Shell, Mastodon, Bitwarden, KeePassium, Signal, Ice Cubes, Threema and others in the table above. In each case the publisher owns the code or has collected the rights it needs.
- Both removals followed a complaint from a copyright holder. I found no case of Apple removing a GPL app on its own initiative **(inferred from the two cases above and the apps still listed)**.
- Projects that include GPL code from other people use one of four devices:
  1. **Dual licence to Apple plus a CLA** (Mastodon, quoted in the table).
  2. **An additional permission under GPL-3.0 section 7.** Signal's older C library: "you are also granted the additional permission to convey through the Apple App Store non-source executable versions of the Program ... only under the Mozilla Public License version 2.0" ([README](https://github.com/signalapp/libsignal-protocol-c/blob/master/README.md), archived repo).
  3. **A promise not to enforce.** Mosh and iSH: "we have committed not to pursue any license violation that results solely from the conflict between the GNU GPLv2 or v3 and the Apple App Store terms of service" ([iSH LICENSE.IOS](https://github.com/ish-app/ish/blob/master/LICENSE.IOS), [Mosh COPYING.iOS](https://github.com/mobile-shell/mosh/blob/master/COPYING.iOS)).
  4. **A second, non-GPL licence** (VLC's MPL-2.0).
- MPL-2.0, Apache-2.0 and MIT need none of this. MPL-2.0 section 3.2(b): "You may distribute such Executable Form under the terms of this License, or sublicense it under different terms, provided that the license for the Executable Form does not attempt to limit or alter the recipients' rights in the Source Code Form". Apache-2.0 section 4 allows "additional or different license terms and conditions" for derivative works. Firefox for iOS and Pocket Casts ship under MPL-2.0; Organic Maps under Apache-2.0; NetNewsWire under MIT.

## 2. What a sole copyright holder can do that others cannot

- **The owner is not bound by their own licence.** "Strictly speaking, the GPL is a license from the developer for others to use, distribute and change the program. The developer itself is not bound by it" ([GPL FAQ](https://www.gnu.org/licenses/gpl-faq.html#DeveloperViolate)). So a sole owner can publish their own GPL or AGPL code on the App Store under Apple's terms.
- **The owner can dual license.** "If you are the copyright holder for the code, you can release it under various different non-exclusive licenses at various times" ([GPL FAQ](https://www.gnu.org/licenses/gpl-faq.html#ReleaseUnderGPLAndNF)).
- **A recipient cannot.** "The GNU GPL does not give users permission to attach other licenses to the program" ([GPL FAQ](https://www.gnu.org/licenses/gpl-faq.html#HeardOtherLicense)). Someone who only holds a GPL licence and puts the code on the App Store is in the position the FSF objected to in 2010 **(inferred)**. KeePassium states this in its README: "please don't submit them to AppStore. Due to a conflict between GPL and AppStore terms of service".
- **Selling is allowed either way.** The GPL "allows everyone" to sell copies, but nobody may require that every recipient pays ([GPL FAQ](https://www.gnu.org/licenses/gpl-faq.html#DoesTheGPLAllowMoney)).
- **A release cannot be taken back.** GPL-3.0 section 2: rights "are irrevocable provided the stated conditions are met". Apache-2.0 grants a "perpetual ... irrevocable" licence. A later licence change applies to later versions only **(inferred)**.
- **Today's position, with no licence file.** UK copyright arises automatically ([GOV.UK](https://www.gov.uk/copyright)). With no licence, "nobody else can copy, distribute, or modify your work" ([choosealicense.com](https://choosealicense.com/no-permission/)). GitHub's terms let other users view and fork a public repo inside GitHub and nothing more ([GitHub Terms, D.5](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service)).

### How outside contributions change this

- Each contributor owns the copyright in what they wrote. "Once the work has other contributors (each a copyright holder), 'nobody' starts including you" ([choosealicense.com](https://choosealicense.com/no-permission/)).
- If a contribution arrives under the project's GPL licence and nothing else, the owner holds it only as a GPL recipient and loses the freedom described above for that part **(inferred)**. VLC shows the cost of fixing this later: every author had to agree or have their code rewritten.
- **A CLA** is a separate grant from the contributor to the project. Signal's gives "a perpetual, worldwide, non-exclusive, no-charge, royalty-free, irrevocable copyright license ... as well as the right to sublicense" ([Signal CLA](https://signal.org/cla/)). That keeps the owner able to ship on the App Store and to dual license. Mastodon and Bitwarden require one. Passepartout gets the same effect by having contributors certify their work under MIT.
- **A DCO** is a statement, not a grant. The contributor certifies "I have the right to submit it under the open source license indicated in the file" ([developercertificate.org](https://developercertificate.org/)). It gives the owner no rights beyond the project's licence **(inferred)**. Organic Maps uses a DCO and "does not retain any copyright over the code contributed"; it can, because Apache-2.0 has no App Store conflict to work around.
- **Taking no code contributions** also works. KeePassium: "Code contributions cannot be accepted due to formalities".

## 3. Real apps with public source that charge on the App Store

The table above carries the detail. The patterns:

- **Paid up front with open source:** Threema (AGPL-3.0, £6.99), iDOS 3 (GPL-2.0, £4.99), Dark Reader for Safari (MIT extension code, £4.99).
- **Free download with a subscription or unlock:** Blink Shell (GPL-3.0), KeePassium (GPL-3.0), Strongbox (AGPL-3.0 code), Pocket Casts (MPL-2.0), OsmAnd (GPL-3.0), Standard Notes (AGPL-3.0), Passepartout (GPL-3.0).
- **Free, funded by tips or donations:** Ice Cubes (AGPL-3.0), Organic Maps (Apache-2.0), Baby Buddy Companion (BSD-2-Clause).
- **Free, no money wanted:** NetNewsWire (MIT), Mastodon (GPL-3.0), VLC.
- **Public but not open:** Overamped ("for auditing purposes only"), Strongbox by its own description.
- **Closed:** Working Copy.
- Every paid or subscription app I found under a strong copyleft licence is published by its copyright holder. Several say openly that anyone may build a personal copy. KeePassium: "you can take the source code and build your personal premium version for free". Threema publishes "in good faith, with transparency being the main goal".
- I found no paid, open-source baby tracker on the App Store. The open ones are free (Maby, Baby Buddy Companion).

## 4. What actually stops a free clone

### Licence terms

- **No open-source licence can ban it.** The Open Source Definition says a licence "shall not restrict any party from selling or giving away the software" and "must not restrict anyone from making use of the program in a specific field of endeavor" ([OSD](https://opensource.org/osd), items 1 and 6).
- **Copyleft sets conditions, not a ban.** A GPL or AGPL clone must publish its source under the same licence and keep the notices. iGBA reportedly did not reference the licence at all ([The Verge](https://www.theverge.com/2024/4/14/24129981/game-boy-emulator-igba-iphone-ios-app-store-gba4ios-testut-knock-off), secondary).
- **The GPL-versus-Apple conflict works in the owner's favour (inferred).** The owner may publish on the App Store; a recipient arguably may not without an extra permission that only the owner can give. This rests on the FSF's reading and on Apple acting on a copyright holder's complaint, as it did for VLC. I found no court ruling on it.
- **Permissive and MPL licences give no such lever.** Under MIT, Apache-2.0 or MPL-2.0 a third party may lawfully publish the app, free or paid, if they keep the notices (and, for MPL, publish changed files).
- **Source-available licences can ban it, but they are not open source.**
  - Business Source Licence: "is not an Open Source license"; each version converts to an open-source licence on the change date or its fourth anniversary, whichever is first ([text](https://mariadb.com/bsl11/)).
  - PolyForm offers Noncommercial, Strict, and Shield ("permits uses other than those that compete with the provider") among others, and describes itself as "not a substitute" for open-source licences but "an alternative for those who want to license source code under limited rights" ([licences](https://polyformproject.org/licenses), [about](https://polyformproject.org/about)).
  - The OSI: "What a company may not do is claim or imply that software under a license that has not been approved by the Open Source Initiative ... is open source software" ([OSI](https://opensource.org/blog/the-sspl-is-not-an-open-source-license)).

### Trade mark on the name and icon

- The licences do not hand over the name. MPL-2.0 section 2.3: "does not grant any rights in the trademarks, service marks, or logos of any Contributor". Apache-2.0 section 6 says the same. GPL-3.0 section 7(e) lets the owner add a term "declining to grant rights under trademark law". MIT is silent.
- UK registration "costs at least £205", "lasts 10 years", takes "around 3 to 4 months" if unopposed, and "only protects your brand in the UK and the Isle of Man" ([GOV.UK](https://www.gov.uk/how-to-register-a-trade-mark)).
- Apple's own rule does not mention registration: "You cannot use another developer's icon, brand, or product name in your app's icon or name, without approval from the developer" ([guideline 4.1(c)](https://developer.apple.com/app-store/review/guidelines/#copycats)).

### App Review rules and how to report

- **4.1 Copycats.** "(a) ... Don't simply copy the latest popular app on the App Store, or make some minor changes to another app's name or UI and pass it off as your own." "(b) Submitting apps which impersonate other apps or services ... may result in removal from the Apple Developer Program." Plus 4.1(c) above ([guidelines](https://developer.apple.com/app-store/review/guidelines/#copycats)). Apple's guidance adds that it "rejects apps that copy other apps, and closes accounts that repeatedly submit copycat apps" ([4.1 reference](https://developer.apple.com/help/app-review/guideline-reference/4-1-prevent-copycat-rejection)).
- **4.3 Spam.** "(b) Don't submit apps that are indistinguishable from what's already widely available."
- **5.2 Intellectual property.** "Apps should be submitted by the person or legal entity that owns or has licensed the intellectual property". A clone that follows an open-source licence does hold a licence to the code, so 5.2 bites on the name, icon and any unlicensed assets rather than on the code **(inferred)**.
- **Report an app.** Any developer can report an app that does not meet the guidelines; Apple "can't share the outcome of an investigation" ([Apple](https://developer.apple.com/help/app-review/safe-and-trusted-store/report-an-app)).
- **App Store Content Dispute.** For intellectual property claims. Apple "will contact the provider of the disputed content regarding your claim and ask that they work with you directly to resolve the issue" ([Apple](https://www.apple.com/legal/intellectual-property/dispute-forms/app-store/)). It is a channel between the two parties, not a ruling by Apple; the VLC removal letter used the same language.

### The practical record

- **iGBA (April 2024).** A copy of the open-source GBA4iOS with adverts added reached the top of the charts. Apple removed it for breaching guidelines 4.3 and 5.2, saying it was "a knockoff app that copied another developer's work and attempted to pass it off as its own" ([MacRumors](https://www.macrumors.com/2024/04/15/apple-removes-igba-from-app-store/), [follow-up](https://www.macrumors.com/2024/04/15/apple-further-explains-igba-removal/), secondary). Review had approved it first; removal came after press coverage.
- **iGBA today.** Apple's lookup service returns "iGBA: GBA & GBC Retro Emulator" from the same seller, first released 2024-04-13 and last updated 2026-11-22 ([lookup](https://itunes.apple.com/lookup?id=6482993626&country=gb)). I did not establish when it returned or what code it now uses.
- **Name lookalikes.** A UK store search for "GBA4iOS" also returns "Deltas™ GBA emulator" from an unrelated seller, next to the real Delta ([search](https://itunes.apple.com/search?term=GBA4iOS&country=gb&entity=software&limit=6)). Dark Reader warns of "cheap clones" on its own site.
- **Forks under a new name.** CoMaps, a fork of Organic Maps, is on the App Store under its own name and icon. That is what Apache-2.0 allows and what Organic Maps' attribution request expects.
- **No reports found** of App Store clones of Blink Shell, NetNewsWire, Signal, Ice Cubes, Mastodon, Bitwarden, Standard Notes, KeePassium or Threema. My search was limited (see Not verified), so this is absence of evidence only.

### Technical and practical barriers

- **Server-side purchase check.** Threema verifies the App Store receipt on its server. This needs a server the app depends on; an offline, local-only app has nothing to gate **(inferred)**.
- **Keys kept out of the repo.** Baby Buddy Companion ships without its telemetry and purchase keys.
- **Assets kept out of the repo or the licence.** Strongbox, OsmAnd, iDOS 3 (see section 5).
- **An Apple developer account and App Review** are needed to publish at all. That did not stop iGBA.

## 5. Licensing the name, icon and screenshots separately from the code

Yes. Projects do it in three ways.

1. **Reserve the trade marks in the README or licence file.**
   - Mastodon: "The Mastodon name and logo are trademarks. If you intend to redistribute a modified version of this app, use a unique name and icon for your app that does not mistakenly imply any official connection with or endorsement by the Mastodon non-profit organisation" ([README](https://github.com/mastodon/mastodon-ios/blob/develop/README.md)). Its [trade mark policy](https://joinmastodon.org/trademark) adds: "the copyright license does not include an implied right or license to use our trade marks."
   - Bitwarden: "No grant of any rights in the trademarks, service marks, or logos of Bitwarden is made" ([LICENSE.txt](https://github.com/bitwarden/clients/blob/main/LICENSE.txt)). Its guidelines say open-source Bitwarden projects "may be copied, modified, distributed or sold ... but they cannot be branded or marketed with Bitwarden trademarks".
   - VideoLAN lists its registered marks and forbids using them on software that is not open source ([legal page](https://www.videolan.org/legal.html)).
2. **Put artwork under a different licence from the code.**
   - OsmAnd: "The code in this repository is covered by GPLv3 (for code) and the artwork is covered by CC-BY-NC-ND 4.0 (for artwork)", with a restriction that publishing apps using its UI/UX to the app stores "must be done with written permission" ([LICENSE](https://github.com/osmandapp/Osmand/blob/master/LICENSE)).
   - iDOS: "All the source code is released under GPLv2 ... All assets, including images and audios, are copyrighted and provided for your personal use only. Do not redistribute without a written permission" ([README](https://github.com/litchie/dospad/blob/master/README.md)).
3. **Leave the assets out of the public repo.** Strongbox omits "images, artwork, build configs, metadata", and says this is why it does not call the repo OSI-compliant ([README](https://github.com/strongbox-password-safe/Strongbox/blob/master/README.md)).

Notes:

- Reserving the name and logo as trade marks is compatible with calling the code open source; Mastodon, Bitwarden and VLC all do it. Restricting copyright in files that the app needs in order to build is what led Strongbox to drop the label.
- Organic Maps holds its "domain names, trademarks, hosting accounts, payment accounts" in a company, separate from the Apache-2.0 code ([LEGAL](https://github.com/organicmaps/organicmaps/blob/master/LEGAL)).
- App Store screenshots and listing text are not normally in the repo, so the code licence does not reach them **(inferred)**.

## What this means for the decision

Facts that constrain the choice, not a recommendation.

1. **While there is one author, all six licences allow the owner to sell the app on the App Store.** The licence choice decides what other people may do, not what the owner may do.
2. **No open-source licence forbids a free clone.** Only source-available terms do, and those cannot be described as open source.
3. **The licences differ in whether a third party may lawfully put the code on the App Store.** MIT, Apache-2.0 and MPL-2.0 clearly allow it. Under the GPL family the FSF's reading is that it conflicts with Apple's terms unless the copyright holder says otherwise, and Apple has removed apps on a holder's complaint. That lever is real but untested in court, and it depends on the owner noticing and complaining.
4. **Under a GPL-family licence, outside code changes the owner's position.** Accepting contributions without a CLA (or an equivalent grant), or including someone else's GPL library, puts the owner's own App Store build in the VLC situation. Under MIT, Apache-2.0 or MPL-2.0 this problem does not arise.
5. **A release is permanent.** Whatever is published under an open-source licence stays available under it. Today, with no licence file, nobody has reuse rights beyond viewing and forking on GitHub.
6. **The name and icon are protected by a different route from the code.** Apple's guideline 4.1(c) and the dispute forms work on brand, and the licences either exclude trade marks or let the owner exclude them. UK registration costs from £205 and covers the UK only.
7. **App Review is not a reliable gate.** It approved iGBA before removing it, and a listing under that name is live again.
8. **The apps that resist free builds best rely on a server or on withheld assets.** A local-only tracker has no server check to lean on; the working examples of paid open-source apps without one (KeePassium, iDOS 3, Dark Reader) accept that people can build their own copy.

## Not verified

- **Search coverage.** I had no dedicated search tool. I fetched pages directly and used one web search engine until it blocked automated queries. Clone reports were looked for through Apple's store search, GitHub issue search and a handful of web searches. "No clone report found" means only that.
- **Ice Cubes and NetNewsWire clones.** I found no evidence either way.
- **The FSF's current position.** The 2010 posts are still online and I found nothing newer, but I did not find a statement dated after 2010 confirming the position against Apple's current terms.
- **Whether Apple's terms have changed in substance since 2010.** I read the current text only, not the 2010 text the FSF analysed.
- **Working Copy.** I found no public source repository among the developer's public GitHub repos and no claim of open source on its site or store page. I did not find an explicit statement that it is closed.
- **Dark Reader for Safari.** I confirmed the extension repo is MIT and the Safari app is paid. I did not check whether the Safari app's own wrapper code is in the public repo.
- **iGBA's return.** Confirmed only that a listing with the same ID, name and seller exists today.
- **"Maby: Baby Tracker & Care".** Same name as the open-source Maby; whether it uses that code is unknown.
- **GBA4iOS's licence.** Taken from the developer's statement as reported by The Verge; I did not open the GBA4iOS repository.
- **Bitwarden and Standard Notes pricing outside the app, and Signal's donation model.** Not read.
- **Blink Shell's pricing history** (paid up front before the subscription) and whether Blink uses a CLA. Not confirmed.
- **Mastodon's CLA text.** I read the README statement that one is required, not the agreement itself.
- **UK unregistered rights (passing off).** I could not find a GOV.UK page to cite, so the note covers registered marks only.
- **GPL-3.0 sections 3 and 6** (anti-circumvention and installation information) against Apple's signing rules. Not analysed.
- **Whether a UK or other court has ruled** on GPL code distributed through the App Store. Not searched.
- **Feeding Time's own dependencies.** Not examined; fact 4 applies if any are GPL-family.

## Sources

Primary: licence texts and stewards

- GPL-2.0: https://www.gnu.org/licenses/old-licenses/gpl-2.0.html
- GPL-3.0: https://www.gnu.org/licenses/gpl-3.0.html
- AGPL-3.0: https://www.gnu.org/licenses/agpl-3.0.html
- GPL FAQ: https://www.gnu.org/licenses/gpl-faq.html
- MPL-2.0: https://www.mozilla.org/en-US/MPL/2.0/
- Apache-2.0: https://www.apache.org/licenses/LICENSE-2.0
- MIT: https://opensource.org/license/mit
- OSI licence list: https://opensource.org/licenses
- Open Source Definition: https://opensource.org/osd
- OSI on source-available licences: https://opensource.org/blog/the-sspl-is-not-an-open-source-license
- Business Source Licence 1.1: https://mariadb.com/bsl11/
- PolyForm licences: https://polyformproject.org/licenses and https://polyformproject.org/about
- Developer Certificate of Origin: https://developercertificate.org/
- Signal CLA: https://signal.org/cla/
- No-licence explainer (GitHub's choosealicense.com): https://choosealicense.com/no-permission/
- GitHub Terms of Service: https://docs.github.com/en/site-policy/github-terms/github-terms-of-service

Primary: Apple

- Apple Media Services terms (US): https://www.apple.com/legal/internet-services/itunes/us/terms.html
- Apple Media Services terms (UK): https://www.apple.com/legal/internet-services/itunes/uk/terms.html
- Apple Developer Program Licence Agreement: https://developer.apple.com/support/terms/apple-developer-program-license-agreement/
- App Review Guidelines: https://developer.apple.com/app-store/review/guidelines/
- Guideline 4.1 reference: https://developer.apple.com/help/app-review/guideline-reference/4-1-prevent-copycat-rejection
- Report an app: https://developer.apple.com/help/app-review/safe-and-trusted-store/report-an-app
- App Store dispute forms: https://www.apple.com/legal/intellectual-property/dispute-forms/app-store/
- UK App Store pages and Apple's lookup service (https://itunes.apple.com/lookup, https://itunes.apple.com/search) for prices, sellers and dates

Primary: FSF and VideoLAN

- FSF, GNU Go enforcement: https://www.fsf.org/news/2010-05-app-store-compliance
- FSF, analysis of the conflict: https://www.fsf.org/blogs/licensing/more-about-the-app-store-gpl-enforcement
- FSF, VLC enforcement: https://www.fsf.org/blogs/licensing/vlc-enforcement
- VideoLAN, engine relicensed to LGPL: https://www.videolan.org/press/lgpl-libvlc.html
- VideoLAN, VLC for iOS 2.0: https://www.videolan.org/press/ios2out.html
- VideoLAN legal page: https://www.videolan.org/legal.html
- VLC for iOS repository: https://github.com/videolan/vlc-ios

Primary: project repositories and sites

- Blink Shell: https://github.com/blinksh/blink and https://blink.sh/
- Mosh App Store waiver: https://github.com/mobile-shell/mosh/blob/master/COPYING.iOS
- iSH licence and waiver: https://github.com/ish-app/ish/blob/master/LICENSE.md and https://github.com/ish-app/ish/blob/master/LICENSE.IOS
- NetNewsWire: https://github.com/Ranchero-Software/NetNewsWire
- Signal: https://github.com/signalapp/Signal-iOS and https://github.com/signalapp/libsignal-protocol-c
- Ice Cubes: https://github.com/Dimillian/IceCubesApp
- Mastodon for iOS: https://github.com/mastodon/mastodon-ios and https://joinmastodon.org/trademark
- Bitwarden: https://github.com/bitwarden/ios, https://github.com/bitwarden/clients/blob/main/LICENSE.txt, https://github.com/bitwarden/server/blob/main/TRADEMARK_GUIDELINES.md, https://contributing.bitwarden.com/contributing/
- Standard Notes: https://github.com/standardnotes/app
- Organic Maps: https://github.com/organicmaps/organicmaps (README, LEGAL, docs/DCO.md)
- CoMaps: https://github.com/comaps/comaps
- Overamped: https://github.com/JosephDuffy/Overamped
- Dark Reader: https://github.com/darkreader/darkreader and https://darkreader.org/safari/
- Working Copy: https://workingcopy.app/
- Threema: https://github.com/threema-ch/threema-ios and https://threema.com/en/open-source
- KeePassium: https://github.com/keepassium/KeePassium and https://keepassium.com/articles/is-keepassium-free/
- Strongbox: https://github.com/strongbox-password-safe/Strongbox
- OsmAnd: https://github.com/osmandapp/Osmand/blob/master/LICENSE and https://github.com/osmandapp/OsmAnd-iOS
- Pocket Casts: https://github.com/Automattic/pocket-casts-ios
- Passepartout: https://github.com/passepartoutvpn/passepartout
- iDOS: https://github.com/litchie/dospad
- Delta: https://github.com/rileytestut/Delta
- Maby: https://github.com/sleepyfran/maby
- Baby Buddy and its iOS companion: https://github.com/babybuddy/babybuddy and https://github.com/kguy18/babybuddyios
- xDrip4iOS: https://github.com/JohanDegraeve/xdripswift

Primary: UK government

- Register a trade mark: https://www.gov.uk/how-to-register-a-trade-mark
- Copyright: https://www.gov.uk/copyright

Secondary (used only where no primary source was available)

- Ars Technica on VLC's removal, 2011: https://arstechnica.com/gadgets/2011/01/vlc-for-ios-vanishes-2-months-after-eruption-of-gpl-dispute/
- The Verge on iGBA, 2024: https://www.theverge.com/2024/4/14/24129981/game-boy-emulator-igba-iphone-ios-app-store-gba4ios-testut-knock-off
- MacRumors on iGBA, 2024: https://www.macrumors.com/2024/04/15/apple-removes-igba-from-app-store/ and https://www.macrumors.com/2024/04/15/apple-further-explains-igba-removal/
