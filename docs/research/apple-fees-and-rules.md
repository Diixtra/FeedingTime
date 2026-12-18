# What Apple takes and requires of a paid app (UK seller)

Date read: 17 December 2026 (the reading ran past midnight into 18 December). Every source was read on that date unless noted. Figures marked *calculated* are my own sums from the cited rules. Statements marked *inferred* are my reading, not something a source says outright.

## Answer in one paragraph

For a UK seller in December 2026, all three ways of charging (paid up front, free app with a one-off unlock, yearly auto-renewing subscription) go through Apple's payment system and pay the same commission: 30% of the price after VAT as standard, or 15% for anyone in the App Store Small Business Program, which a new developer can join straight away. A subscription outside that programme drops from 30% to 15% once a subscriber has a year of paid service; inside it, the rate is 15% from day one, so the subscription discount adds nothing. Apple collects and pays UK VAT itself. On £5.99 the developer receives about £4.24 at 15% or £3.49 at 30%; on £19.99, about £14.16 or £11.66. Both £5.99 and £19.99 are live prices on the UK App Store. No UK rule has changed Apple's commission or opened external payment links yet: the CMA designated Apple with strategic market status in October 2025 and consulted on a "steering" requirement in mid-2026, but had not made a final decision when this was read. The EU has its own lower rates since 1 October 2026. Subscriptions carry extra duties: Apple's review rules on ongoing value and clear terms, and a new UK subscription law that applies to contracts made from 1 January 2027. Enrolling costs the same either way (99 USD, listed at £78.99 a year in the UK); an individual sells under their personal legal name, a company under its legal entity name and needs a D-U-N-S number and a company website.

## The three charging models compared

| | Paid up front | Free app + one-off unlock (non-consumable) | Yearly auto-renewing subscription |
|---|---|---|---|
| Commission, standard | 30% of price net of tax [S1] | 30% [S1] | 30% in a subscriber's first year, 15% on renewals after one year of paid service [S1][S2] |
| Commission, Small Business Program | 15% [S1][S3] | 15% [S1][S3] | 15% from the first payment [S2] |
| UK VAT | Collected and remitted by Apple; commission is taken on the price net of VAT [S1] | Same | Same |
| Developer receives on £5.99 (*calculated*) | £4.24 at 15%, £3.49 at 30% | Same | £4.24 at 15%; £3.49 at 30% in year one, £4.24 on later renewals |
| Developer receives on £19.99 (*calculated*) | £14.16 at 15%, £11.66 at 30% | Same | Same sums apply |
| Built-in free trial | None documented in the pages read (*inferred* from absence) | None built in. Apple's documented route is a £0 non-consumable named "XX-day Trial" [S4] | Yes: introductory offer (free trial, pay as you go, or pay up front) [S5] |
| Other offers | Promo codes: up to 100 free copies per version per platform [S6] | Offer codes (free or discounted), available for all in-app purchase types since October 2025 [S7][S8] | Offer codes, promotional offers, win-back offers [S2] |
| Family Sharing | The developer decides whether the app can be shared [S9] | Optional; the developer turns it on per purchase; cannot be turned off again [S10][S11] | Optional; same switch; cannot be turned off again [S2][S10] |
| Extra App Review duties | Normal review | Must use in-app purchase; needs a restore mechanism [S4] | Guideline 3.1.2 plus Schedule 2 disclosure rules (see section 5) [S4][S1] |
| UK subscription law from 1 January 2027 | Not a subscription (*inferred*) | Not a subscription (*inferred*) | Applies: pre-contract information, reminder notices, 14-day cooling-off periods [S12] |

## 1. Commission, the Small Business Program, and UK and EU changes

