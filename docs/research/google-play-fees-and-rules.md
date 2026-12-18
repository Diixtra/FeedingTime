# What Google Play takes and requires of a paid app (UK seller)

Date read: 18 December 2026. Every source was read on that date unless noted. Figures marked *calculated* are my own sums from the cited rules. Statements marked *inferred* are my reading, not something a source says outright. This is research, not legal or tax advice. Tags like [G1] refer to the Sources list at the end. The Apple column and comparisons use the earlier note `apple-fees-and-rules.md`; licence background is in `open-source-licences.md`.

## Answer in one paragraph

Google Play changed its fees for UK customers on 30 June 2026. A developer earning under 1 million USD a year now pays a 10% service fee, plus a separate 5% billing fee when the sale goes through Google Play's own billing, so a paid app or a one-off in-app unlock costs 15% in total, the same as Apple's Small Business rate. Google collects and pays UK VAT on those sales. On £5.99 the developer receives about £4.24, on £9.99 about £7.08 and on £19.99 about £14.16; all three prices are in use on the UK store. Unlike Apple, Play now lets a UK app link out to the developer's own web checkout, but only for in-app purchases (a paid download must use Play billing), only alongside Play billing, and Google still takes its 10% on a purchase made within 24 hours of the link. The account costs 25 USD once. A new personal account must run a closed test with 12 testers for 14 days before it can publish; an organisation account skips that but needs a D-U-N-S number and a website. Google publishes more about the seller than Apple does: a personal account that earns money shows the person's legal name and full address, and from 1 March 2027 a phone number too. On the same date Google stops being the seller of record in the UK and EEA and the developer becomes the direct seller. Play's rules have no clause aimed at open-source licences and I found no GPL takedown on Play, so the App Store's GPL conflict has no clear Play equivalent, which also means a copyleft licence gives no extra lever against a clone there. An app titled exactly "Feeding Time", a breastfeeding tracker, is already on Google Play; Play titles do not have to be unique.

## Google Play beside Apple's App Store

| Point | Google Play | Apple App Store (from the Apple note) |
|---|---|---|
| Fee under 1 million USD a year, UK customer | 10% service fee + 5% billing fee = 15% on a paid app or an in-app purchase through Play billing; 10% if the customer pays through the developer's own billing or web link [G1][G2][G3] | 15% in the Small Business Program, which must be applied for |
| Fee above that | New installs: 20% + 5%. Installs from before 30 June 2026: 25% + 5%. Subscriptions: 10% + 5% [G1][G2] | 30%; subscriptions 15% after a subscriber's first year |
| Ways to charge once | Paid app, or free app with a one-off non-consumable in-app product [G4][G5] | Paid app, or free app with a non-consumable in-app purchase |
| Switching model later | An app that has ever been free can never be made paid; a new listing is needed [G4][G6] | Not covered in the Apple note |
| Trial | None built in for a paid app or a one-off product. A paid app can be returned within two hours [G7][G8][G9] | None built in for either; Apple documents a £0 "XX-day Trial" purchase |
| Refund window | Two-hour self-service return for a paid app; refund request to Google within 48 hours; after that the developer decides [G7][G8] | Apple may refund, including within 90 days of download |
| Family sharing | A paid app is shareable with up to five family members through Family Library. In-app purchases cannot be shared [G10][G6] | Developer chooses for an in-app purchase; permanent once on |
| Link to a web checkout (UK) | Allowed since 30 June 2026 for in-app purchases, through the billing choice programme; 10% fee still applies; not for the paid download itself [G3][G11] | Not allowed on the UK storefront |
| UK VAT | Google collects and remits on Play-billing sales; the developer does on alternative billing or web links [G12] | Apple collects and remits |
| Enrolment | 25 USD once [G13] | 99 USD (£78.99) every year |
| Extra hurdle for individuals | Closed test: 12 testers for 14 days, then a production-access review [G14] | None |
| Company account | D-U-N-S number, organisation website, phone number [G15] | D-U-N-S number, website and email on the company domain |
| Seller details published | Personal account that earns money: legal name, country, email and full address. Organisation: legal name, address, D-U-N-S number, email, phone [G15][G16][G17] | Legal name of the person or company; address and phone only on EU pages for traders |
| Open-source conflict | No open-source clause in the developer agreement; no GPL removal found [G6][G18] | GPL-family conflict with Apple's usage rules; GNU Go and VLC were removed |

## 1. Money

### Service fee and the small-developer tier

- **The fee was restructured in 2026.** Google announced on 4 March 2026 that it would split its charge into a service fee and a separate billing fee, and it applied the change to customers in the UK, the EEA and the US on 30 June 2026. Australia and Japan followed on 30 September 2026; other markets are scheduled up to 30 September 2027. [G1][G2][G19][G20]
- **Rates for a UK customer today.** [G1][G2]
  - First 1 million USD of annual earnings: 10% service fee on everything (paid app, one-off in-app product, subscription).
  - Above that: 20% on non-recurring sales to "new installs", 25% on non-recurring sales to installs that predate 30 June 2026, 10% on auto-renewing subscriptions. The Apps Experience and Games Level Up programmes take 5 points off the non-recurring rates.
  - Billing fee: 5% in the UK, EEA and US, added "when a user completes a purchase of an in-app digital service or feature using Google Play Billing or for the initial purchase of a paid app or game". It does not apply when the customer pays through the developer's alternative billing or an external web link. [G1][G19]
- **So a small developer's total is 15% through Play billing and 10% otherwise** (*calculated* from the table in [G1]).
- **Markets not yet moved.** The older structure still applies: 15% on the first 1 million USD for developers enrolled in the 15% tier, 30% above it, 15% on subscriptions. [G1]
- **How to qualify.** The 15% tier has needed enrolment since 2021: a payments profile, an "account group" listing every associated developer account, and acceptance of the tier's terms. The rate applies from the date enrolment is completed. Earnings are counted per calendar year across the whole group. [G21] Google's pages for the new structure speak of the "first $1M annual earnings" and, in one place, of "eligible developers" [G2][G3], but do not say whether the same enrolment is the gate (see Not verified).
- **Associated accounts.** An account group must contain "every developer account that you own". A personal account and a company account owned by the same person therefore count together towards the 1 million USD (*inferred* from [G21]). If an app is transferred between accounts in different groups, its earnings for that year count against both. [G21][G22]

### Ways to charge once

