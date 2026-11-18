import type { Faq } from "@/components/ui/FaqList";

export const ttab = {
  facts: [
    { k: "Forum", v: "Administrative tribunal within the USPTO" },
    { k: "Hears", v: "Trademark opposition and cancellation proceedings and other registration disputes" },
    { k: "Decides", v: "Whether a mark may be registered, or a registration maintained" },
    { k: "Record", v: "Decided on pleadings, discovery, testimony and briefs" },
  ],
  proceedings: [
    {
      id: "opposition",
      number: "i.",
      title: "Trademark opposition proceedings",
      text: "An opposition challenges a trademark application after it is published for opposition and before a registration issues. Strict deadlines apply.",
      situations: [
        "A third party applies for a mark confusingly similar to yours",
        "A published application would block your brand’s growth",
        "A mark appears descriptive of the goods or services",
      ],
    },
    {
      id: "cancellation",
      number: "ii.",
      title: "Trademark cancellation proceedings",
      text: "A petition to cancel challenges an existing registration. The grounds available depend on how long the registration has been on the register.",
      situations: [
        "A registration stands in the way of your own application",
        "A registered mark is no longer in use",
        "A registration was obtained on an improper basis",
      ],
    },
  ],
  grounds: [
    { n: "a.", t: "Likelihood of confusion", d: "The mark so resembles a prior mark that consumers are likely to be misled." },
    { n: "b.", t: "Descriptiveness or genericness", d: "The mark merely describes the goods or services, or names them." },
    { n: "c.", t: "Abandonment or non-use", d: "The mark is no longer in use and is not intended to be resumed." },
    { n: "d.", t: "Lack of bona fide intent", d: "No genuine intent to use the mark when the application was filed." },
    { n: "e.", t: "Fraud on the USPTO", d: "A knowingly false, material statement made to obtain or keep a registration." },
    { n: "f.", t: "Dilution", d: "Impairment of a famous mark’s distinctiveness or reputation." },
  ],
  groundsNote: "Illustrative list. Content subject to review by the firm’s attorneys.",
  procedure: [
    { n: "01", t: "Pleadings", d: "A notice of opposition or petition to cancel, followed by the answer." },
    { n: "02", t: "Discovery & evidence", d: "Written requests, document production, depositions and the evidentiary record." },
    { n: "03", t: "Trial", d: "Testimony and evidence submitted during assigned trial periods." },
    { n: "04", t: "Briefing", d: "Final briefs apply the law to the record." },
    { n: "05", t: "Hearing", d: "Optional oral argument before the Board." },
    { n: "06", t: "Decision", d: "A written ruling on registrability." },
  ],
  strategy: [
    "Early assessment of claim strength and available evidence",
    "Settlement and coexistence options where they serve the client",
    "Disciplined discovery that builds the record",
    "Coordination with related court litigation",
  ],
  terms: [
    { term: "Notice of Opposition", definition: "The pleading that begins an opposition proceeding." },
    { term: "Petition to Cancel", definition: "The pleading that begins a cancellation proceeding." },
    { term: "Discovery", definition: "The exchange of information between the parties before trial." },
    { term: "Trial period", definition: "The window in which each party submits its evidence." },
  ],
  faqs: [
    { q: "What is the Trademark Trial and Appeal Board?", a: "The TTAB is the administrative tribunal within the USPTO that decides disputes over the registration of trademarks." },
    { q: "Can the TTAB award damages?", a: "No. The Board decides whether a mark may be registered. Monetary remedies are pursued in court." },
    { q: "How long does a TTAB proceeding take?", a: "[Timing to be confirmed by the firm.]" },
    { q: "Can a TTAB dispute settle?", a: "Many do. Settlement and coexistence terms can resolve a matter at any stage. No outcome is guaranteed." },
  ] satisfies Faq[],
};
