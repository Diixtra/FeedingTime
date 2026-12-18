# What UK law and App Review require of a baby-care tracker

Date read: 2026-12-17. Every source below was fetched on that date unless a snapshot date is given. This is research, not legal advice. Anything marked **(inferred)** is my reading of a source, not something the source says outright. Tags like [S1] refer to the Sources list at the end.

## Answer in one paragraph

While the log stays on the parent's device and the developer never receives it, the developer does not process personal data, so UK GDPR, the ICO fee and the Children's Code do not bite on the app data **(inferred)**; the App Store label can say "Data Not Collected", but a privacy policy URL, a privacy manifest and honest medical-device and age-rating answers are still mandatory [S16][S17][S18][S20]. The moment the developer runs storage, it becomes a controller of a baby's (and a mother's) health data: special-category rules, the ICO fee (£52), a "Health" entry on the privacy label, and, abroad, a likely EU representative, Washington's My Health My Data Act and the FTC Health Breach Notification Rule all come into play [S1][S10][S17][S40][S44][S45]. Putting the data in the user's own iCloud looks like the middle road, but Apple's own rules say apps "may not store personal health information in iCloud" and that iCloud storage may not be monetised [S16][S24]. The app stays outside medical device law in the UK, EU and US as long as it only records and displays what the parent enters and reminds on intervals the parent sets; dose calculation, alerts that interpret the data, and anything that reads as individual advice are where it crosses [S29][S31][S32][S33]. Sales run through Apple, which handles payment, the 14-day withdrawal right and refunds; new UK subscription rules apply to subscriptions entered into from 1 January 2027 [S26][S38][S39].

## Obligations in three cases

| Topic | Data only on device | Data in the user's own iCloud | Data in storage the developer runs |
|---|---|---|---|
| Does UK GDPR apply to the developer for the log? | No processing by the developer; the parent's own use is exempt household activity [S3] **(inferred)** | Unsettled. Developer cannot read a private CloudKit database [S25], but Apple's agreement makes the developer responsible for data-protection compliance for data stored through CloudKit [S24] **(inferred: weaker position than on-device)** | Yes. Developer decides purposes and means, so is a controller [S2][S7] |
| Special-category (health) rules | Not engaged for the developer **(inferred)** | Same uncertainty as above | Engaged: medicine and growth entries are health data [S1]; needs an Article 9 condition such as explicit consent [S5] **(inferred)** |
| End-to-end encryption | n/a | n/a | Lowers risk, but account, payment and device identifiers are still personal data, and the ICO treats keyed data as personal data for whoever holds the key [S8] **(inferred: developer is still a controller)** |
| ICO fee | Not for the app data; only if the company processes other personal data outside the exemptions [S11][S12] | Probably as on-device **(inferred)** | Payable: tier 1, £52 a year (£47 by direct debit) [S10] |
| Children's Code | Does not apply: no relevant processing, and users are parents [S13] **(inferred)** | Same **(inferred)** | Still unlikely to apply (not "likely to be accessed by children"), but ICO children's-data guidance applies because the baby is the data subject [S9][S13] **(inferred)** |
| App Store privacy label | "Data Not Collected" [S17] | Developer declares only what it collects itself; Apple's own collection is not the developer's to declare [S17] | Must declare Health (and likely User ID, User Content), purpose App Functionality, linked to the user [S17] |
| Apple rules on storage | None specific | Guideline 5.1.3(ii): no "personal health information in iCloud"; licence agreement: no "sensitive, individually-identifiable health information" via iCloud/CloudKit without Apple's written permission; no charging for iCloud [S16][S24] | Account deletion in-app if accounts exist (5.1.1(v)); consent for collection (5.1.1(ii)); health data not for advertising (5.1.3(i)) [S16] |
| Privacy policy URL, privacy manifest | Required [S16][S18][S20] | Required | Required, and the policy must cover retention and deletion [S16] |
| US: Health Breach Notification Rule, Washington MHMDA | Developer holds nothing **(inferred: not triggered)** | Probably not triggered **(inferred)** | Likely both apply [S44][S45] **(inferred)** |
| EU: GDPR representative | Not needed **(inferred)** | Unsettled | Likely needed [S40] **(inferred)** |

