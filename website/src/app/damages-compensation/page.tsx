import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { Section } from "@/components/ui/Section";
import { Heading, Eyebrow } from "@/components/ui/Heading";
import { FaqList } from "@/components/ui/FaqList";
import { PendingTag } from "@/components/ui/Placeholder";
import { Carousel } from "@/components/ui/Carousel";
import { InlineCta } from "@/components/sections/InlineCta";
import { buildMetadata } from "@/lib/metadata";
import { damages } from "@/data/pages/damages";
import { stats, statsPublished } from "@/data/stats";
import { disclaimers } from "@/data/site";

export const metadata = buildMetadata({
  title: "Trademark Damages Attorney | Intellectual Property Damages",
  description: "How the firm pursues monetary remedies in trademark and intellectual property disputes: lost profits, defendant’s profits, reasonable royalties, evidence and strategy.",
  path: "/damages-compensation",
});

export default function DamagesPage() {
  const recovery = stats.find((s) => s.id === "recoveries")!;
  return (
    <>
      <PageHero
        tone="dark" crumb="Damages & Compensation" eyebrow="Priority practice · Monetary remedies"
        title="Pursuing the financial value of" em="your brand."
        lead="When a trademark is infringed, the injury is often financial. The firm builds the evidentiary and legal case for the monetary remedies the law may allow."
        image={{ src: "/images/damages-coins.jpg", alt: "Stacks of gold coins on a dark background", position: "88% center" }}
      />

      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <Heading eyebrow="01 — Overview" em="built, not assumed.">Infringement damages are</Heading>
          <div>
            {damages.intro.map((p, i) => <p key={i} className={i === 0 ? "lead" : "prose-body mt-5"}>{p}</p>)}
            <p className="mt-8 border-l-2 border-champagne py-1.5 pl-5 text-sm leading-relaxed"><strong>Important.</strong> {disclaimers.remedies}</p>
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow="02 — Monetary Remedies" em="recovery.">The measures of</Heading>
          <p className="max-w-sm text-[13px] leading-relaxed text-ink">General overviews, not legal advice. Availability depends on the claim and the court.</p>
        </div>
        <div className="mt-10 md:mt-14">
          <Carousel label="Monetary remedies" desktopClassName="md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-0.5 md:bg-charcoal/20" itemClassName="border border-charcoal/15 md:border-0">
            {damages.remedies.map((r) => (
              <article key={r.t} className="bg-ivory p-7 md:p-9">
                <p className="font-serif text-5xl italic leading-[0.9] text-champagne">{r.n}</p>
                <h3 className="mt-6 text-[28px] font-medium leading-[1.05] md:text-[30px]">{r.t}</h3>
                <p className="prose-body mt-3.5 text-sm">{r.d}</p>
                <Eyebrow className="mt-6 text-[10.5px]">Typically requires</Eyebrow>
                <p className="prose-body mt-2 text-sm">{r.need}</p>
              </article>
            ))}
          </Carousel>
        </div>
        <InlineCta className="mt-14" title="Believe your brand has suffered financial harm?" text="Request a consultation to discuss the remedies that may be available. No outcome is guaranteed." topic="Damages" />
      </Section>

      <Section tone="charcoal">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <Heading eyebrow="03 — Evidence & Financial Documentation" em="supports the number.">The record that</Heading>
            <p className="lead mt-7">Financial claims are only as strong as their proof. Early in the matter, the firm identifies what should be preserved, requested and analyzed.</p>
          </div>
          <ul>
            {damages.evidence.map((e) => (
              <li key={e.t} className="grid grid-cols-[44px_1fr] gap-2.5 border-t border-champagne/30 py-5">
                <span className="font-serif text-[22px] italic text-champagne">{e.n}</span>
                <div><h3 className="text-[26px] font-medium leading-[1.1]">{e.t}</h3><p className="prose-body mt-1.5 text-sm">{e.d}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <Heading eyebrow="04 — Litigation Strategy & Settlement Considerations" em="planned together.">Two paths to recovery,</Heading>
        <div className="mt-14 grid gap-12 md:grid-cols-2">
          <div className="border-t-[3px] border-charcoal pt-7">
            <h3 className="text-4xl font-medium">Litigation strategy</h3>
            <p className="prose-body mt-3.5">Trial preparation drives settlement leverage. Discovery targets the defendant’s sales, revenues and conduct, and expert analysis translates the record into a defensible figure.</p>
          </div>
          <div className="border-t-[3px] border-champagne pt-7">
            <h3 className="text-4xl font-medium">Settlement considerations</h3>
            <p className="prose-body mt-3.5">Many disputes resolve before trial. The firm weighs the amount, the certainty, ongoing use of the mark and the cost of continued litigation so the client can decide with full information.</p>
          </div>
        </div>
        <div className="mt-16 grid border border-charcoal/20 sm:grid-cols-2 lg:grid-cols-4">
          {damages.flow.map((f, i) => (
            <div key={f} className="border-charcoal/15 p-7 lg:border-r lg:last:border-r-0">
              <Eyebrow className="text-[11px]">Step 0{i + 1}</Eyebrow>
              <p className="mt-3 font-serif text-[26px] font-medium leading-[1.15]">{f}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="soft">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <Eyebrow>Reported recoveries</Eyebrow>
            {statsPublished ? (
              <>
                <p className="mt-4 font-serif text-[clamp(4rem,8vw,6.5rem)] font-medium leading-[0.9]">{recovery.value.replace(" million", "M")}</p>
                <p className="mt-5 text-champagne-deep"><PendingTag>Client-reported · pending verification</PendingTag></p>
              </>
            ) : (
              <p className="mt-5 max-w-sm font-serif text-3xl leading-tight">Recovery figures will be published once verified by the firm.</p>
            )}
          </div>
          <p className="prose-body">{recovery.note} This figure will state whether it reflects court-awarded damages, settlements, collected recoveries, or a verified combination, with each category explained. Prior results do not guarantee a similar outcome.</p>
        </div>
      </Section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <Heading eyebrow="05 — Frequently Asked" em="damages.">Questions about</Heading>
          <FaqList faqs={damages.faqs} schema />
        </div>
      </Section>

      <CtaSection />
    </>
  );
}
