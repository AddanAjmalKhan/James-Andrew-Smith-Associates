/**
 * Insights (brief §9).
 *
 * TOPICS were chosen after reviewing two third-party trademark blogs supplied by the
 * project lead (trademarklawyerfirm.com and radalegal.com). The WORDING below is original:
 * nothing is copied from those sites, firm newsletters and self-promotional posts were left
 * out, and firm-specific stories were not reused.
 *
 * Every article is a DRAFT: general information only, to be reviewed and approved by the
 * firm's attorneys before publication. Dates and authors stay as placeholders until supplied.
 * Verify fees, deadlines and rules against current USPTO guidance before publishing.
 */
export const articleCategories = [
  "TTAB Updates",
  "Trademark Law",
  "USPTO Developments",
  "Trademark Infringement",
  "Intellectual Property Litigation",
  "Damages and Compensation",
] as const;

export type ArticleCategory = (typeof articleCategories)[number];

export type ArticleSection = { heading: string; text: string[] };

export type Article = {
  slug: string;
  title: string;
  category: ArticleCategory;
  excerpt: string;
  keyPoints: string[];
  sections: ArticleSection[];
  date: string | null;
  author: string | null;
  /** True until the firm's attorneys approve the text. */
  draft: boolean;
  /** Stock photograph (Unsplash). See public/images/CREDITS.md. */
  image: string;
  imageAlt: string;
};

const base = { date: null, author: null, draft: true } as const;

const img = {
  ttab: { image: "/images/insight-ttab.jpg", imageAlt: "A person reviewing a legal document" },
  library: { image: "/images/ttab-library.jpg", imageAlt: "A law library with a spiral staircase" },
  docs: { image: "/images/ttab-documents.jpg", imageAlt: "A person reviewing and signing documents" },
  books: { image: "/images/insight-trademark-law.jpg", imageAlt: "Shelves of law reference books" },
  shelves: { image: "/images/hero-law-books.jpg", imageAlt: "Shelves of bound law reports" },
  hall: { image: "/images/practice-reading-room.jpg", imageAlt: "A grand law library reading hall" },
  uspto: { image: "/images/insight-uspto.jpg", imageAlt: "Modern concrete and timber office building" },
  office: { image: "/images/about-office.jpg", imageAlt: "Light-filled office corridor with glass partitions" },
  city: { image: "/images/about-conference-la.jpg", imageAlt: "Conference table overlooking the Los Angeles skyline" },
  stamp: { image: "/images/insight-infringement.jpg", imageAlt: "A wooden stamp resting on a legal document" },
  seal: { image: "/images/infringement-seal.jpg", imageAlt: "A gold embossed seal" },
  meeting: { image: "/images/contact-meeting.jpg", imageAlt: "Colleagues working together at a table" },
  papers: { image: "/images/insight-litigation.jpg", imageAlt: "Two people reviewing papers at a table" },
  desk: { image: "/images/insight-damages.jpg", imageAlt: "Documents and a laptop on a wooden desk" },
  coins: { image: "/images/damages-coins.jpg", imageAlt: "Stacks of gold coins" },
} as const;