## 1. UK GDPR

**Is the log health data?** "Data concerning health" is personal data related to physical or mental health "which reveal information about his or her health status" [S2]. The ICO says the test is whether the information reveals something about health status: step counts alone do not, a recorded heart rate or BMI does, and the category is broad enough to cover a broken leg [S1]. Applied here **(inferred)**: medicine given, doses, weight and growth, and notes on feeding problems are health data about the baby; plain times of feeds, sleep and nappies are closer to the step-count example but sit in the same record, so a developer holding the log should treat all of it as special-category data. Breastfeeding and pumping entries are also data about the mother **(inferred)**.

**Is it children's data?** Yes, the baby is a child and is the data subject. The ICO's "Children and the UK GDPR" guidance (updated 15 May 2026 for the Data (Use and Access) Act 2025) applies to any organisation handling children's information, not only to services children use [S9].

**Does UK GDPR apply when data never leaves the device?** UK GDPR does not apply to "processing of personal data by an individual in the course of a purely personal or household activity" [S3][S6]. A controller is whoever "determines the purposes and means of the processing" [S2][S7]. A developer who ships software and never receives, stores or can access the log performs no processing of it **(inferred)**. One caution: Recital 18 says the Regulation still "applies to controllers or processors which provide the means for processing personal data for such personal or household activities" [S4]; that is normally read as covering services that hold the data, not offline software **(inferred)**. I found no ICO page that states the on-device case directly.

**The user's own iCloud.** In CloudKit, "Only the user can access their private database, by default... Data in the private database isn't visible in the developer portal" [S25]. That supports treating it like on-device storage. Against that, Apple's licence agreement says that for personal data stored through the iCloud or CloudKit APIs, Apple "will act as Your agent for the processing" and the developer is "solely liable and responsible" for data-protection compliance [S24]. Whether the developer is a controller here is not settled by anything I read **(inferred)**.

**Storage the developer runs.** The developer is a controller: lawful basis, an Article 9 condition, transparency, security, rights requests, breach handling, and a contract with any hosting provider all apply [S2][S5][S7]. End-to-end encryption: the ICO says pseudonymised data "is personal data in the hands of someone who holds the additional information" [S8]; whether ciphertext is personal data for a host with no key is not answered on the pages I read, and the account email, purchase state, IP address and timestamps are personal data regardless **(inferred)**.

**Crash reports and analytics (PECR).** The rules on storing or reading information on a device "apply to any use of these technologies, including... mobile apps" [S15]. Since the Data (Use and Access) Act there is a consent-free "statistical purposes" exception, on condition of clear information and "a simple means of objecting" [S15].

## 2. ICO fee and the Children's Code

**Fee.** A controller must pay "unless all of the processing of personal data they undertake is exempt processing" [S12]. Exempt purposes include staff administration, advertising/marketing/PR for the controller's own business, and accounts and records [S11][S12]. Tier 1 (turnover up to £632,000 or up to 10 staff) is £52, less £5 by direct debit [S10]. So: on-device only, no fee arises from the app data, and the company owes a fee only if something else it does falls outside the exemptions; developer-run backup is not an exempt purpose, so the fee is payable **(inferred)**.

**Children's Code.** It applies to "relevant information society services which are likely to be accessed by children", where "relevant" means services "which involve the processing of personal data to which the GDPR applies", and a child is anyone under 18 [S13]. "Likely" means "more probable than not"; the test is whether under-18s form "a material group of people that use the service" [S13][S14]. An app used by parents about a baby is not accessed by the baby; unless under-18 parents are a material share of users, the Code does not apply **(inferred)**. With no processing by the developer at all, the service is not a "relevant" one in the first place **(inferred)**.

## 3. App Store