- **Paid app.** The developer sets the app as paid in Play Console and enters a price. "Developers charging for app downloads from Google Play must use Google Play's billing system." [G4][G11]
- **Free app with a one-off in-app product.** A non-consumable one-time product is "purchased once" and gives "a permanent benefit"; Google's examples include "premium upgrades". It must use Play billing unless a programme below applies. [G5][G11]
- **The choice is one-way.** "Once your app has been offered free of charge, the app can't be changed to paid. If you want to charge for the app, you need to create a new app with a new package name and set a price." A paid app can be made free. [G4] The agreement says the same: products "initially offered free of charge to users will remain free of charge". [G6]
- **Trials.**
  - Paid app: no trial mechanism appears in the pricing, refund or promotion pages read. The nearest thing is the return window below (*inferred* from absence).
  - One-off product: the purchase options Google documents are buy, rent, pre-order and discount offers. A free trial is not among them. [G9]
  - Promo codes give a free copy of a paid app or in-app product: up to 500 per quarter per app. [G23]
- **Refund windows.**
  - Paid app: "a user has up to two hours to return it for a full refund", once per app. [G7][G24]
  - Paid app or in-app purchase: within 48 hours the customer can ask Google for a refund, which Google may grant "depending on the details of the purchase"; after 48 hours the customer is sent to the developer. [G8]
  - UK and EEA customers: Google "gives refunds for Google Play purchases that are faulty or don't match their description". [G25]
  - Google deducts refunds from the developer's payouts and returns the service fee on a refunded order. A paid app cannot be partly refunded. [G6][G7]

### GBP prices

