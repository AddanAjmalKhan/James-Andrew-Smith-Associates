import type { Faq } from "@/components/ui/FaqList";

export const damages = {
  intro: [
    "Recovering money in a trademark case depends on proof: of infringement, of harm and of the amounts involved. Courts have discretion over the remedy, and the right measure depends on the facts.",
    "The firm treats the financial case as part of the litigation plan from the first evaluation, so that evidence is gathered, preserved and presented with recovery in mind.",
  ],
  remedies: [
    { n: "i.", t: "Trademark infringement damages", d: "Monetary compensation for harm caused by infringing use, where the law and the evidence support it.", need: "A record of infringement and of the resulting harm." },
    { n: "ii.", t: "Lost profits", d: "Compensation for sales and revenue the brand owner lost because of the infringement.", need: "Sales records and proof of causation." },
    { n: "iii.", t: "Defendant’s profits", d: "The infringer’s gains, where legally recoverable.", need: "Evidence of the defendant’s sales, usually obtained in discovery." },
    { n: "iv.", t: "Reasonable royalties", d: "A license-style measure of what a fair royalty would have been, where applicable.", need: "Licensing history, comparable rates and expert input." },
  ],
  evidence: [
    { n: "01", t: "Sales and revenue records", d: "The brand owner’s financial history before and after the infringement." },
    { n: "02", t: "Defendant’s financial documentation", d: "Obtained through discovery and, where needed, third-party requests." },
    { n: "03", t: "Brand investment", d: "Evidence of marketing spend, reach and the value of the mark." },
    { n: "04", t: "Expert analysis", d: "Financial experts who translate the record into a supportable figure." },
  ],
  flow: ["Evaluate the harm", "Preserve and gather evidence", "Select the remedy theory", "Litigate or settle"],
  faqs: [
    { q: "Are damages guaranteed if infringement is found?", a: "No. A finding of infringement does not automatically result in a monetary award. Damages are never automatic or guaranteed." },
    { q: "Which type of damages applies to my case?", a: "It depends on the facts. The firm reviews the harm and the available evidence to identify the measures that fit." },
    { q: "How are damages proved?", a: "Through financial records, discovery, testimony and, often, expert analysis." },
    { q: "Can a damages claim settle?", a: "Yes. Many matters resolve through negotiated payments. No outcome is guaranteed." },
  ] satisfies Faq[],
};