**Privacy label.** Answers are required to submit any app [S17]. "Collect" means "transmitting data off the device in a way that allows you and/or your third-party partners to access it" for longer than needed to service the request; "Data that is processed only on device is not 'collected'" [S17]. An app that sends nothing can answer "No, we do not collect data from this app" [S18].
- *Purchases:* payment details entered outside the app that the developer never sees are "not collected"; "You are not responsible for disclosing data collected by Apple" [S17]. A third-party purchase SDK or the developer's own receipt server would add Purchase History and an identifier **(inferred)**.
- *Crash reports:* a third-party crash SDK means declaring Crash Data. For Apple's own services, "you should indicate what data you collect and how you use it" [S17]. An opt-in "product improvement" programme that is unlinked, optional and not used for tracking is optional to disclose [S17].
- *Backup:* developer-run storage means declaring Health ("any other user provided health or medical data"), probably User Content and User ID, linked to the user [S17]. Whether end-to-end encrypted data the developer cannot read counts as "collected" follows from the access wording above but is not stated by Apple **(inferred)**.

**Privacy policy.** "A privacy policy URL is required for all apps" [S18], and Guideline 5.1.1(i) also requires the link inside the app; the policy must say what is collected "if any", and explain retention and deletion [S16].

**Privacy manifest and required-reason APIs.** Apps that use a required-reason API without declaring an approved reason in `PrivacyInfo.xcprivacy` "aren't accepted by App Store Connect" (since 1 May 2024) [S20]. The five categories are file timestamp, system boot time, disk space, active keyboards and UserDefaults [S20]; a local-first app will almost certainly touch UserDefaults or file timestamps **(inferred)**. The manifest also lists collected data types and tracking domains, and listed third-party SDKs need their own manifest and signature [S19].

**Guidelines** (last updated 16 October 2026) [S16]:
- 1.4.1: medical apps that could give inaccurate information or be used for diagnosis or treatment "may be reviewed with greater scrutiny", and "Apps should remind users to check with a doctor in addition to using the app and before making medical decisions."
- 1.4.2: "Drug dosage calculators must come from the drug manufacturer, a hospital, university, health insurance company, pharmacy or other approved entity", or have regulator approval.
- 5.1.1(ix): apps in "highly regulated fields (such as... healthcare...) or that require sensitive user information should be submitted by a legal entity that provides the services, and not by an individual developer."
- 5.1.1(v): no forced login without significant account features; if accounts exist, in-app account deletion.
- 5.1.3: health data may not be used for advertising or data mining; apps "may not store personal health information in iCloud."
- 4.10: "You may not monetize... Apple services and technologies, such as... iCloud storage". The licence agreement adds "You may not charge any fees to users for access to or use of the iCloud service" [S24].
- 1.3, 5.1.4, 2.3.8: the Kids Category is for "apps that are designed for children". This app is designed for parents, so it does not belong there **(inferred)**; terms like "For Kids" are reserved for that category, and choosing "Made for Kids" cannot be undone after approval [S16][S23].

**Other declarations.** Apps available in the EU/EEA, UK or US with a primary or secondary category of Health & Fitness or Medical (or "frequent" medical or treatment information) must state whether they are a regulated medical device; "No" is a valid answer [S21]. The age-rating questionnaire asks about "Medical or Treatment Information" and "Health or Wellness Topics" [S22].

## 4. Medical device law

**UK (MHRA guidance v1.10g)** [S29]. Intended purpose decides, judged from the description, labelling and marketing as well as function. "The monitoring of general fitness, general health and general wellbeing is not usually considered to be a medical purpose." Software that "simply replace[s] a written diary/log of symptoms" is unlikely to be a device, "However, the addition of features that enhance the data presented may bring it into the remit". Decision support becomes a device "when it applies automated reasoning such as a simple calculation... For example, dose calculations"; software that "offers only lifestyle treatment choices or referral advice (e.g. see your GP)" is unlikely to be one. Apps "which calculate medicine doses for you to take" are listed as medical-purpose examples. Disclaimers do not rescue a product: "General disclaimers (for example 'this product is not a medical device') are not acceptable if medical claims are made or implied elsewhere."