- **Play has no fixed price tiers in the pages read.** The developer types a price; Play converts it for other countries, adding tax and "locally relevant pricing patterns". [G4] Each currency has a permitted range, but the table that shows it did not load without a browser session (see Not verified). [G26]
- **£5.99, £9.99 and £19.99 are all live prices on the UK store.** Examples, each confirmed on its own listing page: [My Backup Pro](https://play.google.com/store/apps/details?id=com.rerware.android.MyBackupPro&hl=en_GB&gl=GB) at £5.99, [Final Fantasy IX](https://play.google.com/store/apps/details?id=com.square_enix.FFIXww.android_googleplay&hl=en_GB&gl=GB) at £9.99, [iReal Pro](https://play.google.com/store/apps/details?id=com.massimobiolcati.irealb&hl=en_GB&gl=GB) at £19.99. [G27] Other paid prices seen in the same results include £4.59, £4.99, £5.49, £6.99, £7.99 and £12.99, which fits free-form pricing. [G27][G28]

### UK VAT and what the developer receives

- **Google handles UK VAT on Play-billing sales.** "Google is responsible for determining, charging and remitting VAT for all paid apps and in-app purchases of digital content and services by UK customers using Google Play's billing system." [G12]
- **The developer handles it on alternative billing.** "For purchases made by customers in the UK using an alternative billing system, you are the Merchant of Record and are responsible for determining, charging and remitting any VAT due." [G12]
- **VAT on Google's fee.** A UK developer is not charged local VAT on the service fee "but you may need to self-assess VAT". [G12]
- **UK prices include VAT.** The UK is on Google's list of tax-inclusive pricing countries. [G12] The standard rate is 20%. [G29]
- **The fee is taken on the price net of VAT.** The current pages do not spell this out. The developer agreement says the fee is "calculated and charged on the sales price" and is "exclusive of Transaction Taxes". [G6] An archived copy of Google's own VAT page (November 2020) gives the worked rule: developer payout is "Pre-VAT price * 70%", example "£0.83 * 0.7 = £0.58" on a £1 app. [G30] I have applied the same method with today's rates.

*Calculated*: price ÷ 1.2 gives the price net of VAT; the fee is taken on that; Google's rounding may differ by a penny.

| Price paid | VAT (20%) | Net of VAT | Service fee 10% | Billing fee 5% | **Developer receives (15% total)** | For comparison: above 1 million USD, new installs (25% total) |
|---|---|---|---|---|---|---|
| £5.99 | £1.00 | £4.99 | £0.50 | £0.25 | **£4.24** | £3.74 |
| £9.99 | £1.67 | £8.33 | £0.83 | £0.42 | **£7.08** | £6.24 |
| £19.99 | £3.33 | £16.66 | £1.67 | £0.83 | **£14.16** | £12.49 |

- These match Apple's Small Business figures for £5.99 and £19.99 (£4.24 and £14.16 in the Apple note).
- The sums are for UK customers. Other countries have their own tax rules, and outside the markets already moved the older fee structure applies. [G1][G12]
- In many countries Google collects the local tax; in the rest the developer "is responsible for Transaction Taxes on the sale", including working out whether the sale is taxable. [G6][G12]

### Payout timing, thresholds and tax forms

- **Timing.** Orders from a calendar month "get paid out around the 15th of the following month". [G24]
- **Threshold.** Merchants paid in local currency need a balance of 1 USD; those paid by USD bank transfer need 100 USD. [G24] The UK is a supported merchant location with GBP as the default currency and is not on the USD bank-transfer list, so the 1 USD minimum applies (*inferred* from [G31][G32]).
- **Before any payout.** A payments profile, and a verified bank account (a small test deposit or bank documents; "verification can take up to five days"). [G15]
- **Tax form.** Google's page says US merchants submit a W-9 and that "you must submit the Certificate of Foreign Status form (W-8BEN)", completed inside the payments profile. [G33] That the W-8BEN line is addressed to non-US merchants is *inferred* from the form's name; the page read does not label it. Whether a company is given a W-8BEN-E instead was not shown.
- **Negative balance.** If refunds leave the balance negative for 48 hours, Google debits the bank account. [G7]

### Family Library

- **Paid apps are shareable.** Customers can share purchased apps "with up to five family members". Apps bought after 2 July 2016 are eligible; for older purchases the developer chooses. [G10] The developer agreement grants this: users in a family group "may purchase a single copy of the Product (unless otherwise prohibited, as for in-app and subscription Products) and share it". [G6] No opt-out for new paid-app purchases appears in the pages read (*inferred*).
- **In-app purchases are not.** "You can't share in-app purchases and apps downloaded at no charge with your family members." [G10]
- So one paid download can serve up to six people; a one-off in-app unlock serves one account (*calculated* from the above).

### Links to a cheaper web checkout, and the 2025 and 2026 changes

- **The default rule.** Apps "may not lead users to a payment method other than Google Play's billing system", including through the store listing, in-app links, webviews or sign-up flows, unless one of Google's programmes applies. [G11]
- **Billing choice programme, UK from 30 June 2026.** A developer may "integrate your own billing system or guide users to your website for purchases using external web links". Conditions: [G3]
  - The customer must be offered "a choice of Google Play Billing alongside" the alternative.
  - It covers "digital content and services, such as in-app purchases and subscriptions". A paid download is outside it, because app downloads must use Play billing. [G3][G11]
  - The developer must integrate Google's billing choice APIs, report every transaction within 24 hours, provide customer support and a refund route, and meet the card-industry security standard if handling card data.
  - Google's service fee still applies: 10% on the first 1 million USD for a purchase "completed within 24 hours of following an external web link", and the same 10% for alternative billing inside the app. The 5% billing fee does not apply.
  - Eligibility is "an app or game on the mobile or tablet form factors in available markets". The page does not require a business registration. The older user choice billing pilot and the EEA external offers programme both say "Developer must be registered as a business". [G3][G34][G35]
  - Nothing in the page read fixes the web price, so a lower web price is not ruled out (*inferred* from absence).
- **What the developer keeps on a web sale** was not calculated: the developer becomes the seller for VAT, pays a card processor, and the page does not say whether Google's 10% is taken before or after VAT. [G3][G12]
- **United Kingdom, regulator.**
  - The CMA designated Google with strategic market status in its mobile platform on 22 October 2025. [G36]
  - On 10 February 2026 the CMA announced commitments from Google on app review, app ranking and use of data; final commitments were published on 1 April 2026, and a first update report on 15 December 2026. These concern process, not fees. [G36]
  - On 30 June 2026 the CMA consulted on a proposed steering conduct requirement for Google, to let developers steer users out of the app "to complete transactions on fair and reasonable terms". The consultation closed on 28 July 2026; responses were published on 14 August 2026. When read, the consultation page said "We are analysing your feedback" and the case page (last updated 15 December 2026) listed no final decision. [G36][G37]
  - Google's own programme already allows steering in the UK; the CMA requirement, if made, would be a legal floor on its terms (*inferred*).
- **European Economic Area.** The same fee structure applies from 30 June 2026. The EEA also has an external offers programme (links to offers and to app downloads) and an option to drop Play billing entirely, both introduced for the Digital Markets Act. [G1][G35][G38]
- **United States.** Separate alternative billing and external content link programmes exist; Google says there are "no changes to the US programmes at this time". [G3]
- **1 March 2027: Google stops being the seller of record in the UK and EEA.** "Effective from 1 March 2027, Google Play will transition to a marketplace model in the European Economic Area (EEA), the United Kingdom (UK)" and the listed territories; "you (the developer) will be the Merchant of Record and direct seller". [G39] What this changes for VAT is not stated on Google's tax page. HMRC's guidance makes a platform responsible for VAT where it "sets the general terms and conditions, authorises payment or handles delivery or download", which suggests Google would go on accounting for UK VAT on Play-billing sales (*inferred*; see Not verified). [G40]

## 2. The account

### Personal or organisation

| | Personal account | Organisation account |
|---|---|---|
| Fee | 25 USD, once [G13] | The same [G13] |
| Who it is for | "Personal use – for example, if you're a student, hobbyist or amateur developer". It "can earn money on Google Play" [G41] | "Commercial, industrial, professional or governmental activities". Required for financial apps, "health apps, such as medical apps and human subjects research apps", VPN apps and government apps [G41][G42] |
| Must provide | Developer name, legal name, legal address, contact email and phone, a public developer email, trader status [G15] | Developer name, D-U-N-S number, organisation name, address, phone number and website, a contact person, public developer email and phone, trader status [G15] |
| Identity documents (UK) | Government photo ID (driving licence, passport or permanent residence card) and a proof-of-address document such as a utility bill; they must match the payments profile exactly [G43][G44] | ID for the account owner or representative, plus an official organisation document "such as a certificate of incorporation or a VAT registration certificate" [G43][G44] |
| D-U-N-S number | Not needed | Needed. Free from Dun & Bradstreet; "this process can take up to 30 days". The payments profile must match the Dun & Bradstreet record exactly [G15] |
| Website | Optional | Required, and verified through Google Search Console [G15][G45] |
| Testing before production | Closed test with at least 12 testers opted in continuously for 14 days, then an application for production access [G14] | Not required (the rule is for "personal accounts only") [G13] |
| Device check | Must verify access to an Android device with the Play Console mobile app [G13] | Not mentioned |
| Age | 18 or over [G13] | 18 or over [G13] |

### How long it takes

- **Testing rule.** It applies to personal accounts created after 13 November 2023. At least 12 testers must have been opted in for the 14 days before applying. The application asks about recruitment, feedback and readiness. Review "usually takes seven days or less, but can occasionally take longer". [G14]
- **Minimum for a new personal account:** about three weeks from the start of the closed test to production access (*calculated*: 14 days plus up to 7), before normal app review.
- **App review.** For "certain developer accounts" Google takes "up to seven days or longer in exceptional cases". [G46]
- **Identity verification.** No timescale is published in the pages read. Bank verification takes up to five days. [G15]
- **Organisation.** Up to 30 days for a D-U-N-S number if the company has none. [G15]

### What Google publishes about a developer who earns money

- **Developer name.** Any name the developer chooses; it "can be different from your legal name" and can be changed at any time. [G15]
- **Personal account.** "Google displays your legal name, your country (based on your legal address) and your developer email address on Google Play. If you monetise on Google Play, Google displays your full address." [G15] The reason given: "merchant accounts (developer accounts with apps that monetise via paid apps or in-app purchases) must show their full address on Google Play", taken from the payments profile. [G16]
- **Organisation account.** "Google displays your legal name, D-U-N-S number, legal address, developer email address and developer phone number." [G15]
- **Trader status.** Every developer must declare whether they are a trader under EEA and UK law: new accounts at creation, existing ones by 1 February 2027. Signs of being a trader include receiving payment for apps "on a regular or commercial basis". A trader on a personal account "must provide a contact phone number to be displayed on Google Play. Be aware that your address will also be publicly displayed." Traders must also link a Terms of Service for each app. [G17]
- **From 1 March 2027.** "Users everywhere will see" a trader's contact details ("if you have an individual account and are a trader, a phone number and address will now be displayed"), D-U-N-S number and terms link. Users in the EEA and UK will also see the developer's name "replace Google in the 'Offered by' field". [G17]
- **Non-traders.** Customers in the EEA and UK are told consumer-protection rights do not apply; falsely claiming not to be a trader "may result in global removal". [G17]
- A separate store-listing contact email is required for every app; a phone number and website there are optional. [G16]

### Moving later

- **Personal to organisation.** Google supports changing an account "from individual to organisation" by "creating a new payment profile of the correct type, verifying it and then linking it to your Play Console account". The reverse is not supported. No timescale is given. [G47]
- **Transferring the app.** An app can be moved to another developer account; it keeps "users, download statistics, ratings and reviews, content ratings and store listing information". Both accounts must be active and compliant, the target needs a payments profile for a paid app, and financial reports do not move. A new target account costs another 25 USD; Google can refund the old account's fee if it is closed. [G22]

## 3. Policy for this kind of app

### Data safety form when nothing is collected

- **The form is mandatory.** "Even developers with apps that do not collect any user data must complete this form and provide a link to their privacy policy." Only apps solely on the internal testing track are exempt. [G48]
- **"Collect" means off the device.** "User data accessed by your app that is only processed locally on the user's device and not sent off-device does not need to be disclosed." End-to-end encrypted data the developer cannot read also need not be disclosed. [G48]
- **Purchases.** If Play billing collects the payment details directly from the user, the developer does not declare that data, but should "consider whether your app collects other financial information, like purchase history". [G48]
- **Third-party code counts.** The declaration covers "any third-party libraries or SDKs". [G48]
- A local-only app can therefore declare no data collected and no data shared, and the listing says so (*inferred* from the above). A privacy policy on a public, non-PDF URL is still needed. [G48][G49]

### Health content and services, and the health apps declaration

- **Every app completes the health apps declaration**, including those with no health features, which certify that. [G50]
- **Features to tick.** The list includes "Sleep management", "Nutrition and weight management" and, under Medical, "Medication and treatment management" ("managing medication schedules... medication reminders"). No entry names baby or child-care tracking. [G50] Which entries fit a baby tracker is a judgement; a medicine log with reminders reads closest to the medication entry (*inferred*).
- **Disclaimer.** Health and medical apps that are not regulated devices "must include a clear disclaimer in their app description indicating that the app is 'not a medical device and does not diagnose, treat, cure or prevent any medical condition'", and "must also remind users to consult a healthcare professional". [G49]
- **Privacy policy.** Required in Play Console and inside the app. [G49]
- **Medical device declaration.** Only apps "regulated because they are a medical device" declare as such and may be asked for proof of approval; extra disclosures apply in the EEA and Northern Ireland. [G49][G50] The earlier UK-law note concluded a record-and-display tracker is not a device.
- **Account type.** Google requires an organisation account for "health apps, such as medical apps and human subjects research apps". Its definition of medical apps centres on healthcare providers, disease management, symptom checkers and regulated software; "health and fitness apps" (fitness, nutrition and sleep trackers) are described separately. [G41][G42][G51] Whether declaring a Medical-group feature such as medication management makes an app a "medical app" for this rule is not stated (see Not verified).

### Families policy and target audience

- **Target audience must be declared** before publishing. [G52][G53]
- **The Families policy applies when children are in the target audience.** "Any apps that have at least one target audience age group that includes children must comply with Google Play's Families Policy Requirements." [G53]
- **An app for parents is not designed for children.** Play Console's own summary separates "designed primarily for children under 13" from "not designed for children". Selecting adult-only age groups keeps the app outside the Families requirements (*inferred* from [G52][G53]).
- **Presentation matters.** "If you choose to include imagery and terminology in your app that could be considered as targeting children, this may impact Google Play's assessment of your declared target audience." [G52] A baby-themed icon or cartoon style could invite that question (*inferred*).

### Minimum functionality and webviews

- **Limited functionality.** Play does not allow apps "that only have limited functionality and content", such as "static" apps "without app-specific functionalities". [G54]
- **Webviews.** The rule is against apps "whose primary purpose is to... provide a web view of a website without permission from the website owner or administrator". [G55] A developer wrapping their own web app has that permission, and a working tracker is not static, so neither rule blocks a wrapped build on its face (*inferred*).
- F-Droid has its own line: an app that wraps a website "should provide native features and enhancements". [G56]

### Target API level

- From 31 August 2026, "new apps and app updates must target Android 16 (API level 36) or higher". Existing apps must target API level 35 or higher to stay visible to new users on newer Android versions. [G57][G58]
- The requirement moves up roughly once a year, so a published app needs at least a yearly update to keep reaching new users (*inferred* from the pattern in [G57]).

## 4. Open source on Play

### Do the licences conflict with Play's terms?

- **The developer agreement has no open-source clause.** Apple's agreement has specific terms on free and open-source software and lets Apple stop distribution over a licensing conflict (see the licences note). Google's Developer Distribution Agreement (effective 15 September 2025) contains nothing equivalent. It says Google "obtains no right, title, or interest" in the product beyond a non-exclusive licence to distribute it. [G6]
- **The developer's own licence is allowed.** "You may include a separate end user licence agreement ('EULA') in Your Product that will govern the user's rights to the Product", though the agreement prevails where they conflict. [G6]
- **Play's terms for customers do contain restrictions.** Content is licensed "for your personal, non-commercial use only", and users may not "redistribute... modify, sublicense, transfer" content "except as specifically permitted". The same terms add: "Your use of apps and games may be governed by the additional terms and conditions of the end user license agreement between you and the Provider." [G18]
- **Is that the App Store conflict again?** Not established. The Free Software Foundation's 2010 analysis is about Apple's terms and does not mention Google or Android. [G59] I found no case of an app removed from Google Play because of a GPL conflict with Play's terms. GPL apps with many outside contributors are on Play: VLC for Android ships a GPL version 2 licence file and is published on Play, while the same project had to add the MPL for the App Store. [G60][G61] F-Droid's guidance to authors treats GPL apps on Play as normal and tells them to demand removal of clones that break the GPL. [G62]
- **By licence** (*inferred* from the above and the licence texts cited in the licences note):
  - MIT, Apache-2.0, MPL-2.0: no conflict, as on the App Store.
  - GPL-2.0, GPL-3.0, AGPL-3.0: no recorded conflict on Play. A copyright holder could try the "further restrictions" argument against Play's customer terms, but no source read shows it has succeeded or been tried.
  - A sole copyright holder is not bound by their own licence on either store.

### Could someone else list the app, on F-Droid or on Play?

- **Yes, the licence allows it.** Every open-source licence permits redistribution, free or paid (see the licences note). On Play there is no App-Store-style lever for the owner of GPL code: a third party who follows the GPL may publish a build (*inferred* from the absence of a conflict above).
- **F-Droid's requirements.** [G56]
  - The app must be free software under a recognised licence, built by F-Droid from public source with a free toolchain.
  - Proprietary libraries are barred: "Google Play Services and Firebase and Crashlytics and proprietary ad/tracking SDKs are strictly forbidden". Developers "must implement either a FLOSS alternative or a build flavour that does not require these dependencies".
  - Forks "need to obtain a fresh Android ID" and "must receive corresponding name, icon and string changes".
  - Apps "must not infringe third party rights, including... trade marks".
  - The app should be maintained, useful, and in public development for six months (with exceptions).
- **Proprietary billing libraries.** The policy does not name Google's Play Billing Library. As a proprietary Google library it falls under the same bar (*inferred*), and the examples below all ship a separate F-Droid build without it.
- **Consent.** "As a best practice our packaging team usually makes sure we have consent from upstream developers" before adding an app, and removes an app on the developer's request. This is practice, not a licence right. [G62]
- **An F-Droid build would be free of charge.** F-Droid has no payment system; it shows donation links. [G62]

### How paid open-source Android apps handle it

Prices are the UK Google Play price on the date read. Licences are as shown on each app's F-Droid page.

| App | Licence | Google Play (UK) | F-Droid | Notes |
|---|---|---|---|---|
| [DAVx⁵](https://play.google.com/store/apps/details?id=at.bitfire.davdroid&hl=en_GB&gl=GB) | GPL-3.0 | Paid, £4.99 | [Free](https://f-droid.org/en/packages/at.bitfire.davdroid/), version suffixed "-ose" | The maker says: "you can download the app on F-Droid. It is always possible to compile the app yourself and use it for free." [G63] |
| [ICSx⁵](https://play.google.com/store/apps/details?id=at.bitfire.icsdroid&hl=en_GB&gl=GB) | GPL-3.0 | Paid, £1.79 | [Free](https://f-droid.org/en/packages/at.bitfire.icsdroid/) | Same publisher and approach |
| [OpenTracks](https://play.google.com/store/apps/details?id=de.dennisguse.opentracks.playstore&hl=en_GB&gl=GB) | Apache-2.0 | Paid, £4.59 | [Free](https://f-droid.org/en/packages/de.dennisguse.opentracks/) | README lists the F-Droid build as "Free" beside the Play listing and a donation link [G64] |
| [OsmAnd+](https://play.google.com/store/apps/details?id=net.osmand.plus&hl=en_GB&gl=GB) | GPL-3.0 (code) | Paid, £59.99 | [Free as "OsmAnd~"](https://f-droid.org/en/packages/net.osmand.plus/), flagged for non-free assets | Artwork is under a separate non-commercial licence and store publication of its interface needs written permission (licences note) |
| [Threema](https://play.google.com/store/apps/details?id=ch.threema.app&hl=en_GB&gl=GB) | AGPL-3.0 | Paid, £5.49 | ["Threema Libre"](https://f-droid.org/en/packages/ch.threema.app.libre/), flagged as tied to one network service | F-Droid's flag says the app depends on one company's service. The licences note records that Threema's server checks for proof of purchase on iPhone; the Android behaviour was not checked |
| [Conversations](https://play.google.com/store/apps/details?id=eu.siacs.conversations&hl=en_GB&gl=GB) | GPL-3.0 | Free when read (price 0) | [Free](https://f-droid.org/en/packages/eu.siacs.conversations/), version suffixed "+free" | README documents feature differences between the two builds [G65] |
| [Tasks.org](https://play.google.com/store/apps/details?id=org.tasks&hl=en_GB&gl=GB) | GPL-3.0 | Free download | [Free](https://f-droid.org/en/packages/org.tasks/) | Publishes separate "googleplay" and "fdroid" builds [G66] |

Sources for the table: [G28] for Play prices and [G67] for F-Droid listings.

- **The pattern.** The copyright holder sells on Play and lets F-Droid carry a free build, or ties the app to a service it runs. None of the examples tries to stop the free build.
- **What an offline app has to gate.** Tying the paid version to a service needs a server. A local-only app has nothing equivalent (*inferred*, as in the licences note).
- I did not find a paid, open-source baby tracker on Google Play (search limits in Not verified).

### Impersonation, copycats and trade mark complaints

- **Impersonation.** "We don't allow apps that mislead users by impersonating someone else (for example, another developer, company or entity) or another app." Listed violations include "app titles and icons that are so similar to those of existing products or services that users may be misled". [G68]
- **Repetitive content.** The spam policy bars "copying content from other apps without adding any original content or value". [G55]
- **Intellectual property.** Play bars apps that infringe "trademark, copyright, patent, trade secret and other proprietary rights". [G69]
- **Copyright route.** Google "will respond to clear notices of alleged copyright infringement" through its copyright procedure. [G69] A clone that follows the open-source licence is licensed, so this bites only when the licence terms are broken (*inferred*).
- **Trade mark route.** "If you are a trademark owner... we encourage you to get in touch with the developer directly... If you are unable to reach a resolution with the developer, please submit a trademark complaint through this form." Play defines infringement as use "likely to cause confusion as to the source". [G69] The form itself could not be read without a browser session, so whether an unregistered mark qualifies is not known.
- These tools protect the name, icon and listing, not the code (*inferred*, matching the App Store position in the licences note).

## 5. The name

### Apps already on Google Play

UK store, searched on the date read. [G70][G71]

| App title | Developer | Category | Price | Signals | How close |
|---|---|---|---|---|---|
| [Feeding Time](https://play.google.com/store/apps/details?id=com.matrixdesign.ultimo_mama&hl=en_GB&gl=GB) | PSYMATRIX DESIGN AGENCY | Parenting | Free | 100+ downloads, no rating shown, updated 22 August 2026 | Exact title. Description: "Control your baby's breastfeeding with ease." Same product space |
| [Baby Tracker: Feeding Timer](https://play.google.com/store/apps/details?id=com.vincent.babytracker&hl=en_GB&gl=GB) | Vincent Store | Parenting | Free | 100+ downloads, updated 26 November 2026 | "Feeding Timer" in the title; breastfeeding, nappy, sleep and pump log |
| [Baby Feed Timer, Breastfeeding](https://play.google.com/store/apps/details?id=com.fehnerssoftware.babyfeedtimer&hl=en_GB&gl=GB) | Fehners Software Ltd. | Parenting | Free | 2,474 ratings, 4.8 average, updated 6 November 2026 | Not confusingly close; the established "Feed Timer" name, also on the App Store |
| [Alpi's Feeding Time](https://play.google.com/store/apps/details?id=com.alpigame.feedingtime&hl=en_GB&gl=GB) | Essabilisim | Casual game | Free | 1+ downloads, updated 8 November 2026 | Contains the phrase; children's game |
| [Time2Feed Mobile](https://play.google.com/store/apps/details?id=de.time2feed.time2feed_flutter&hl=en_GB&gl=GB) | Lars Meynberg | Tools | £0.99 | 10+ downloads, updated 18 November 2026 | Reversed wording; pet and reptile feeding |

- **The exact title is taken by a small breastfeeding tracker.** Its package name, `com.matrixdesign.ultimo_mama`, does not use the phrase. [G71]
- **The App Store competitor was not found on Play.** Searches for "feeding time cosy baby diary" returned no matching title, and no Play listing exists under the package name that matches its App Store bundle ID. A different package name would not be caught by that check. [G70][G71]
- "Milkyway: Breastfeeding Timer" and several "Baby Tracker" titles also appear in the same searches. [G70]

### Play's rules on titles

- **Length.** "Your app title must be 30 characters or fewer." [G72][G73] "Feeding Time" is 12.
- **Style.** No emojis, emoticons or repeated special characters; no ALL CAPS unless it is the brand; nothing indicating ranking, price or promotion (such as "No.1" or "free for limited time only"). [G72]
- **Uniqueness.** Only the package name must be unique: "Package names for app files are unique and permanent". [G73] No title-uniqueness rule appears in the pages read, and identical titles coexist: four different developers publish "Scientific Calculator Pro" and two publish "Baby Tracker". [G70] So Play would accept a second "Feeding Time" (*inferred*), unlike App Store Connect, which allows a name once per language.
- **Limits on a similar title** come from the impersonation and trade mark policies in section 4, not from a registry of names.
- **Developer name.** Chosen freely and changeable, but covered by the same metadata and impersonation rules. [G15][G72][G68]

## What this means for the decisions

These are the facts that limit the choices. They are not a recommendation.

**Price and model**
- Play's cut for a small developer is 15% on a paid app or a Play-billed unlock: the same as Apple's Small Business rate. UK receipts (*calculated*): £4.24 from £5.99, £7.08 from £9.99, £14.16 from £19.99.
- The 25 USD fee is paid once. Apple's £78.99 recurs yearly.
- Free-or-paid is a one-way door on Play: a listing that has ever been free cannot become paid. A free listing can still add an in-app unlock.
- Neither one-off model has a built-in trial. A paid app has a two-hour return and a 48-hour refund request window.
- Family Library favours the paid-app model for families (one purchase, up to six people) and does not cover an in-app unlock. Apple is the reverse: the unlock can be shared if the developer turns it on.
- A cheaper web checkout is possible for UK Play customers only with the free-plus-unlock model, only beside Play billing, and with Google's 10% still due inside 24 hours of the link. It also makes the developer the seller for VAT and needs API integration. Apple allows none of this in the UK.
- Offering the same price on both stores yields the same receipts on both at these three prices.

**Seller**
- A personal account that charges money shows the person's legal name and full address on the listing. From 1 March 2027 a trader's phone number is shown too, to users everywhere. Apple shows a legal name, and an address only on EU pages.
- An organisation account shows the company's legal name, address, D-U-N-S number, email and phone, and needs a verified website.
- The developer name shown as the headline can be a brand on either account type.
- A new personal account cannot publish until 12 testers have stayed opted in for 14 days and Google has approved production access; an organisation account can.
- Google requires an organisation account for "health apps, such as medical apps". Whether a baby tracker with a medicine log falls inside that is unresolved.
- Selling to UK or EEA customers for money points to trader status, which must be declared at account creation.
- A personal account can later be changed to an organisation one, or the app transferred; both keep the listing.
- A personal account and a company account owned by the same person count together for the 1 million USD tier.

**Licence and clones**
- On Play no licence creates a store conflict, so the licence choice is not constrained by Play the way GPL-family licences are by the App Store.
- For the same reason a copyleft licence gives the owner no store lever against a Play clone. What remains is the licence's own conditions (source and notices), Play's impersonation, repetitive-content and trade mark policies, and control of the name and icon.
- A free F-Droid build by someone else is lawful under any open-source licence. F-Droid forces a fork onto a new ID, name and icon, bars proprietary libraries, and by custom asks the upstream developer first.
- Real paid open-source Android apps accept a free F-Droid build alongside a paid Play listing at £1.79 to £5.49 (OsmAnd+ at £59.99 is the outlier).
- The exact title "Feeding Time" is already used on Play by a small breastfeeding tracker. Play would not block a second one, and would not stop a third.

**Launch countries**
- The fee and VAT sums here are for UK customers. The EEA and US share the new fee structure; Australia and Japan joined on 30 September 2026; elsewhere the older 15% tier applies until the rollout reaches them.
- Google collects local tax in many countries but not all; where it does not, the developer is responsible for it.
- From 1 March 2027 the developer is the direct seller to UK and EEA customers, and trader details are displayed.
- The medical-device disclosure duties on Play apply in the EEA and Northern Ireland only to regulated devices.

## Not verified

- **Whether the 10% "first $1M" rate needs enrolment** in the account-group scheme that gated the 15% tier, or applies automatically. Google's new pages do not say.
- **The permitted GBP price range and whether any price endings are refused.** The price-range table did not load without a browser session. £5.99, £9.99 and £19.99 were confirmed only by live examples.
- **The fee base to the penny.** That the fee is taken on the price net of VAT rests on the agreement's wording and an archived 2020 Google page; current pages give no worked example. Whether the 5% billing fee uses the same base is assumed.
- **What a developer keeps on a UK web-link sale**: the base for Google's 10%, and the VAT position of a seller under the registration threshold. This needs an accountant.
- **VAT after 1 March 2027.** Google's tax page still describes Google as the merchant of record for the UK and says nothing about the change. That HMRC's platform rule keeps VAT with Google is inferred.
- **Other effects of the marketplace model** (refund handling, contract terms, receipts) were not found.
- **Which US tax form a UK company gets** (W-8BEN or W-8BEN-E), and whether it differs by account type.
- **Whether selling on a website without any in-app link** (the app simply recognising a web purchase) is allowed outside the billing choice programme. The payments policy FAQ was not read in full.
- **Free trials on Play subscriptions** were not read, since the ticket is about one-off pricing.
- **How long identity verification takes** for either account type. Google publishes no figure in the pages read. Community reports were not checked.
- **Whether an organisation account is compulsory for a baby tracker** that declares medication reminders in the health form. The rule names "medical apps"; Google's definition does not obviously cover a parent's log.
- **Which health-declaration boxes a baby tracker should tick.** No entry names it.
- **Whether a company formed by a solo developer passes organisation verification easily** (website checks, matching D-U-N-S records). Only the written requirements were read.
- **How the personal-to-organisation change works in practice**, how long it takes, and what happens to the published address during it.
- **Whether any GPL-based removal from Google Play has ever happened.** I found none, but did not search case law, mailing lists or press archives systematically. No statement from the Free Software Foundation on Google Play was found.
- **Whether F-Droid treats Google's Play Billing Library as forbidden** is inferred from its general bar on proprietary libraries and from how the example apps ship; the policy does not name it.
- **The trade mark complaint form's requirements**, including whether an unregistered mark is accepted.
- **Open-source baby trackers on Android.** F-Droid's search did not load, and Play has no licence filter.
- **Completeness of the name search.** Play's web search returns about 30 apps per query and varies by country; eight name queries were run on the UK store only. Titles in other languages and other countries' stores were not checked.
- **Whether "Feeding Time" (the existing Play app) is related to the App Store's "Feeding Time: Cosy Baby Diary".** The developer names differ; nothing more was checked.
- **Download and rating counts** are as shown on the listing pages on the date read.

## Sources

Primary sources unless marked secondary. All read 18 December 2026.

- [G1] Google Play Console Help, "Service fees". https://support.google.com/googleplay/android-developer/answer/112622?hl=en-GB
- [G2] Google Play Console Help, "Understanding Google Play's lower service fees". https://support.google.com/googleplay/android-developer/answer/16954621?hl=en-GB
- [G3] Google Play Console Help, "Enrolling in the billing choice programme". https://support.google.com/googleplay/android-developer/answer/17161464?hl=en-GB
- [G4] Google Play Console Help, "Set up your app's prices". https://support.google.com/googleplay/android-developer/answer/6334373?hl=en-GB
- [G5] Android Developers, "One-time products" (last updated 8 December 2026). https://developer.android.com/google/play/billing/one-time-products
- [G6] Google Play Developer Distribution Agreement, effective 15 September 2025 (sections 3.3 to 3.9, 4.4, 5.3, 6, 8). https://play.google.com/about/developer-distribution-agreement.html
- [G7] Google Play Console Help, "Manage your app's orders and issue refunds". https://support.google.com/googleplay/android-developer/answer/2741495?hl=en-GB
- [G8] Google Play Help, "Apps, games and in-app purchases (including subscriptions) refund policies". https://support.google.com/googleplay/answer/15574908?hl=en-GB
- [G9] Android Developers, "Multiple purchase options and offers for one-time products". https://developer.android.com/google/play/billing/one-time-product-multi-purchase-options-offers
- [G10] Google Play Help, "Use Google Play Family Library". https://support.google.com/googleplay/answer/7007852?hl=en-GB
- [G11] Google Play Developer Policy, "Payments". https://support.google.com/googleplay/android-developer/answer/9858738?hl=en-GB
- [G12] Google Play Console Help, "Tax rates and Value Added Tax (VAT)" (United Kingdom section). https://support.google.com/googleplay/android-developer/answer/138000?hl=en-GB
- [G13] Google Play Console Help, "Get started with Play Console". https://support.google.com/googleplay/android-developer/answer/6112435?hl=en-GB
- [G14] Google Play Console Help, "App testing requirements for new personal developer accounts". https://support.google.com/googleplay/android-developer/answer/14151465?hl=en-GB
- [G15] Google Play Console Help, "Required information to create a Play Console developer account". https://support.google.com/googleplay/android-developer/answer/13628312?hl=en-GB
- [G16] Google Play Console Help, "View and manage your developer account information". https://support.google.com/googleplay/android-developer/answer/13634081?hl=en-GB
- [G17] Google Play Console Help, "Trader status declaration". https://support.google.com/googleplay/android-developer/answer/17594752?hl=en-GB
- [G18] Google Play Terms of Service (UK), dated 15 September 2025. https://play.google.com/intl/en-GB_uk/about/play-terms/index.html
- [G19] Android Developers Blog, "Expanded billing choice and lower fees on Google Play", 24 June 2026. https://android-developers.googleblog.com/2026/06/play-expanded-billing.html
- [G20] Android Developers Blog, "A new era for choice and openness", 4 March 2026. https://android-developers.googleblog.com/2026/03/a-new-era-for-choice-and-openness.html
- [G21] Google Play Console Help, "Changes to Google Play's service fee in 2021" (15% tier enrolment and account groups). https://support.google.com/googleplay/android-developer/answer/10632485?hl=en-GB
- [G22] Google Play Console Help, "Transfer apps to a different developer account". https://support.google.com/googleplay/android-developer/answer/6230247?hl=en-GB
- [G23] Google Play Console Help, "Create promotions" (promo codes). https://support.google.com/googleplay/android-developer/answer/6321495?hl=en-GB
- [G24] Google Play Console Help, "Order processing and payouts". https://support.google.com/googleplay/android-developer/answer/137997?hl=en-GB
- [G25] Google Play Help, "Learn about Google Play refund policies in EEA countries and the UK". https://support.google.com/googleplay/answer/7659581?hl=en-GB
- [G26] Google Play Console Help, "Supported locations for distribution to Google Play users" (price-range table did not load). https://support.google.com/googleplay/android-developer/answer/10532353?hl=en-GB
- [G27] Google Play UK search results showing paid prices, for example https://play.google.com/store/search?q=final%20fantasy&c=apps&hl=en_GB&gl=GB and https://play.google.com/store/search?q=pro%20paid%20app&c=apps&hl=en_GB&gl=GB, and the three listing pages linked in section 1.
- [G28] Google Play UK listing pages for the example apps (price read from each page's structured data): DAVx⁵, ICSx⁵, OpenTracks, OsmAnd+, Threema, Conversations, Tasks.org; links are in the table in section 4.
- [G29] UK Government, "VAT rates". https://www.gov.uk/vat-rates
- [G30] Archived copy (11 November 2020) of Google's "Tax rates and Value Added Tax (VAT)" page, with the payout worked example. https://web.archive.org/web/20201111192457/https://support.google.com/googleplay/android-developer/answer/138000?hl=en-GB
- [G31] Google Play Console Help, "Supported locations for developer and merchant registration". https://support.google.com/googleplay/android-developer/answer/9306917?hl=en-GB
- [G32] Google Play Console Help, "Bank transfer payouts". https://support.google.com/googleplay/android-developer/answer/2700656?hl=en-GB
- [G33] Google Play Console Help, "Enter merchant tax information". https://support.google.com/googleplay/android-developer/answer/7163598?hl=en-GB
- [G34] Google Play Console Help, "Enrolling in the user choice billing pilot". https://support.google.com/googleplay/android-developer/answer/12570971?hl=en-GB
- [G35] Google Play Console Help, "Enrol your app in the external offers programme" (EEA). https://support.google.com/googleplay/android-developer/answer/14372887?hl=en-GB
- [G36] CMA, "Google's mobile platform" case page (last updated 15 December 2026). https://www.gov.uk/cma-cases/googles-mobile-platform
- [G37] CMA, "Proposed steering conduct requirement for Google's mobile platform" (consultation, closed 28 July 2026). https://connect.cma.gov.uk/consultations/proposed-steering-cr-google/ and https://www.gov.uk/government/consultations/proposed-steering-conduct-requirement-for-googles-mobile-platform
- [G38] Google Play Console Help, "Offering an alternative billing system for users in the European Economic Area (EEA)" and "Understanding user choice billing on Google Play". https://support.google.com/googleplay/android-developer/answer/12348241?hl=en-GB and https://support.google.com/googleplay/android-developer/answer/13821247?hl=en-GB
- [G39] Google Play Console Help, "Merchant of Record". https://support.google.com/googleplay/android-developer/answer/7645364?hl=en-GB
- [G40] HMRC, "VAT rules for supplies of digital services to consumers". https://www.gov.uk/guidance/the-vat-rules-if-you-supply-digital-services-to-private-consumers
- [G41] Google Play Console Help, "Choose a developer account type". https://support.google.com/googleplay/android-developer/answer/13634885?hl=en-GB
- [G42] Google Play Developer Policy, "Play Console requirements". https://support.google.com/googleplay/android-developer/answer/10788890?hl=en-GB
- [G43] Google Play Console Help, "Verify your developer identity information". https://support.google.com/googleplay/android-developer/answer/10841920?hl=en-GB
- [G44] Google Play Console Help, "Google Play developer verification: Required documents by country and region" (United Kingdom section). https://support.google.com/googleplay/android-developer/answer/15633622?hl=en-GB
- [G45] Google Play Console Help, "Verify your website". https://support.google.com/googleplay/android-developer/answer/13205715?hl=en-GB
- [G46] Google Play Console Help, "Publish your app". https://support.google.com/googleplay/android-developer/answer/9859751?hl=en-GB
- [G47] Google Play Console Help, "Keeping your developer account information up to date" (section "Changing your developer account type"). https://support.google.com/googleplay/android-developer/answer/13634888?hl=en-GB
- [G48] Google Play Console Help, "Provide information for Google Play's Data safety section". https://support.google.com/googleplay/android-developer/answer/10787469?hl=en-GB
- [G49] Google Play Developer Policy, "Health Content and Services". https://support.google.com/googleplay/android-developer/answer/16679511?hl=en-GB
- [G50] Google Play Console Help, "Provide information for the health apps declaration form". https://support.google.com/googleplay/android-developer/answer/14738291?hl=en-GB
- [G51] Google Play Console Help, "Health app categories and additional information". https://support.google.com/googleplay/android-developer/answer/13996367?hl=en-GB
- [G52] Google Play Developer Policy, "Google Play Families policies". https://support.google.com/googleplay/android-developer/answer/9893335?hl=en-GB
- [G53] Google Play Console Help, "Manage target audience and app content settings". https://support.google.com/googleplay/android-developer/answer/9867159?hl=en-GB
- [G54] Google Play Developer Policy, "Functionality, content and user experience". https://support.google.com/googleplay/android-developer/answer/9898783?hl=en-GB
- [G55] Google Play Developer Policy, "Spam" (web views and affiliate spam; repetitive content). https://support.google.com/googleplay/android-developer/answer/9899034?hl=en-GB
- [G56] F-Droid, "Inclusion Policy". https://f-droid.org/en/docs/Inclusion_Policy/
- [G57] Google Play Console Help, "Target API level requirements for Google Play apps". https://support.google.com/googleplay/android-developer/answer/11926878?hl=en-GB
- [G58] Android Developers, "Meet Google Play's target API level requirement". https://developer.android.com/google/play/requirements/target-sdk
- [G59] Free Software Foundation, "More about the App Store GPL enforcement" (2010). https://www.fsf.org/blogs/licensing/more-about-the-app-store-gpl-enforcement
- [G60] VideoLAN, VLC for Android licence file. https://code.videolan.org/videolan/vlc-android/-/raw/master/COPYING
- [G61] Google Play UK listing, VLC for Android. https://play.google.com/store/apps/details?id=org.videolan.vlc&hl=en_GB&gl=GB
- [G62] F-Droid, "FAQ - App Developers". https://f-droid.org/en/docs/FAQ_-_App_Developers/
- [G63] Secondary (the project's own site): DAVx⁵ home page. https://www.davx5.com/
- [G64] Secondary (the project's own file): OpenTracks README. https://github.com/OpenTracksApp/OpenTracks/blob/main/README.md
- [G65] Secondary (the project's own file): Conversations README. https://codeberg.org/iNPUTmice/Conversations/src/branch/master/README.md
- [G66] Secondary (the project's own file): Tasks.org README. https://github.com/tasks/tasks/blob/main/README.md
- [G67] F-Droid package pages for the example apps (licence and version as listed); links are in the table in section 4.
- [G68] Google Play Developer Policy, "Impersonation". https://support.google.com/googleplay/android-developer/answer/9888374?hl=en-GB
- [G69] Google Play Developer Policy, "Intellectual property"; trade mark complaint form at https://support.google.com/legal/contact/lr_trademark?product=googleplay. https://support.google.com/googleplay/android-developer/answer/9888072?hl=en-GB
- [G70] Google Play UK search results for "feeding time", "feedingtime", "feeding times", "feedtime", "feed time baby", "feeding timer", "feeding time baby tracker", "feeding time cosy baby diary", "baby tracker" and "premium calculator pro". Example: https://play.google.com/store/search?q=feedingtime&c=apps&hl=en_GB&gl=GB
- [G71] Google Play UK listing pages for the apps in the section 5 table (links in the table), and the not-found result for https://play.google.com/store/apps/details?id=com.milkjournal.feedingtime
- [G72] Google Play Developer Policy, "Metadata". https://support.google.com/googleplay/android-developer/answer/9898842?hl=en-GB
- [G73] Google Play Console Help, "Create and set up your app". https://support.google.com/googleplay/android-developer/answer/9859152?hl=en-GB
