import type { Faq } from "@/components/ui/FaqList";

export const infringement = {
  overview: [
    "Trademark infringement generally occurs when another party uses a mark that is likely to cause confusion about the source of goods or services.",
    "The question is not whether the marks are identical, but whether consumers are likely to be misled. Courts weigh factors such as the strength of the mark, similarity, relatedness of the goods and evidence of actual confusion.",
  ],
  situations: [
    { n: "01", t: "Unauthorized trademark use", d: "A third party uses your mark or a confusingly similar one without permission." },
    { n: "02", t: "Brand misuse", d: "Your name or logo is used in ways that mislead customers." },
    { n: "03", t: "Counterfeit and look-alike goods", d: "Products sold under a mark that is not the owner’s." },
    { n: "04", t: "Online and marketplace misuse", d: "Listings, storefronts and domains that trade on your brand." },
  ],
  enforcement: [
    { n: "Stage 01", t: "Evaluate", d: "Assess your rights, the use and the evidence." },
    { n: "Stage 02", t: "Demand", d: "Cease-and-desist correspondence and negotiation." },
    { n: "Stage 03", t: "Platform action", d: "Takedowns and complaints where appropriate." },
    { n: "Stage 04", t: "Litigate", d: "Court action when other steps do not resolve the dispute." },
  ],
  remedies: [
    { t: "Injunctive relief", d: "Court orders to stop the infringing use." },
    { t: "Monetary damages", d: "Measures such as lost profits, defendant’s profits and reasonable royalties, where applicable." },
    { t: "Settlement terms", d: "Negotiated payments and restrictions on use." },
  ],
  faqs: [
    { q: "How do I know if my trademark has been infringed?", a: "The central question is likelihood of confusion. A review of the marks, the goods and the market is the first step." },
    { q: "Will a cease-and-desist letter be enough?", a: "Sometimes. The right response depends on the dispute. No outcome is guaranteed." },
    { q: "How long does infringement litigation take?", a: "[Timing to be confirmed by the firm.]" },
  ] satisfies Faq[],
};