**EU** [S30][S31]. Software is a device if intended for diagnosis, prevention, monitoring, prediction, prognosis, treatment or alleviation of disease (MDR Article 2(1)). MDCG 2019-11 rev.1 (June 2025) says "wellness or fitness apps, do not qualify" and that software doing no more than "storage, archival, communication, simple search" is not medical device software; its medication-adherence examples that do qualify are tied to a disease and a treatment.

**US (FDA)** [S32][S33][S34]. The FDA's list of functions that are not devices includes "Track a normal baby's sleeping and feeding habits". Under enforcement discretion: functions "that keep track of medications and provide user-configured reminders for improved medication adherence". The General Wellness policy was reissued in January 2026.

**Where each feature sits (inferred from the above):**
- Logging feeds, nappies, sleep, pumping and medicine given: record keeping, not a device.
- Next-feed countdown and reminders on an interval the parent sets: not a device; explicitly tolerated in the US.
- Medicine log with user-set reminders: same, provided the app never works out a dose, a safe interval or a maximum.
- Growth chart of the parent's own entries: a log. Plotting against reference centiles or flagging a result interprets the data, which the MHRA says can bring software into scope.
- Dose calculators, "too few feeds" or "see a doctor now" alerts, or marketing words such as "monitor", "detect" or "clinically proven": over the line, or enough to invite the question. Dose calculators are separately barred by Guideline 1.4.2.

**What comparable trackers say** (secondary sources, their own terms):
- Glow: "GLOW IS NOT A PROVIDER OF MEDICAL ADVICE... These Contents do not constitute professional medical advice, diagnoses, or treatment" [S46a].
- Baby Connect: "provided solely as a convenience item for record keeping purposes and should not be relied on as the sole means or method for monitoring your child's activities" [S46b].
- Baby Daybook: "intended for informational purposes only and does not constitute medical advice. Always consult a qualified healthcare provider" [S46c].

## 5. UK consumer law

**Who the contract is with.** Apple's UK terms: the app "is licensed by the App Provider" (the developer), and App Providers "are responsible for providing maintenance and support"; but for UK customers Apple Distribution International Ltd. "is the merchant of record", so the customer acquires the licence from that company [S26]. The developer appoints it as "commissionaire" for the UK and remains "solely responsible for any and all claims and liabilities involving or relating to" the app [S24].

**Quality rights.** For digital content supplied for a price, the Consumer Rights Act 2015 requires it to be of satisfactory quality, fit for purpose and as described (ss.34–36), with rights to repair or replacement, price reduction, and a refund within 14 days of the trader agreeing to it (ss.43–45); a remedy also exists for damage to a device or other digital content (s.46), and liability cannot be excluded (s.47) [S35].

**Refunds.** Developers "will not issue any refunds to end users"; Apple may do so [S24]. Customers ask at reportaproblem.apple.com and hear back in 24 to 48 hours [S27].

**14-day cancellation.** A trader must not start supplying digital content inside the cancellation period unless the consumer gives express consent and acknowledges the right to cancel will be lost; once supply starts on that basis the right ends [S36]. Apple's UK terms mirror this: one-off purchases can be withdrawn within 14 days of the receipt, except where "delivery has started upon your request and acknowledgement that you thereby lose your cancellation right" [S26].

**Subscriptions (DMCC Act 2024, Part 4 Chapter 2).** The rules "apply to subscription contracts entered into on or after 1 January 2027" [S38][S39]. A subscription contract is one with automatically recurring supply and payment, or a free or discounted period that rolls into payment, with a right to end it [S37]. Traders must give pre-contract information, reminder notices ("roughly every six months" for monthly plans), an end-of-contract notice, and a way to end the contract online [S37][S39]. Consumers get a 14-day initial cooling-off period and a renewal cooling-off period after a free trial ends or on a renewal of 12 months or more [S37]. For digital-content-only subscriptions, the initial right is lost once supply begins with express consent and acknowledgement [S38]. Apple's UK terms (updated 9 December 2026) already describe these withdrawal windows and pro-rata refunds [S26]. A one-off purchase is not a subscription contract **(inferred)**.

## 6. Extra requirements in the EU and the US

