export type PracticeArea = {
  slug: string;
  number: string;
  title: string;
  summary: string;
  /** Dedicated page route when one exists; otherwise rendered by /practice-areas/[slug]. */
  href: string;
  /** Confirmed by the firm? Brief §5: list requires final confirmation. */
  confirmed: boolean;
};

export const practiceAreas: PracticeArea[] = [
  { slug: "ttab-opposition", number: "01", title: "TTAB Trademark Opposition Proceedings", summary: "Challenging a pending application before the USPTO Trademark Trial and Appeal Board.", href: "/ttab-representation#opposition", confirmed: false },
  { slug: "ttab-cancellation", number: "02", title: "TTAB Trademark Cancellation Proceedings", summary: "Seeking cancellation of an existing registration that stands in the way of a brand.", href: "/ttab-representation#cancellation", confirmed: false },
  { slug: "trademark-infringement-litigation", number: "03", title: "Trademark Infringement Litigation", summary: "Enforcement against unauthorized and confusing use of a trademark.", href: "/trademark-infringement", confirmed: false },
  { slug: "trademark-damages", number: "04", title: "Trademark Damages and Monetary Recovery", summary: "Pursuing lost profits, defendant’s profits, reasonable royalties and other monetary remedies where available.", href: "/damages-compensation", confirmed: false },
  { slug: "trademark-enforcement", number: "05", title: "Trademark Enforcement and Protection", summary: "Strategies to stop trademark misuse and protect brand rights.", href: "/practice-areas/trademark-enforcement", confirmed: false },
  { slug: "trademark-registration", number: "06", title: "Trademark Registration and Prosecution", summary: "Clearing, filing and prosecuting trademark applications.", href: "/practice-areas/trademark-registration", confirmed: false },
  { slug: "ip-litigation", number: "07", title: "Intellectual Property Litigation", summary: "Representation in intellectual property disputes.", href: "/practice-areas/ip-litigation", confirmed: false },
  { slug: "brand-protection", number: "08", title: "Brand Protection", summary: "Protecting the value and integrity of a brand.", href: "/practice-areas/brand-protection", confirmed: false },
];

/** Sections every practice page template carries (brief §5). */
export const practicePageParts = [
  "Professional introduction",
  "Explanation of the legal issue",
  "Common situations in which clients seek assistance",
  "The firm’s legal services and approach",
  "Relevant legal terminology",
  "Frequently asked questions",
  "Consultation call to action",
];

/** Generic template copy for pages that do not yet have a dedicated route. */
export const practiceDetails: Record<string, { intro: string; issue: string; situations: string[]; approach: string[]; terms: { term: string; definition: string }[]; faqs: { q: string; a: string }[] }> = {
  "trademark-enforcement": {
    intro: "Trademark rights are only as valuable as the willingness to enforce them. The firm helps brand owners respond to unauthorized use.",
    issue: "Enforcement covers the steps a brand owner may take to stop misuse of a mark, from early correspondence to formal proceedings.",
    situations: ["Another party uses a confusingly similar name or logo", "Products appear online under your mark without permission", "A former partner continues to use the mark"],
    approach: ["Review of the owner’s rights and the evidence of use", "A response matched to the dispute", "Escalation to formal proceedings where needed"],
    terms: [{ term: "Cease-and-desist letter", definition: "A written demand that a party stop an alleged infringing use." }, { term: "Likelihood of confusion", definition: "The central test: whether consumers are likely to be misled about source." }],
    faqs: [{ q: "[Placeholder]", a: "[FAQ copy to be written and approved by the firm.]" }],
  },
  "trademark-registration": {
    intro: "A well-prepared application is the first line of defense for a brand.",
    issue: "Registration and prosecution involve searching, filing and responding to USPTO examination.",
    situations: ["Launching a new brand", "Entering the US market", "Responding to an office action"],
    approach: ["Clearance review", "Application filing", "Prosecution before the USPTO"],
    terms: [{ term: "Office action", definition: "An examining attorney’s written response to an application." }],
    faqs: [{ q: "[Placeholder]", a: "[FAQ copy to be written and approved by the firm.]" }],
  },
  "ip-litigation": {
    intro: "The firm represents clients in intellectual property disputes.",
    issue: "Scope of IP litigation services is subject to confirmation by the firm. Copyright, patent, trade secret, licensing and federal appeals are included only if confirmed.",
    situations: ["Multi-claim disputes involving a brand", "Disputes that begin before the TTAB and continue in court"],
    approach: ["Early case assessment", "Evidence preservation", "Litigation or negotiated resolution"],
    terms: [{ term: "Litigation hold", definition: "A directive to preserve potentially relevant evidence." }],
    faqs: [{ q: "[Placeholder]", a: "[FAQ copy to be written and approved by the firm.]" }],
  },
  "brand-protection": {
    intro: "Brand protection combines registration, monitoring and enforcement.",
    issue: "Protecting a brand is ongoing: rights must be secured, watched and defended.",
    situations: ["Growing brands with expanding product lines", "E-commerce sellers facing marketplace misuse"],
    approach: ["Portfolio review", "Monitoring strategy", "Targeted enforcement"],
    terms: [{ term: "Trademark portfolio", definition: "The collection of marks a business owns or uses." }],
    faqs: [{ q: "[Placeholder]", a: "[FAQ copy to be written and approved by the firm.]" }],
  },
};
