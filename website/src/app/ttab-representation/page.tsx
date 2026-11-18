import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Section } from "@/components/ui/Section";
import { Heading, Eyebrow } from "@/components/ui/Heading";
import { FaqList } from "@/components/ui/FaqList";
import { Photo } from "@/components/ui/Photo";
import { Carousel } from "@/components/ui/Carousel";
import { InlineCta } from "@/components/sections/InlineCta";
import { buildMetadata } from "@/lib/metadata";
import { ttab } from "@/data/pages/ttab";

export const metadata = buildMetadata({
  title: "TTAB Attorney | Trademark Opposition & Cancellation Lawyer",
  description: "Representation in USPTO Trademark Trial and Appeal Board opposition and cancellation proceedings: pleadings, discovery, evidence, briefing and hearings.",
  path: "/ttab-representation",
});

export default function TtabPage() {
  return (
    <>
      <PageHero
        tone="dark" crumb="TTAB Representation" eyebrow="Priority practice · USPTO Trademark Trial and Appeal Board"
        title="Trademark disputes decided" em="on the record."
        lead="Representation in TTAB opposition and cancellation proceedings: the pleadings, the discovery, the evidence and the briefs that decide who holds the registration."
        image={{ src: "/images/ttab-library.jpg", alt: "A law library with a spiral staircase and reading desks" }}
      />

      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <Heading eyebrow="01 — The Board" em="Trademark Trial and Appeal Board?">What is the USPTO</Heading>
            <p className="lead mt-7">The TTAB is the administrative tribunal within the United States Patent and Trademark Office that hears disputes over the registration of trademarks. It decides whether a mark may be registered, or whether an existing registration should be cancelled.</p>
            <p className="prose-body mt-5">It does not award damages or issue injunctions; those belong to the courts. A TTAB decision can nevertheless determine who may register a mark and shape later litigation.</p>
          </div>
          <dl className="self-start border border-charcoal/20">
            {ttab.facts.map((f) => (
              <div key={f.k} className="flex justify-between gap-5 border-b border-charcoal/15 px-6 py-5 last:border-b-0">
                <dt className="w-[36%] shrink-0 text-xs font-bold uppercase tracking-[0.14em] text-champagne-deep">{f.k}</dt>
                <dd className="flex-1 text-[15px] leading-relaxed">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="soft">
        <Heading eyebrow="02 — Opposition & Cancellation" em="the right moment to act.">Opposition or cancellation:</Heading>
        <div className="mt-14 grid gap-0.5 bg-charcoal/20 lg:grid-cols-2">
          {ttab.proceedings.map((p) => (
            <article key={p.id} id={p.id} className="scroll-mt-28 bg-ivory p-8 md:p-14">
              <p className="font-serif text-xl italic text-champagne-deep">{p.number}</p>
              <h3 className="mt-4 text-[clamp(1.9rem,2.8vw,2.5rem)] font-medium leading-[1.05]">{p.title}</h3>
              <p className="prose-body mt-5 text-base">{p.text}</p>
              <Eyebrow className="mt-8 text-[11px]">Common situations</Eyebrow>
              <ul className="mt-3.5">
                {p.situations.map((s) => <li key={s} className="prose-body border-t border-charcoal/15 py-3">{s}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="charcoal">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <Heading eyebrow="03 — Grounds" em="and cancellation.">Grounds for opposition</Heading>
            <p className="lead mt-7">A claim must rest on a recognized legal ground and be proved on the evidence. Availability depends on the facts and the timing.</p>
            <p className="mt-7 text-xs leading-relaxed text-ivory/70">{ttab.groundsNote}</p>
          </div>
          <Carousel label="Grounds for opposition and cancellation" dark slideWidth="basis-[86%]">
            {ttab.grounds.map((g) => (
              <div key={g.t} className="grid grid-cols-[40px_1fr] gap-3 border-t border-champagne/30 py-6 md:grid-cols-[48px_1fr]">
                <span className="font-serif text-[22px] italic text-champagne">{g.n}</span>
                <div>
                  <h3 className="text-[27px] font-medium leading-[1.1]">{g.t}</h3>
                  <p className="prose-body mt-2 text-sm">{g.d}</p>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </Section>

      <Section>
        <Heading eyebrow="04 — TTAB Litigation Procedure" em="briefing, hearing.">Pleadings, discovery and evidence,</Heading>
        <ProcessSteps steps={ttab.procedure} />
        <InlineCta className="mt-14" title="Facing an opposition or cancellation?" text="Deadlines in TTAB proceedings are strict. Speak with the firm early." topic="TTAB" />
      </Section>

      <Section tone="soft">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <Photo src="/images/ttab-documents.jpg" alt="A person reviewing and signing documents" arch className="mx-auto h-[clamp(380px,42vw,540px)] w-full max-w-[420px]" position="40% center" />
          <div>
            <Heading eyebrow="05 — Legal Representation & Strategy" em="before the filing.">Strategy that begins</Heading>
            <p className="lead mt-6">Registration disputes reward preparation. The firm assesses the strength of the claim, the evidence available and the commercial goal, then decides whether to oppose, cancel, negotiate or resolve the matter at the outset.</p>
            <ul className="mt-7">
              {ttab.strategy.map((s) => (
                <li key={s} className="flex gap-3.5 border-t border-charcoal/20 py-4 text-[15px] font-semibold"><span className="text-champagne-deep">◆</span>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <Heading eyebrow="06 — Terminology" em="knowing.">Terms worth</Heading>
            <dl className="mt-8">
              {ttab.terms.map((t) => (
                <div key={t.term} className="border-t border-charcoal/20 py-4">
                  <dt className="font-serif text-2xl font-semibold">{t.term}</dt>
                  <dd className="prose-body mt-1.5 text-sm">{t.definition}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <Heading eyebrow="07 — Frequently Asked" em="TTAB proceedings.">Questions about</Heading>
            <div className="mt-8"><FaqList faqs={ttab.faqs} schema /></div>
          </div>
        </div>
      </Section>

      <CtaSection />
    </>
  );
}