| Market | What it adds | Applies when |
|---|---|---|
| EU: GDPR representative | A non-EU controller offering services to people in the EU must appoint an EU representative in writing, unless processing is occasional, involves no large-scale special-category data and is low risk (Articles 3(2), 27) [S40] | Only if the developer processes personal data. On-device: no. Developer-run health backup: likely yes, as it is continuous and special-category **(inferred)** |
| EU: DSA trader status | Apple must verify and publish a trader's address, phone number and email on the product page in all 27 EU states; a document proving business name and address is required. Status must be declared "even if you don't distribute apps in the EU" [S28][S48] | Any commercial developer selling in the EU. For organisations the D-U-N-S address is shown automatically [S28] |
| EU: Accessibility Act | Covers listed products and consumer services from 28 June 2025, including "e-commerce services"; "Microenterprises providing services shall be exempt" (fewer than 10 people and turnover or balance sheet not over EUR 2 million) [S41] | A solo developer is a microenterprise, so exempt from the service requirements **(inferred)**. Whether an app sold through the App Store is a covered service at all was not confirmed |
| EU: medical devices | Same intended-purpose test under MDR; Apple's regulated-medical-device declaration covers the EU/EEA [S21][S30][S31] | Always; answer is "No" while the app stays a log |
| US: COPPA | "COPPA only covers information collected online from children. It does not cover information collected from adults that may pertain to children" [S43]; "child" means under 13 [S42] | Not triggered by a parent-facing app **(inferred)**, provided it is not presented as directed to children |
| US: FTC Health Breach Notification Rule | Applies to "foreign and domestic vendors of personal health records"; covered services include apps that "track... medications... bodily functions... sleep... diet". Breach of unsecured data: notify individuals and the FTC within 60 days, plus media if 500 or more residents of a state [S44] | Only if the developer maintains the records. A personal health record must have "the technical capacity to draw information from multiple sources" [S44]; a synced, multi-carer backup plausibly qualifies **(inferred)** |
| US: Washington My Health My Data Act | Covers any entity that targets Washington consumers and "determines the purpose and means of collecting, processing, sharing, or selling of consumer health data"; small businesses included; requires a separate consumer health data privacy policy linked from the homepage, consent, and deletion on request including from backups; enforced by the Attorney General and by private action. "an app that tracks someone's digestion or perspiration is collecting consumer health data" [S45] | Only if the developer collects the data. On-device: no **(inferred)** |
| US: FDA | Tracking "a normal baby's sleeping and feeding habits" is not a device; user-set medication reminders are under enforcement discretion [S32][S33] | Always |

## What this means for the decisions

Facts that constrain **which countries to launch in**:
- An app that keeps data on the device carries almost the same obligations in the UK, EU and US: a privacy policy, a truthful "not a medical device" declaration, and Apple handling sale, withdrawal and refunds. The legal cost of adding markets is low in that configuration.
- The one EU-specific cost that does not depend on data handling is the DSA: a verified address, phone number and email are published on the EU product page.
- The medical-device line is the same in all three markets and depends on features and wording, not on country.
- Apple asks that health-related apps be submitted by a legal entity rather than an individual.

Facts that constrain **what the backup is**:
- Developer-run storage is the step that switches on UK GDPR controller duties over special-category children's data, the ICO fee, a "Health" privacy label, a likely EU representative, and US health-privacy and breach-notification rules.
- Apple's guideline and licence agreement both restrict health information in iCloud, and both forbid charging for iCloud. A paid backup therefore cannot simply be "iCloud sync", and a free iCloud sync depends on Apple not treating a baby log as "personal health information".
- End-to-end encryption is not a recognised exemption in any source read here; it reduces what must be declared and the breach exposure, but the account and payment relationship still makes the developer a controller.
- A backup the user makes themselves (an exported file saved wherever they choose) keeps the developer in the on-device case **(inferred)**.
- A backup sold as a subscription entered into from 1 January 2027 falls under the new UK subscription rules; a one-off purchase does not.

## Not verified