**Standard commission.** Apple's Paid Applications terms (Schedule 2 of the Apple Developer Program License Agreement) give Apple 30% "of all prices payable by each End-User". For auto-renewing subscriptions, once a customer has "accrued greater than one year of paid subscription service" within a subscription group, Apple's commission is 15% on each later renewal. The commission is worked out on prices "net of any and all taxes collected". [S1] The same 30% applies to a paid app and to in-app purchases, because both are "Licensed Applications" under that schedule (*inferred* from the single clause; Apple's Small Business page also says the reduced rate covers "paid apps and Apple In-App Purchases" [S3]).

**Subscription detail.** Free trials and renewal extensions do not count towards the year of paid service. If a subscription lapses and is renewed within 60 days, the count carries on; after 60 days it resets. [S2]

**App Store Small Business Program.** [S3][S1]
- Rate: 15% on paid apps and in-app purchases.
- Who qualifies: developers new to the App Store, and existing developers whose proceeds were no more than 1 million USD in the prior calendar year. "Proceeds" means sales net of Apple's commission and certain taxes.
- If proceeds pass 1 million USD during a year, the standard rate applies to later sales that year. A developer who falls back under the threshold can requalify the following year.
- How to enrol: be the Account Holder, accept the latest Paid Apps agreement in App Store Connect, and list any Associated Developer Accounts. It has to be applied for; Apple describes "a few steps to enroll".
- When it starts: the lower rate applies from fifteen days after the end of the fiscal month in which Apple approves the enrolment. Sales before that are at the standard rate.
- Associated Developer Accounts: any account you own or control (over 50% ownership, or ultimate decision-making authority), or that controls yours. Their proceeds are added together. So a person's individual account and the account of a company that person controls count as one for the threshold, and both must be declared.
- With the programme, a subscription pays 15% at every billing cycle, "regardless of whether or not the subscription has accumulated one year of paid service". [S2]

**United Kingdom, 2025 and 2026.**
- The CMA designated Apple as having strategic market status in its mobile platform on 22 October 2025. [S13]
- On 10 February 2026 the CMA announced commitments from Apple on app review, app ranking, use of developer data and interoperability requests; the final commitments were published on 1 April 2026. These concern process and transparency, not commission. [S13][S14]
- On 30 June 2026 the CMA opened a consultation on a proposed "steering" conduct requirement: it would let developers direct users out of the app to buy elsewhere, with any fee Apple charges on those purchases required to be "fair and reasonable". The consultation closed on 28 July 2026 and responses were published on 14 August 2026. [S13][S15][S16]
- Status when read: the consultation page says "We are analysing your feedback". No final decision is listed on the CMA case page, which was last updated on 15 December 2026. The CMA proposed that the requirement would come into force three months after a final decision. [S13][S15][S16]
- The CMA's June 2026 consultation document describes Apple's UK terms as a 30% headline commission and 15% for Small Business Program members. [S16]
- Apple's licence agreement has region-specific commercial attachments for Japan and Brazil, China mainland, and the EU. It has none for the UK. [S1] Apple's developer news feed for 2025 and 2026 contains no announcement of a UK commission change. [S17]

**European Union.** Apple announced new EU business terms on 18 August 2026, in effect from 1 October 2026. [S18][S1][S19]
- Apple in-app purchase: 26% standard; 15% for Small Business Program members and for subscriptions after the first year.
- Alternative payment processing inside the app: 20%, or 10% for the same groups.
- Links out to a website ("out-of-app offers"): 15%, or 10% for the same groups, on sales started within seven days of the tap.
- A 5% Core Technology Commission applies to apps distributed outside the App Store in the EU. The earlier per-install Core Technology Fee was removed.

**Elsewhere.** China mainland: 25% standard and 12% reduced from 15 March 2026. Japan and Brazil: 21% standard and 10% reduced on Apple in-app purchase, plus a 5% payment-processing fee. [S1] These apply only to sales on those storefronts.

## 2. GBP price points, VAT and what the developer receives

**Price points.** Apple offers up to 800 price points by default, with 100 higher ones on request. The price list first shows 25 common prices for the chosen country, and more behind "See Additional Prices". The same count applies to subscriptions. [S20][S2] The full GBP list is only visible inside App Store Connect, which needs a paid account, so I could not read it.

**Is £5.99 a price point? Is £19.99?** Both are in use on the UK App Store today:
- Apple's own search service for the UK store returns paid apps priced at £5.99 and at £19.99. [S21]
- A UK App Store product page lists a subscription in-app purchase ("Plus Monthly") at £5.99. £19.99 also appears among the prices on another UK product page, though I did not check which item it belongs to. [S22]
- That a *yearly* subscription can be set to £5.99 is *inferred*: the pages read describe one set of price points for subscriptions, with no limit tied to duration. [S2]
- £20.00 exactly was not checked.

**UK VAT.** The UK is on the list of regions where Apple "shall collect and remit to the competent tax authorities" the tax on sales. [S1] HMRC's guidance says the same from its side: when digital services are sold to consumers through a platform, "the digital platform is responsible for accounting for VAT on the supply instead of you". [S23] The UK standard VAT rate is 20%. [S24] Apple's default prices include the taxes it collects [S2]; for the UK that means the £5.99 shown to a customer includes VAT (*inferred*).

**The sums** (*calculated*: price ÷ 1.2 gives the price net of VAT; commission is taken on that; Apple's own rounding may differ by a penny).

| Price paid by customer | VAT (20%) | Price net of VAT | Apple at 15% | Developer at 15% | Apple at 30% | Developer at 30% |
|---|---|---|---|---|---|---|
| £5.99 | £1.00 | £4.99 | £0.75 | **£4.24** | £1.50 | **£3.49** |
| £19.99 | £3.33 | £16.66 | £2.50 | **£14.16** | £5.00 | **£11.66** |

- A £5.99 yearly subscription kept for two years pays the developer about £8.49 at 15% (*calculated*).
- Outside the Small Business Program the same subscription pays £3.49 in year one and £4.24 in year two, about £7.74 (*calculated*).
- These sums are for UK customers. Other storefronts have different taxes and, in the EU, China, Japan and Brazil, different commission.

**Developer's own VAT position.** A UK business must register for VAT when taxable turnover passes £90,000 in 12 months. [S25] How App Store proceeds count towards that, and how a VAT-registered seller treats them, was not verified (see "Not verified").

## 3. Free trials and introductory offers

**Subscription.** An introductory offer is a discounted price or free trial for the first period. There are three kinds: free trial, pay as you go, and pay up front. For a yearly subscription, the free trial can be 3 days, 1 or 2 weeks, 1, 2, 3 or 6 months, or 1 year. A customer can use one introductory offer per subscription group. The offer shows on the product page automatically. [S5] The purchase screen must say how long the trial lasts and the price charged afterwards. [S2] Apple also offers offer codes, promotional offers for existing subscribers, and win-back offers for lapsed ones. [S2]

**One-off unlock (non-consumable).** There is no built-in trial. Apple's guideline 3.1.1 says a non-subscription app may offer a free time-based trial "by setting up a Non-Consumable IAP item at Price Tier 0 that follows the naming convention: 'XX-day Trial'". Before the trial starts, the app must state its length, what stops working when it ends, and what the full unlock costs. The app itself tracks the trial period. [S4] Two other routes Apple documents:
- A free app with some features free for good and others behind the unlock ("freemium"). [S26]
- Offer codes that give a free or discounted in-app purchase. Since October 2025 these exist for all in-app purchase types. Limits: 10 active offers per app and one redemption per customer per offer. [S7][S8]

**Paid up front.** None of the pages read describes a trial for a paid download (*inferred* that there is none). Promo codes give a free copy: up to 100 per version per platform, each valid for four weeks. [S6]

## 4. Family Sharing

- **Paid app.** Apple tells customers that purchased apps can be shared, that "not all apps support Family Sharing", and that "app developers determine if an app can be shared". [S9] Where the developer sets this for a paid app was not found in the pages read.
- **One-off unlock.** Family Sharing works for non-consumable purchases if the developer turns it on in App Store Connect. Up to five other family members get access. Once on, it cannot be turned off. [S10][S11]
- **Subscription.** Same switch, same limit of five other family members, also permanent once on. Subscribers choose whether to share. [S2][S10]
- **Never shareable.** Consumable purchases, and anything not billed by Apple. [S9]
- Each family member gets their own transaction, so the app handles them like any other purchase. [S11]

## 5. What App Review requires of a subscription

**Guideline 3.1.2** (guidelines last updated 16 October 2026). [S4]
- "Apps may offer auto-renewable in-app purchase subscriptions, regardless of category on the App Store."
- "You must provide ongoing value to the customer." The period must be at least seven days, and the subscription must be available on all of the user's devices where the app runs.
- Examples Apple gives of suitable subscriptions: "apps that offer consistent, substantive updates", software as a service, cloud support, continually updated content. The list is "not exhaustive".
- If an app moves to a subscription, it "should not take away the primary functionality existing users have already paid for".
- Before asking a customer to subscribe, "clearly describe what the user will get for the price" (3.1.2(c)).
- Apps that trick users into subscribing are removed.

**What the sign-up screen must show.** [S2]
- The subscription name and length, and what it provides.
- The full renewal price, shown clearly and prominently. The amount billed must be the most prominent price on the screen; a "per month" breakdown of a yearly price must be smaller.
- A way for current subscribers to sign in or restore purchases.
- The app and its App Store listing must link to a Terms of Use and a Privacy Policy.

**What the contract adds (Schedule 2, section 3.8).** The developer must clearly disclose the subscription's title, length and price, keep links to the Privacy Policy and Terms of Use reachable inside the app, and deliver what was offered for the whole period. [S1]

**Restore and manage.** Guideline 3.1.1 asks for "a restore mechanism for any restorable in-app purchases". [S4] Apple says to consider giving subscribers an easy way to manage or turn off the subscription in the app, and to "always make it easy" to reach the system screen where they can cancel; the `showManageSubscriptions` call opens it. [S2] Apple words the manage link as guidance rather than a hard rule.

**Is a subscription allowed when every feature runs on the device?** *Inferred: yes, it is not ruled out.* Nothing in guideline 3.1.2 requires a server, an account or cloud storage. The test is "ongoing value", and Apple's own overview says subscriptions give access to "content, services, or premium features in your app". [S4][S2] Apple also says: "If you're considering implementing the subscription model, plan to regularly update your app with feature enhancements or expanded content." [S2] Whether a given app passes is App Review's call; no source read gives a guarantee.

**UK law from 1 January 2027.** The government's subscription rules apply to subscription contracts made on or after 1 January 2027. Traders must give clear information before sign-up, send reminder notices (including before a contract renews onto a 12-month period and after a free trial), and make leaving easy. Consumers get a 14-day cooling-off period at the start, and another after a trial or after renewal onto a 12-month or longer period. [S12] How these duties are split between Apple and the developer for App Store subscriptions was not verified.

**One more rule noticed.** Since 26 March 2026, a new app in the Health & Fitness or Medical category distributed in the UK, EEA or US must declare in App Store Connect whether it is a regulated medical device (the answer can be "No"). [S17]

## 6. Alternatives to in-app purchase for a UK seller

- **The default rule.** To unlock features in the app, "you must use in-app purchase". Apps may not use "their own mechanisms to unlock content or functionality, such as license keys". [S4]
- **Links to outside purchase.** Apple allows these only on certain storefronts. Its developer documentation lists the EU, South Korea, Brazil, Japan and the Netherlands (dating apps only); on the United States storefront no entitlement is needed. The UK is not on the list. On every other storefront, apps "may not include buttons, external links, or other calls to action that direct customers to purchasing mechanisms other than in-app purchase". [S4][S27][S28]
- **Selling on your own website.** Guideline 3.1.3(b) lets an app that works across platforms give access to things bought "on other platforms or your web site", provided the same items are also sold as in-app purchases in the app. The app cannot point to the website, but the developer "can send communications outside of the app" about other ways to buy. [S4] Because licence keys are barred, the app would need some other way to recognise a web buyer, such as an account (*inferred*).
- **Cost of a web checkout.** No Apple commission on a sale made wholly on the web for a UK customer under the rules above (*inferred*: no UK clause charges one [S1]). The developer pays a card processor instead; Stripe's UK list price is 1.5% + £0.20 for standard UK cards (secondary source, a processor's own price list). [S29] On direct sales, VAT and consumer-law duties fall on the seller rather than Apple (*inferred* from [S23]).
- **Sales to customers on other storefronts.** A UK seller's app is sold worldwide, so the US rule (links allowed) and the EU terms (section 1) apply to customers there. [S4][S1]
- **What could change in the UK.** The CMA's proposed steering requirement would allow in-app links out, with a "fair and reasonable" fee to Apple. It is not in force. [S15][S16]

## 7. Payouts, thresholds and tax forms

- **Timing.** Apple pays "within 45 days of the last day of the fiscal month in which the transaction was completed", once per fiscal month, by direct deposit or electronic transfer. Reports for a month appear by the first Friday of the next fiscal month. [S30][S1]
- **Threshold.** For a UK bank account in GBP the minimum payment is 0.02 USD, so in effect there is none. For bank countries and currencies not in Apple's table it is 40 USD. [S31]
- **Bank charges.** The developer's bank or an intermediary may deduct fees. [S30]
- **Before any payment.** A signed Paid Apps Agreement, banking details and tax forms in App Store Connect. [S30][S32] This applies to a free app with in-app purchases too, since both are sold under the same agreement (*inferred* from [S1][S20]).
- **Tax forms.** "All developers must complete a US tax form." A seller outside the US is led by a set of questions to a W-8BEN, W-8BEN-E or W-8ECI. [S32] The IRS describes the W-8BEN as the form for a foreign person and the W-8BEN-E as the one for foreign entities. [S33][S34] So an individual would normally complete a W-8BEN and a company a W-8BEN-E (*inferred*).
- **UK-specific forms.** Apple's tax page lists extra forms for Australia, Brazil, Canada, Ireland, Mexico, Singapore, South Korea, Taiwan and Thailand. The UK is not listed. [S32]
- **Refunds.** Apple may refund a customer, including one who cancels within 90 days of download, and the developer must then reimburse Apple the price (Schedule 2, section 6.3). [S1]

## 8. Enrolling as an individual or as an organisation

| | Individual | Organisation (e.g. a UK limited company) |
|---|---|---|
| Fee | 99 USD per membership year; listed at £78.99 in the UK through the Apple Developer app [S35][S36] | The same [S35][S36] |
| What Apple checks | Legal name; email, phone and address (no P.O. boxes); legal age; Apple Account with two-factor authentication. May ask for government photo ID. [S35][S37] | Legal entity status (no trade names or branches); D-U-N-S number; authority to bind the organisation; work email on the organisation's domain; a public, working website on that domain. May ask for notarised business documents. [S35][S38] |
| D-U-N-S number | Not needed | Needed. Free. Up to 5 business days from Dun & Bradstreet, then up to 2 business days to reach Apple. [S39] |
| How long | Can pay at the time of enrolling. Apple says to get in touch if no confirmation arrives within 24 hours of purchase. [S38] | D-U-N-S wait first (if the company has none), then Apple verifies and emails the next step, then payment. Apple publishes no time for its own verification. [S38][S39] |
| Seller name shown on the App Store | The person's legal name. It cannot be changed to a brand or company name. [S35][S40] | The legal entity name. A registered trade name can be set as the developer name, but only when the first app is created, and it cannot be edited later. [S35][S40] |
| EU trader details published | Address or P.O. box, phone number, email address [S41] | The address tied to the D-U-N-S number (shown automatically), plus phone number and email address [S41] |
| Moving later | Apple accepts requests to change an individual membership into an organisation one. The person must be a founder or co-founder and supply the D-U-N-S number; documents may be asked for. No time is published. [S42] | Not applicable |

**Other ways to move an app.** An app can be transferred from one developer account to another. It keeps its reviews, ratings and bundle ID, and users keep getting updates. It must have had at least one released version. Apps with subscriptions, keychain sharing or iCloud containers need extra steps. [S43][S44] For the Small Business Program, a transferred app's proceeds for that year count against both accounts. [S3]

**EU Digital Services Act trader status.** [S41]
- Every developer must declare whether they are a trader, even if they do not distribute in the EU.
- Signs of being a trader that Apple lists include making revenue from the app (paid app or in-app purchases), being VAT-registered, and acting in a business capacity. A hobbyist with no commercial aim may not be one. Apple does not decide this for the developer.
- A trader's contact details are verified by Apple and published on the app's product page in the 27 EU countries. Apple asks for a document proving the business name and address.
- If the app is not distributed on the App Store in the EU, the developer is not acting as a trader there.
- A non-trader's EU customers are told that consumer-protection rights do not apply to their contract with the developer.

**UK equivalent.** Apple's App Store Connect help lists compliance pages for the EU Digital Services Act, EU DAC7, OECD platform reporting rules, and items for Canada, Australia, China and Korea (judged by their titles). None is a UK trader-details step. [S41] UK consumer rules for online sellers say a business must give its "business name, contact details and address" before an order. [S45] How that duty is met when the sale goes through the App Store was not verified. Separately, if a developer supplies their own licence agreement instead of Apple's standard one, Apple requires it to state the developer's name, address, phone number and email. [S1]

## What this means for the decisions

These are the facts that limit the choices. They are not a recommendation.

**Pricing**
- Apple's cut is the same for all three models once the seller is in the Small Business Program: 15%. The choice of model does not change the rate.
- The "15% after year one" subscription benefit only matters outside the programme.
- The programme must be applied for, and the lower rate starts from fifteen days after the end of the fiscal month of approval. Sales made before then pay 30%.
- UK receipts per sale (*calculated*): £4.24 from £5.99; £14.16 from £19.99, at 15%.
- Over a two-year use, a £5.99 yearly subscription yields about £8.49 per retained customer; a £19.99 one-off yields £14.16 (*calculated*, 15%).
- The programme fee of £78.99 a year equals the receipts from about 19 yearly subscriptions at £5.99, or about 6 unlocks at £19.99 (*calculated*, 15%).
- Only a subscription has a built-in free trial. A one-off unlock needs a £0 "XX-day Trial" purchase handled by the app, or a freemium split.
- A subscription must show "ongoing value". Apple's stated expectation is regular feature or content updates. Nothing requires a server, but approval is at App Review's discretion.
- A subscription brings the UK subscription rules from 1 January 2027 (reminders, two cooling-off windows for a yearly plan with a trial). A one-off purchase does not (*inferred*).
- Family Sharing is optional for unlocks and subscriptions, and permanent once switched on.
- There is no route today for a UK-storefront app to link to a cheaper web checkout. A web sale is allowed only if the same item is also sold by in-app purchase and the app does not mention the website. Licence keys are barred.
- The backup add-on idea (a second paid item) is not blocked by anything read: subscriptions "may be offered alongside à la carte offerings". [S4]

**Seller**
- An individual account shows the person's legal name as the seller, worldwide, and it cannot be replaced by a brand name.
- A company account shows the company's legal name, or a registered trade name fixed at the first app.
- A company account needs a D-U-N-S number (free, about a week) and a working website and email on the company's own domain.
- A trader's contact details are published on EU product pages. For an individual that means an address or P.O. box, phone and email; for a company, the D-U-N-S address. Staying out of the EU storefronts avoids publication (*inferred* from [S41]).
- An individual account can be converted to a company one on request, or the app can be transferred after its first release. Neither has a published timescale.
- An individual account and a controlled company's account are "associated" for the Small Business Program and must be declared together.
- The fee, commission, payout timing and VAT handling are the same for both account types. The US tax form differs (W-8BEN or W-8BEN-E, *inferred*).

## Not verified

- **The full list of GBP price points.** It sits behind an App Store Connect login. £5.99 and £19.99 were confirmed as live UK prices only by example. £20.00 was not checked.
- **Exact proceeds to the penny.** The sums are calculated from the contract rule. App Store Connect shows the real figure for each price point.
- **Whether a paid-up-front app has any trial mechanism.** None was found; absence in the pages read is not proof.
- **Where Family Sharing is controlled for a paid app**, and whether it is on by default.
- **App Review's actual practice** with subscriptions for apps that run wholly on the device. Only the written rule was read.
- **How the UK subscription rules apply to App Store subscriptions** from 1 January 2027: who sends reminder notices and handles the cooling-off right, Apple or the developer. Apple's news feed says nothing on this. The 77-page government guidance was only skimmed.
- **Whether the UK subscription rules cover a one-off purchase.** Assumed not, from the definition of a subscription contract; not checked in the guidance.
- **Outcome and timing of the CMA steering requirement.** No final decision was published when read. The level of any "fair and reasonable" fee is unknown.
- **The Competition Appeal Tribunal judgment in Kent v Apple** (23 October 2025, [2025] CAT 67). The case page was read; the findings were not. It is a damages claim and does not itself change developer terms (*inferred*). [S46]
- **Commission, if any, on US-storefront link-outs.** The guideline allows the links; the fee position was not read.
- **Typical real-world enrolment times.** Apple publishes only the D-U-N-S waits and the 24-hour note. Community reports of longer waits were not checked.
- **How long an individual-to-organisation conversion takes**, and whether it changes the seller name on apps already live.
- **The web price of membership in GBP.** £78.99 is the price listed for the Apple Developer app in the UK; Apple says the web price is shown in local currency during enrolment.
- **The developer's own VAT and income-tax position** (whether App Store proceeds count towards the £90,000 threshold, how a VAT-registered seller accounts for them, sole trader versus company tax). This needs an accountant.
- **How UK trader-disclosure duties are met for App Store sales.** No Apple step exists for the UK; the legal question was not researched.
- **Which W-8 form applies** is inferred from the IRS descriptions; Apple's questionnaire decides in practice.

## Sources

Primary sources unless marked secondary. All read 17 December 2026 (some after midnight, 18 December).

- [S1] Apple Developer Program License Agreement, including Schedule 2 (sections 3.2, 3.4, 3.5, 3.8, 6.3), Exhibits A and B, and Attachments 12, 13 and 14. https://developer.apple.com/support/terms/apple-developer-program-license-agreement/
- [S2] Apple, "Auto-renewable subscriptions". https://developer.apple.com/app-store/subscriptions/
- [S3] Apple, "App Store Small Business Program". https://developer.apple.com/app-store/small-business-program/
- [S4] Apple, "App Review Guidelines" (last updated 16 October 2026), sections 3.1.1, 3.1.1(a), 3.1.2, 3.1.3. https://developer.apple.com/app-store/review/guidelines/
- [S5] Apple, "Set up introductory offers for auto-renewable subscriptions". https://developer.apple.com/help/app-store-connect/manage-subscriptions/set-up-introductory-offers-for-auto-renewable-subscriptions
- [S6] Apple, "Request and manage promo codes". https://developer.apple.com/help/app-store-connect/offer-promo-codes/request-and-manage-promo-codes
- [S7] Apple, "Create offer codes for In-App Purchases". https://developer.apple.com/help/app-store-connect/manage-in-app-purchases/create-offer-codes-for-in-app-purchases
- [S8] Apple developer news, "Enhancements to help you submit and market your apps and games", 29 October 2025. https://developer.apple.com/news/?id=gf6mgrs6
- [S9] Apple Support (UK), "What types of content can I share with my family?", published 17 September 2026. https://support.apple.com/en-gb/111114
- [S10] Apple, "Turn on Family Sharing for In-App Purchases". https://developer.apple.com/help/app-store-connect/configure-in-app-purchase-settings/turn-on-family-sharing-for-in-app-purchases
- [S11] Apple, "Supporting Family Sharing in your app". https://developer.apple.com/documentation/storekit/supporting-family-sharing-in-your-app
- [S12] UK Government, "Subscription contracts" (guidance on the subscription contracts rules, last updated 10 December 2026). https://www.gov.uk/government/publications/subscription-contracts and https://assets.publishing.service.gov.uk/media/6b198c6032c9f5eec411ecb6/subscription-contracts-rules-guidance.pdf
- [S13] CMA, "Apple's mobile platform" case page (last updated 15 December 2026). https://www.gov.uk/cma-cases/apples-mobile-platform
- [S14] CMA blog, "Improving the way Apple and Google deliver app store services and enhancing iOS interoperability in the UK", 10 February 2026. https://competitionandmarkets.blog.gov.uk/2026/02/10/improving-the-way-apple-and-google-deliver-app-store-services-and-enhancing-ios-interoperability-in-the-uk/
- [S15] CMA, "Proposed steering conduct requirement for Apple's mobile platform" (consultation, 30 June 2026). https://www.gov.uk/government/consultations/proposed-steering-conduct-requirement-for-apples-mobile-platform and https://connect.cma.gov.uk/consultations/proposed-steering-cr-apple/
- [S16] CMA, steering consultation document (paragraphs 1.6, 4.148 to 4.149, footnote 153, and the draft requirement's "Setting a Steering Fee" section). https://connect.cma.gov.uk/consultations/proposed-steering-cr-apple/supporting_documents/consultation-document-apple-steeringpdf
- [S17] Apple developer news feed (searched for UK items across 2025 and 2026), including "Update on regulated medical device apps in the European Economic Area, United Kingdom, and United States", 26 March 2026. https://developer.apple.com/news/rss/news.rss and https://developer.apple.com/news/?id=nyqbfz1y
- [S18] Apple developer news, "Changes for apps in the European Union", 18 August 2026. https://developer.apple.com/news/?id=gmws0jgp
- [S19] Apple support, "Changes for apps in the European Union". https://developer.apple.com/support/dma-and-apps-in-the-eu/
- [S20] Apple, "Set a price". https://developer.apple.com/help/app-store-connect/manage-app-pricing/set-a-price
- [S21] Apple iTunes Search API, UK storefront (queried for several search terms; returned paid apps at £5.99 and £19.99). Example query: https://itunes.apple.com/search?term=calculator&country=gb&entity=software&limit=200
- [S22] UK App Store product pages showing £5.99 (a subscription in-app purchase) and £19.99. https://apps.apple.com/gb/app/id779656557 and https://apps.apple.com/gb/app/id1169136078
- [S23] HMRC, "VAT rules for supplies of digital services to consumers" (last updated 28 March 2022). https://www.gov.uk/guidance/the-vat-rules-if-you-supply-digital-services-to-private-consumers
- [S24] UK Government, "VAT rates". https://www.gov.uk/vat-rates
- [S25] UK Government, "Register for VAT". https://www.gov.uk/register-for-vat
- [S26] Apple, "Choosing a business model". https://developer.apple.com/app-store/business-models/
- [S27] Apple, StoreKit "External purchase" documentation. https://developer.apple.com/documentation/storekit/external-purchase
- [S28] Apple, "Distributing dating apps in the Netherlands". https://developer.apple.com/support/storekit-external-entitlement/
- [S29] Secondary: Stripe UK pricing. https://stripe.com/gb/pricing
- [S30] Apple, "Overview of receiving payments". https://developer.apple.com/help/app-store-connect/getting-paid/overview-of-receiving-payments
- [S31] Apple, "Minimum payment threshold". https://developer.apple.com/help/app-store-connect/reference/reporting/minimum-payment-threshold
- [S32] Apple, "Provide tax information". https://developer.apple.com/help/app-store-connect/manage-tax-information/provide-tax-information
- [S33] IRS, "About Form W-8 BEN". https://www.irs.gov/forms-pubs/about-form-w-8-ben
- [S34] IRS, "About Form W-8 BEN-E". https://www.irs.gov/forms-pubs/about-form-w-8-ben-e
- [S35] Apple, "Become a member" (enrolment requirements and fee). https://developer.apple.com/programs/enroll/
- [S36] UK App Store listing for the Apple Developer app, in-app purchase "Apple Developer Program" at £78.99. https://apps.apple.com/gb/app/apple-developer/id640199958
- [S37] Apple, "Identity verification". https://developer.apple.com/help/account/membership/identity-verification
- [S38] Apple, "Program enrollment". https://developer.apple.com/support/enrollment/
- [S39] Apple, "D-U-N-S Number". https://developer.apple.com/support/D-U-N-S/
- [S40] Apple, "Set your developer name". https://developer.apple.com/help/app-store-connect/create-an-app-record/set-your-developer-name
- [S41] Apple, "Manage European Union Digital Services Act trader requirements" (and the list of compliance pages in the same help section). https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements/
- [S42] Apple, "Updating your account information". https://developer.apple.com/help/account/membership/updating-your-account-information
- [S43] Apple, "Overview of app transfer". https://developer.apple.com/help/app-store-connect/transfer-an-app/overview-of-app-transfer
- [S44] Apple, "App transfer criteria". https://developer.apple.com/help/app-store-connect/transfer-an-app/app-transfer-criteria
- [S45] UK Government, "Online and distance selling for businesses". https://www.gov.uk/online-and-distance-selling-for-businesses
- [S46] Competition Appeal Tribunal, case 1403/7/7/21 Dr Rachael Kent v Apple Inc. and Apple Distribution International Ltd. https://www.catribunal.org.uk/cases/14037721-dr-rachael-kent