export const articles: Article[] = [
  /* ───────────── TTAB Updates ───────────── */
  {
    ...base, ...img.library,
    slug: "official-gazette-publication",
    title: "Published in the Official Gazette: what it means for your mark",
    category: "TTAB Updates",
    excerpt: "Publication opens a window in which others may challenge an application. Here is how that window works and why brand owners watch it.",
    keyPoints: [
      "Publication follows approval by the examining attorney and opens an opposition period.",
      "Anyone who believes they would be harmed by registration may oppose or ask for more time.",
      "Brand owners can watch the Gazette to spot conflicting applications early.",
    ],
    sections: [
      { heading: "What publication is", text: ["Once an examining attorney at the USPTO finds an application registrable, the mark is published in the Official Gazette. Publication is the public notice step: it tells the market that a party wants to register the mark and gives others a chance to object."] },
      { heading: "The opposition window", text: ["The opposition period is generally thirty days from publication, and a party may ask for extensions in certain circumstances. If no opposition is filed, a use-based application moves toward registration, while an intent-to-use application receives a notice of allowance.", "If a challenger files a notice of opposition, the dispute moves to the Trademark Trial and Appeal Board, where it is decided on the record."] },
      { heading: "Why monitoring matters", text: ["A conflicting mark that is published and left unchallenged can become a registered obstacle later. Watching the Gazette for similar marks lets a brand owner act within the window, when the options are broadest."] },
    ],
  },
  {
    ...base, ...img.ttab,
    slug: "what-the-ttab-decides",
    title: "What the TTAB decides, and when a dispute belongs there",
    category: "TTAB Updates",
    excerpt: "The Board decides whether a mark may be registered. It does not award damages or issue injunctions. Knowing the difference shapes strategy.",
    keyPoints: [
      "The TTAB is an administrative tribunal within the USPTO.",
      "It decides registrability: oppositions, cancellations and appeals from refusals.",
      "Damages and injunctions are matters for the courts.",
    ],
    sections: [
      { heading: "A forum for registration disputes", text: ["The Trademark Trial and Appeal Board hears disputes about whether a mark may be registered or whether an existing registration should stay on the register. Cases are decided on a written record built through pleadings, discovery, testimony and briefs."] },
      { heading: "What it cannot do", text: ["The Board cannot award monetary damages or order a party to stop using a mark. Those remedies are available in court, which is why some disputes run in both forums or move to court when relief beyond registration is needed."] },
      { heading: "Choosing the forum", text: ["The right forum depends on the goal: stopping a registration, removing one, or stopping use and recovering money. An early assessment of the claim and the evidence usually settles the question."] },
    ],
  },
  {
    ...base, ...img.books,
    slug: "opposition-or-cancellation",
    title: "Opposition or cancellation: choosing the right path",
    category: "TTAB Updates",
    excerpt: "Both challenge a registration claim before the Board, but they apply at different moments and under different time limits.",
    keyPoints: [
      "An opposition targets a published application, before registration.",
      "A cancellation targets a registration that already exists.",
      "Timing affects which grounds remain available.",
    ],
    sections: [
      { heading: "Two proceedings, one question", text: ["Both proceedings ask whether a mark should be on the register. The difference is timing. An opposition is filed during the publication window. A petition to cancel is filed against a registered mark."] },
      { heading: "Grounds and time limits", text: ["Common grounds include likelihood of confusion, descriptiveness and non-use. Some grounds are available for only a limited number of years after registration, while others, such as abandonment, can be raised at any time. Missing the opposition window therefore does not always close the door."] },
      { heading: "Preparing the record", text: ["In either proceeding, success depends on evidence: proof of priority, of use and of the likelihood of harm. Preserving that evidence before filing saves time later."] },
    ],
  },
  {
    ...base, ...img.shelves,
    slug: "abandoned-trademarks",
    title: "Abandoned trademarks: when non-use ends a brand’s rights",
    category: "TTAB Updates",
    excerpt: "A mark that is no longer used, with no intent to resume, can lose protection. The consequences reach both owners and challengers.",
    keyPoints: [
      "Abandonment means stopping use with no intent to resume.",
      "Three consecutive years of non-use is generally treated as prima facie evidence.",
      "Abandonment can be a ground for cancellation.",
    ],
    sections: [
      { heading: "What counts as abandonment", text: ["Trademark rights come from use. When use stops and the owner does not intend to resume, the mark may be treated as abandoned. The law generally presumes abandonment after three consecutive years of non-use, though an owner can rebut that with evidence of intent to resume."] },
      { heading: "Why it matters in disputes", text: ["A registration for a mark that is not in use can be challenged. For a brand owner facing a blocking registration, proof of non-use can open a path to cancellation. For a registrant, regular documented use is the best protection."] },
      { heading: "Practical steps", text: ["Owners should keep records of continuing use. Challengers should gather evidence of the registrant’s activity, including its website, products and sales channels, before filing."] },
    ],
  },

  /* ───────────── Trademark Law ───────────── */
  {
    ...base, ...img.docs,
    slug: "trademark-specimens",
    title: "Trademark specimens: proving your mark is in real use",
    category: "Trademark Law",
    excerpt: "A specimen is the real-world example that shows a mark in use. Many applications stall here, often over avoidable problems.",
    keyPoints: [
      "A specimen must show the mark as actually used with the goods or services.",
      "Mock-ups, ads that do not allow a purchase, and mismatched marks draw refusals.",
      "The mark on the specimen should match the mark in the application.",
    ],
    sections: [
      { heading: "What a specimen is", text: ["A specimen is a sample showing how a mark is used in commerce. For goods, it is typically a label, tag, packaging or a web page where the product can be ordered. For services, it is material showing the mark in connection with services that are actually being offered."] },
      { heading: "Common problems", text: ["Frequent refusals involve digitally created mock-ups, material that is only advertising for goods, specimens where the mark appears merely as decoration, and marks that differ from the application drawing."] },
      { heading: "Preparing a good one", text: ["Use real, current materials, make sure the mark is clear and matches the application, and show the connection between the mark and the goods or services. Keeping dated examples of use also helps at renewal."] },
    ],
  },
  {
    ...base, ...img.hall,
    slug: "filing-basis",
    title: "Choosing a filing basis: use in commerce or intent to use",
    category: "Trademark Law",
    excerpt: "The filing basis decides what you must prove and when. Choosing it correctly avoids delays and weakened rights.",
    keyPoints: [
      "Section 1(a) applies to marks already in use in commerce.",
      "Section 1(b) applies to marks with a bona fide intent to use.",
      "Foreign-based applicants may rely on additional bases.",
    ],
    sections: [
      { heading: "In use or about to be", text: ["An applicant whose mark is already in use in commerce files under Section 1(a) and submits a specimen with the application. An applicant with a genuine plan to use the mark files under Section 1(b) and later submits proof of use before registration."] },
      { heading: "Why the choice matters", text: ["An intent-to-use filing can secure an earlier filing date for priority purposes, but registration depends on later proof of use. A use-based filing requires that the use already exists for all listed goods and services."] },
      { heading: "International filers", text: ["Applicants from other countries may be able to base an application on a foreign registration or on an international registration, each with its own requirements. Counsel can help match the basis to the business plan."] },
    ],
  },
  {
    ...base, ...img.books,
    slug: "distinctiveness",
    title: "Distinctiveness: why some brand names are easier to protect",
    category: "Trademark Law",
    excerpt: "Trademark strength runs along a spectrum, from generic terms that cannot be protected to invented words that can.",
    keyPoints: [
      "Marks range from generic and descriptive to suggestive, arbitrary and fanciful.",
      "Descriptive terms may qualify later through acquired distinctiveness.",
      "Stronger marks are generally easier to register and enforce.",
    ],
    sections: [
      { heading: "The spectrum", text: ["Generic terms name the product itself and cannot be owned. Descriptive terms describe a feature and are protectable only with proof of secondary meaning. Suggestive, arbitrary and fanciful marks are inherently distinctive and can be registered without that proof."] },
      { heading: "Acquired distinctiveness", text: ["A descriptive mark may become protectable once consumers come to associate it with a single source. Evidence can include long and substantially exclusive use, sales, advertising and consumer recognition."] },
      { heading: "Choosing a name", text: ["Picking a more distinctive name at the outset usually lowers cost and risk. A brief clearance review before launch is far less expensive than a rebrand."] },
    ],
  },
  {
    ...base, ...img.meeting,
    slug: "common-law-rights",
    title: "Common law trademark rights: protection without registration",
    category: "Trademark Law",
    excerpt: "Use alone can create rights, but they are narrower than a federal registration. Understanding the gap helps owners decide when to register.",
    keyPoints: [
      "Rights can arise from use, without any registration.",
      "Common law rights are generally limited to the area of actual use and reputation.",
      "Federal registration adds nationwide priority and stronger enforcement tools.",
    ],
    sections: [
      { heading: "Rights from use", text: ["In the United States, a party that is first to use a mark in connection with goods or services can acquire rights in the area where the mark is used and known. No filing is required for those rights to exist."] },
      { heading: "The limits", text: ["Unregistered rights are generally confined to a geographic area and are harder to prove. Evidence of use, reputation and the extent of the territory must be assembled in any dispute."] },
      { heading: "What registration adds", text: ["Federal registration provides notice nationwide, a presumption of validity and ownership, and access to additional remedies. Many brand owners register once a mark has real commercial value."] },
    ],
  },
  {
    ...base, ...img.office,
    slug: "trademark-duration-and-renewal",
    title: "How long a trademark lasts, and how to keep it alive",
    category: "Trademark Law",
    excerpt: "A registration can last indefinitely, but only with timely maintenance filings. Missed deadlines can end it.",
    keyPoints: [
      "Registrations can be renewed indefinitely in ten-year periods.",
      "A maintenance declaration is due between the fifth and sixth year.",
      "Deadlines have limited grace periods, and missing them can cancel the registration.",
    ],
    sections: [
      { heading: "A registration is a maintenance commitment", text: ["A U.S. registration does not expire on a fixed date if it is maintained. An owner must file a declaration of continued use between the fifth and sixth year after registration, and then combined filings at ten-year intervals to keep the registration in force."] },
      { heading: "Deadlines and scams", text: ["Grace periods are short, and a missed deadline can lead to cancellation. Owners should also be wary of unofficial mailings that imitate USPTO notices; official correspondence comes from the USPTO."] },
      { heading: "Keeping records", text: ["Maintaining a calendar of deadlines and dated evidence of use makes each filing simpler, and supports the registration if it is ever challenged."] },
    ],
  },
  {
    ...base, ...img.shelves,
    slug: "copyright-trademark-patent",
    title: "Copyright, trademark and patent: what each one protects",
    category: "Trademark Law",
    excerpt: "The three are often confused. Each protects a different kind of asset and works in a different way.",
    keyPoints: [
      "Trademarks protect brand identifiers such as names, logos and slogans.",
      "Copyrights protect original creative works.",
      "Patents protect inventions.",
    ],
    sections: [
      { heading: "Three different assets", text: ["A trademark identifies the source of goods or services. A copyright protects original works of authorship, such as writing, images and software. A patent protects new and useful inventions."] },
      { heading: "How protection works", text: ["Trademark rights depend on use and can last as long as the mark is used and maintained. Copyright arises when a work is fixed in a tangible form and lasts for a fixed term. Patents are granted after examination and last for a limited period."] },
      { heading: "Overlap", text: ["One product can involve all three: a patented design, a copyrighted manual and a trademarked name. A coordinated approach avoids gaps. Where the firm’s service list is confirmed, only the practice areas it covers will be offered."] },
    ],
  },
  {
    ...base, ...img.seal,
    slug: "non-traditional-trademarks",
    title: "Beyond names and logos: what else can be a trademark",
    category: "Trademark Law",
    excerpt: "Sounds, scents, colors and shapes can sometimes be protected, but they face a higher bar.",
    keyPoints: [
      "Non-traditional marks must function as source identifiers.",
      "They often require proof that consumers recognize them.",
      "Features that are functional cannot be protected as trademarks.",
    ],
    sections: [
      { heading: "A wider field", text: ["Trademark law can cover more than words and logos. Distinctive sounds, colors, packaging shapes and, in rare cases, scents can qualify if consumers see them as pointing to a single source."] },
      { heading: "Higher hurdles", text: ["These marks are generally not seen as inherently distinctive, so applicants typically must show acquired distinctiveness. A feature that is essential to how a product works, or affects its cost or quality, is treated as functional and cannot be registered."] },
      { heading: "Planning", text: ["A brand owner with a distinctive non-word asset should document how it is used and promoted from the start, since that record becomes the core evidence."] },
    ],
  },
  {
    ...base, ...img.uspto,
    slug: "domain-names-as-trademarks",
    title: "Can a domain name be a trademark?",
    category: "Trademark Law",
    excerpt: "A domain registration and a trademark are different things. A domain can become a mark when it works as a brand.",
    keyPoints: [
      "A domain that serves only as an address is not a trademark.",
      "A domain that identifies a business as a brand can be registered.",
      "Registering a domain name does not create trademark rights by itself.",
    ],
    sections: [
      { heading: "Address versus brand", text: ["Registering a domain with a registrar gives control over a web address, not rights in a brand. Trademark protection depends on whether the name functions to identify the source of goods or services."] },
      { heading: "Generic and descriptive domains", text: ["A name made of a generic term plus a top-level domain is not automatically generic or automatically protectable. The question is whether consumers perceive it as a brand, and the Supreme Court has confirmed that this must be decided on the evidence for each term."] },
      { heading: "Disputes", text: ["Where another party registers a confusing domain, remedies can include domain dispute procedures or trademark claims, depending on the facts."] },
    ],
  },
  {
    ...base, ...img.city,
    slug: "geographic-terms-in-trademarks",
    title: "Using a city or region in your brand name",
    category: "Trademark Law",
    excerpt: "Adding a place name can feel natural, but it often makes a mark harder to protect. The rules turn on how consumers will read it.",
    keyPoints: [
      "Terms that primarily describe where goods come from may be refused.",
      "The analysis looks at whether consumers would expect goods from that place.",
      "Combining a place name with a distinctive element can improve the position.",
    ],
    sections: [
      { heading: "Why place names are risky", text: ["A geographic term used to describe where goods or services originate is generally treated as descriptive. Competitors in the same area may need to use it truthfully, so no single business can own it."] },
      { heading: "How examiners look at it", text: ["The key questions are whether the place is known for the goods or services and whether consumers would reasonably expect a connection to it. A place name that is obscure for the goods, or that is used in a way that does not describe origin, may be treated differently."] },
      { heading: "Better options", text: ["Pairing a geographic element with a distinctive word, or relying on evidence of acquired distinctiveness over time, can help. A short clearance review before settling on the name is advisable."] },
    ],
  },
  {
    ...base, ...img.office,
    slug: "international-trademark-protection",
    title: "Protecting your brand beyond the United States",
    category: "Trademark Law",
    excerpt: "U.S. rights stop at the border. Businesses that sell abroad should plan filings in each market that matters.",
    keyPoints: [
      "Trademark rights are generally territorial.",
      "Priority periods and international systems can streamline multi-country filings.",
      "Local requirements and counsel are often needed.",
    ],
    sections: [
      { heading: "Territorial rights", text: ["A U.S. registration protects a brand in the United States only. Companies that manufacture, sell or advertise in other countries need protection there as well, and early filing helps avoid conflicts with local parties."] },
      { heading: "Tools for multi-country filing", text: ["Treaties allow a first filing to support a later filing in other member countries within a defined period, and an international system allows one application to designate multiple countries. Each country then applies its own law."] },
      { heading: "Service coverage", text: ["Where and how the firm assists with filings outside the United States, including Canada and the United Kingdom, is subject to verification of its service arrangements and authorizations."] },
    ],
  },
  {
    ...base, ...img.desk,
    slug: "buying-and-selling-trademarks",
    title: "Buying or selling a trademark: assignments and due diligence",
    category: "Trademark Law",
    excerpt: "A trademark cannot simply be sold on its own. A valid transfer must carry the goodwill the mark represents.",
    keyPoints: [
      "An assignment should transfer the goodwill connected with the mark.",
      "Intent-to-use applications have restrictions on transfer.",
      "Recording the assignment with the USPTO keeps the chain of title clear.",
    ],
    sections: [
      { heading: "Goodwill goes with the mark", text: ["A mark stands for the quality and reputation of a business. A transfer made without the underlying goodwill can be challenged as an invalid assignment in gross, which can put the rights at risk."] },
      { heading: "Restrictions and records", text: ["Special limits apply to assigning pending intent-to-use applications before use begins. After any transfer, the assignment should be recorded with the USPTO so that ownership records are accurate."] },
      { heading: "Due diligence", text: ["A buyer should confirm ownership, check that the mark is in use and maintained, and look for disputes or liens. A seller should be ready to show a clean record."] },
    ],
  },

  {
    ...base, ...img.meeting,
    slug: "first-time-trademark-filing-guide",
    title: "Your first trademark filing: the process step by step",
    category: "Trademark Law",
    excerpt: "From the first search to a maintained registration, the process has clear stages. Knowing them removes much of the uncertainty.",
    keyPoints: [
      "A clearance search comes before filing, not after.",
      "Examination can produce an office action that needs a timely response.",
      "Registration is followed by ongoing maintenance filings.",
    ],
    sections: [
      { heading: "Before you file", text: ["A search for similar marks and a review of how the name will be read by consumers help identify problems early. Decisions made at this stage include which goods and services to list, which classes to file in, and whether the filing basis is use in commerce or intent to use."] },
      { heading: "Examination and publication", text: ["After filing, an examining attorney reviews the application. If there are issues, the USPTO issues an office action with a deadline to respond. Once the application is approved, the mark is published for opposition, and a registration or notice of allowance follows if no one objects."] },
      { heading: "After registration", text: ["Registration is not the end. Owners must file maintenance documents at set intervals, keep using the mark, and watch for conflicting filings. A simple calendar of deadlines keeps the registration in force."] },
    ],
  },
  {
    ...base, ...img.city,
    slug: "protect-your-brand-early",
    title: "Why the timing of trademark protection matters",
    category: "Trademark Law",
    excerpt: "The earlier a brand is searched, filed and documented, the more options it keeps. Waiting can mean a costly rebrand.",
    keyPoints: [
      "An earlier filing date can help establish priority.",
      "Unprotected brands risk conflicts with later users or filers.",
      "A rebrand after growth is usually far more expensive than early clearance.",
    ],
    sections: [
      { heading: "Priority and risk", text: ["Trademark disputes often turn on who has rights first. Filing early, and keeping dated evidence of use, strengthens a brand owner’s position if another party later adopts a similar name."] },
      { heading: "The cost of waiting", text: ["A brand that has grown without protection can face a demand to stop using its name, or find that someone else holds a registration that blocks it. Changing names after building recognition affects signage, packaging, marketing and customer trust."] },
      { heading: "Practical steps", text: ["Search before launch, file once the name is chosen, use the mark consistently and keep records. For brands with plans to expand, consider the markets where protection will be needed."] },
    ],
  },
  {
    ...base, ...img.seal,
    slug: "trademarks-as-a-business-asset",
    title: "Trademarks as a business asset when you scale",
    category: "Trademark Law",
    excerpt: "As a business grows, its name and logo carry more value. Registered rights make that value easier to defend, license and sell.",
    keyPoints: [
      "A registered mark can be licensed, assigned and used as part of a business’s value.",
      "Consistent use across teams and markets protects the mark.",
      "Investors and buyers often review trademark ownership during due diligence.",
    ],
    sections: [
      { heading: "A growing asset", text: ["Customers connect a business’s reputation with its name and logo. Registration helps secure the exclusive right to use that identity for the registered goods and services, which supports growth into new products and markets."] },
      { heading: "Managing use as you expand", text: ["As teams, partners and licensees multiply, the mark must be used consistently and within agreed limits. Licenses should include quality control so rights are not weakened."] },
      { heading: "Due diligence", text: ["Investors and acquirers commonly examine who owns the marks, whether they are registered and maintained, and whether any disputes exist. Clean records make transactions smoother."] },
    ],
  },

  /* ───────────── USPTO Developments ───────────── */
  {
    ...base, ...img.uspto,
    slug: "uspto-fee-changes-january-2025",
    title: "USPTO trademark fee changes effective January 2025",
    category: "USPTO Developments",
    excerpt: "The USPTO consolidated its application fee options and added surcharges for incomplete or custom filings. Careful preparation now saves money.",
    keyPoints: [
      "A single base application fee replaced the earlier two-tier structure.",
      "Surcharges apply to insufficient information, free-form descriptions and lengthy descriptions.",
      "Using the USPTO’s ID Manual avoids the free-form surcharge.",
    ],
    sections: [
      { heading: "A simpler base fee", text: ["Effective January 18, 2025, the USPTO replaced its separate lower-cost and standard application options with one base application fee, charged per class of goods or services."] },
      { heading: "New surcharges", text: ["Surcharges now apply when an application lacks required information, when goods and services are described in free-form text rather than selected from the USPTO’s Trademark ID Manual, and when a description runs beyond a set character length."] },
      { heading: "What to do", text: ["Prepare the application fully, pick descriptions from the ID Manual where they fit, and keep descriptions concise. [Verify all current fee amounts against the USPTO fee schedule before publication.]"] },
    ],
  },
  {
    ...base, ...img.docs,
    slug: "office-action-response-deadline",
    title: "Responding to an office action: the three-month deadline",
    category: "USPTO Developments",
    excerpt: "The time to respond to a trademark office action was shortened. Knowing the window and the extension option helps avoid abandonment.",
    keyPoints: [
      "The response period is three months from the issue date.",
      "One three-month extension is available for a fee.",
      "A missed deadline can abandon the application.",
    ],
    sections: [
      { heading: "What changed", text: ["The USPTO shortened the response period for most trademark office actions from six months to three months. An applicant may request a single three-month extension, for a fee, before the period ends."] },
      { heading: "Planning a response", text: ["Office actions can raise issues such as likelihood of confusion, descriptiveness or problems with the specimen or identification. Each needs a considered response, so the deadline should be calendared the moment the action arrives."] },
      { heading: "Risk of delay", text: ["If no response is filed in time, the application is generally abandoned. [Confirm the current extension fee and rules before publication.]"] },
    ],
  },
  {
    ...base, ...img.ttab,
    slug: "post-registration-audits",
    title: "USPTO post-registration audits: what triggers scrutiny",
    category: "USPTO Developments",
    excerpt: "The USPTO checks some maintenance filings for proof of use. Accurate identifications and genuine specimens are the best defense.",
    keyPoints: [
      "Audits can require proof of use for additional goods or services.",
      "Items without proof are removed from the registration.",
      "Digitally altered or unsupported specimens attract attention.",
    ],
    sections: [
      { heading: "Why audits exist", text: ["To keep the register accurate, the USPTO reviews certain post-registration filings and may ask the owner to prove use for goods or services beyond those initially supported."] },
      { heading: "What draws attention", text: ["Reports indicate that review is increasingly directed rather than random, with concerns such as altered specimens and registrations that list many goods or services. Broad identifications raise the risk that some items are not actually in use."] },
      { heading: "Preparing", text: ["Keep dated evidence of use for each listed item, review identifications before each maintenance filing, and delete anything that is no longer in use."] },
    ],
  },

  /* ───────────── Trademark Infringement ───────────── */
  {
    ...base, ...img.stamp,
    slug: "spotting-brand-misuse",
    title: "Spotting brand misuse before it spreads",
    category: "Trademark Infringement",
    excerpt: "Early detection keeps options open. A few routine checks can show where a mark is being used without permission.",
    keyPoints: [
      "Misuse can appear online, on marketplaces, in ads and in domain names.",
      "Evidence should be preserved as soon as misuse is found.",
      "The best response depends on the facts and the other party.",
    ],
    sections: [
      { heading: "Where misuse appears", text: ["Common places include online marketplaces, social media accounts, search advertising, domain names and look-alike packaging. Even small, early uses can grow into larger confusion."] },
      { heading: "Document before acting", text: ["Capture dated screenshots, URLs, listings and sales information. Clear evidence supports every later step, from a platform complaint to a demand letter to a lawsuit."] },
      { heading: "Choosing a response", text: ["Responses range from a polite letter to platform takedowns to formal proceedings. The right choice depends on the strength of the rights, the harm and the cost."] },
    ],
  },

  /* ───────────── Intellectual Property Litigation ───────────── */
  {
    ...base, ...img.papers,
    slug: "preparing-for-trial",
    title: "Preparing a trademark case for trial",
    category: "Intellectual Property Litigation",
    excerpt: "Trial preparation begins long before trial. A disciplined record gives leverage at every stage, including settlement.",
    keyPoints: [
      "Evidence is gathered and preserved from the first assessment.",
      "Discovery and expert work shape the case.",
      "Preparation supports settlement as much as trial.",
    ],
    sections: [
      { heading: "Start with the record", text: ["A trademark case turns on evidence of ownership, use, likelihood of confusion and harm. Gathering and preserving that evidence early prevents gaps later."] },
      { heading: "Discovery and experts", text: ["Discovery tests each side’s claims through documents and testimony. Surveys and financial experts can be important, depending on the issues."] },
      { heading: "Leverage for settlement", text: ["A case that is prepared as though it will be tried tends to produce better settlement discussions, since both sides understand the strengths of the record."] },
    ],
  },
  {
    ...base, ...img.shelves,
    slug: "preliminary-injunctions-in-trademark-cases",
    title: "Preliminary injunctions in trademark cases",
    category: "Intellectual Property Litigation",
    excerpt: "A court can sometimes stop a use while the case continues. Speed and evidence decide whether that relief is realistic.",
    keyPoints: [
      "A preliminary injunction is interim relief while the case proceeds.",
      "Courts generally weigh likelihood of success and harm that money cannot repair.",
      "Delay in seeking relief can weaken the request.",
    ],
    sections: [
      { heading: "Interim relief", text: ["A preliminary injunction asks a court to stop or limit a use before final judgment. It is an extraordinary remedy, so the party asking must make a strong showing."] },
      { heading: "The usual factors", text: ["Courts generally consider the likelihood of success on the merits, the risk of irreparable harm, the balance of hardships and the public interest. Federal law now provides a rebuttable presumption of irreparable harm in some trademark cases once likely success is shown."] },
      { heading: "Timing", text: ["Waiting a long time after learning of the use can suggest the harm is not urgent. Moving promptly, with organized evidence, makes the request more credible."] },
    ],
  },

  /* ───────────── Damages and Compensation ───────────── */
  {
    ...base, ...img.coins,
    slug: "profits-and-royalties",
    title: "How courts approach profits and royalties in trademark cases",
    category: "Damages and Compensation",
    excerpt: "Monetary relief is never automatic. Courts consider the facts, the evidence and what outcome is fair.",
    keyPoints: [
      "Remedies can include the plaintiff’s losses, the defendant’s profits and royalties.",
      "The court has discretion over what is appropriate.",
      "Strong financial evidence is essential.",
    ],
    sections: [
      { heading: "Several possible measures", text: ["Depending on the case, monetary relief may be measured by the brand owner’s lost profits, by the infringer’s profits where recoverable, or by a reasonable royalty. Courts may also consider other relief where the law allows."] },
      { heading: "Discretion and proof", text: ["Awards are not automatic. The court looks at the facts, the conduct of the parties and the quality of the evidence, and may adjust the outcome to what it considers just."] },
      { heading: "Building the case", text: ["Sales records, the defendant’s financial information obtained in discovery, and expert analysis are central. Planning for them early makes the financial case more credible. No outcome is guaranteed."] },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const readMinutes = (a: Article) => {
  const words = a.sections.flatMap((s) => s.text).join(" ").split(/\s+/).length + a.keyPoints.join(" ").split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
};