- No ICO statement was found on whether a developer is a controller when data stays on the device or sits in the user's private iCloud database. Both conclusions are inferences.
- How Apple applies "personal health information" (5.1.3(ii)) and "sensitive, individually-identifiable health information" (licence agreement) to baby feeding and sleep logs. Other baby trackers appear to offer iCloud sync, but I did not confirm this or find Apple guidance on it.
- Whether end-to-end encrypted data counts as "collected" on the privacy label, as personal data for a host without the key under ICO guidance, or as "unsecured" under the FTC rule.
- Apple's Schedule 2 (paid apps) is not public; the commissionaire and refund terms are taken from the public licence agreement and Schedule 1. The exact refund mechanics between Apple and the developer were not read.
- Who must perform the DMCC "trader" duties (reminder notices, cooling-off notices) when a subscription is sold through Apple. The government guidance does not mention app stores.
- The commencement instrument for Chapter 2 of the DMCC Act itself was not read; legislation.gov.uk still marked the chapter "prospective". The 1 January 2027 date comes from the 2026 Regulations and the government guidance.
- Whether the European Accessibility Act covers a consumer app sold through an app store, and how each member state transposed the microenterprise exemption.
- EU-specific Apple terms, VAT handling, and EU withdrawal-button rules were not checked.
- Other US state laws (for example Nevada's consumer health data law, state comprehensive privacy laws) were not read. The Washington statute text could not be fetched (certificate error); the Attorney General's FAQ was used instead.
- The FTC's COPPA FAQ blocked direct access and was read through an Internet Archive snapshot dated 15 December 2026.
- The MHRA page lists its last update as 1 July 2023; reform of the UK medical device regulations may have moved on and was not checked. FDA's January 2026 General Wellness text and its clinical decision support guidance were not read in full.
- Whether a Data Protection Impact Assessment is mandatory for developer-run storage was not checked.
- Disclaimers were read for three trackers only; one other tracker's terms page could not be read.

## Sources

Primary:
- S1 ICO, What is special category data? — https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/special-category-data/what-is-special-category-data/
- S2 UK GDPR Article 4 — https://www.legislation.gov.uk/eur/2016/679/article/4
- S3 UK GDPR Article 2 — https://www.legislation.gov.uk/eur/2016/679/article/2
- S4 UK GDPR recitals (Recital 18) — https://www.legislation.gov.uk/eur/2016/679/introduction
- S5 UK GDPR Article 9 — https://www.legislation.gov.uk/eur/2016/679/article/9
- S6 ICO, A guide to the data protection exemptions — https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/exemptions/a-guide-to-the-data-protection-exemptions/
- S7 ICO, What are controllers and processors? — https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/controllers-and-processors/controllers-and-processors/what-are-controllers-and-processors/
- S8 ICO, Pseudonymisation — https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/anonymisation/pseudonymisation/
- S9 ICO, Children and the UK GDPR — https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/children-and-the-uk-gdpr/
- S10 ICO, Guide to the data protection fee — https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee/
- S11 ICO, Data protection fee exemptions — https://ico.org.uk/for-organisations/data-protection-fee/data-protection-fee/exemptions/
- S12 Data Protection (Charges and Information) Regulations 2018 — https://www.legislation.gov.uk/uksi/2018/480/made and Schedule — https://www.legislation.gov.uk/uksi/2018/480/schedule
- S13 ICO, Children's Code: services covered by this code — https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/services-covered-by-this-code/
- S14 ICO, "Likely to be accessed by children" FAQs — https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/likely-to-be-accessed-by-children/
- S15 ICO, Guidance on storage and access technologies: what they are — https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-storage-and-access-technologies/ and the exceptions — https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-exceptions/
- S16 Apple, App Review Guidelines — https://developer.apple.com/app-store/review/guidelines/
- S17 Apple, App privacy details on the App Store — https://developer.apple.com/app-store/app-privacy-details/
- S18 Apple, Manage app privacy — https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy
- S19 Apple, Privacy manifest files — https://developer.apple.com/documentation/bundleresources/privacy-manifest-files
- S20 Apple, Describing use of required reason API — https://developer.apple.com/documentation/bundleresources/describing-use-of-required-reason-api
- S21 Apple, Declare regulated medical device status — https://developer.apple.com/help/app-store-connect/manage-app-information/declare-regulated-medical-device-status
- S22 Apple, Age ratings values and definitions — https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/
- S23 Apple, Set an app age rating — https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating
- S24 Apple Developer Program License Agreement (section 3.3; Attachment 2; Attachment 4; Schedule 1) — https://developer.apple.com/support/terms/apple-developer-program-license-agreement/
- S25 Apple, CloudKit privateCloudDatabase — https://developer.apple.com/documentation/cloudkit/ckcontainer/privateclouddatabase
- S26 Apple Media Services Terms and Conditions (UK) — https://www.apple.com/legal/internet-services/itunes/uk/terms.html
- S27 Apple Support, Request a refund — https://support.apple.com/en-gb/118223
- S28 Apple, Manage EU Digital Services Act trader requirements — https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements
- S29 MHRA, Medical devices: software applications (apps) — https://www.gov.uk/government/publications/medical-devices-software-applications-apps and guidance PDF v1.10g — https://assets.publishing.service.gov.uk/media/6abf6c8c943e890cb55e5e52/Medical_device_stand-alone_software_including_apps__including_IVDMDs.pdf
- S30 Regulation (EU) 2017/745 (MDR), consolidated — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02017R0745-20250110
- S31 MDCG 2019-11 rev.1 — https://health.ec.europa.eu/document/download/b45335c5-1679-4c71-a91c-fc7a4d37f12b_en
- S32 FDA, Examples of software functions that are not medical devices — https://www.fda.gov/medical-devices/device-software-functions-including-mobile-medical-applications/examples-software-functions-are-not-medical-devices
- S33 FDA, Examples of software functions for which FDA will exercise enforcement discretion — https://www.fda.gov/medical-devices/device-software-functions-including-mobile-medical-applications/examples-software-functions-which-fda-will-exercise-enforcement-discretion
- S34 FDA, General Wellness: Policy for Low Risk Devices (January 2026) — https://www.fda.gov/regulatory-information/search-fda-guidance-documents/general-wellness-policy-low-risk-devices
- S35 Consumer Rights Act 2015, Part 1 Chapter 3 — https://www.legislation.gov.uk/ukpga/2015/15/part/1/chapter/3
- S36 Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013, regulation 37 — https://www.legislation.gov.uk/uksi/2013/3134/regulation/37
- S37 Digital Markets, Competition and Consumers Act 2024, Part 4 Chapter 2 — https://www.legislation.gov.uk/ukpga/2024/13/part/4/chapter/2
- S38 Consumer Subscription Contracts (Cancellation and Information) Regulations 2026 — https://www.legislation.gov.uk/uksi/2026/1275/made
- S39 Department for Business and Trade, Subscription contracts guidance — https://www.gov.uk/government/publications/subscription-contracts and PDF — https://assets.publishing.service.gov.uk/media/6b198c6032c9f5eec411ecb6/subscription-contracts-rules-guidance.pdf
- S40 Regulation (EU) 2016/679 (GDPR) — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679
- S41 Directive (EU) 2019/882 (European Accessibility Act) — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32019L0882
- S42 16 CFR 312.2 (COPPA Rule definitions) — https://www.ecfr.gov/current/title-16/part-312/section-312.2
- S43 FTC, Complying with COPPA: Frequently Asked Questions — https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions (read via https://web.archive.org/web/20261215161032/https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions)
- S44 16 CFR Part 318 (Health Breach Notification Rule) — https://www.ecfr.gov/current/title-16/part-318
- S45 Washington State Attorney General, My Health My Data Act FAQ — https://www.atg.wa.gov/protecting-washingtonians-personal-health-data-and-privacy
- S48 Regulation (EU) 2022/2065 (Digital Services Act) — https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32022R2065

Secondary (other products' own terms, used only for disclaimer wording):
- S46a Glow, Terms of Service — https://glowing.com/tos
- S46b Baby Connect, Terms — https://www.babyconnect.com/terms
- S46c Baby Daybook, Terms of Service — https://babydaybook.app/terms-of-service
