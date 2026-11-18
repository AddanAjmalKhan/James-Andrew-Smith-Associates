import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { Section } from "@/components/ui/Section";
import { Heading, Eyebrow } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { Photo } from "@/components/ui/Photo";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Carousel } from "@/components/ui/Carousel";
import { InlineCta } from "@/components/sections/InlineCta";
import { buildMetadata } from "@/lib/metadata";
import { infringement } from "@/data/pages/infringement";

export const metadata = buildMetadata({
  title: "Trademark Infringement Attorney | Trademark Litigation Law Firm",
  description: "Enforcement against unauthorized trademark use and brand misuse: strategies, litigation options, available legal remedies and damages considerations.",
  path: "/trademark-infringement",
});

export default function InfringementPage() {
  return (
    <>
      <PageHero
        crumb="Trademark Infringement" eyebrow="Practice · Enforcement & litigation"
        title="When your mark is used" em="without your consent."
        lead="Trademark infringement undermines the goodwill a brand has earned. The firm helps owners evaluate their options and enforce their rights."
        image={{ src: "/images/infringement-seal.jpg", alt: "A gold embossed seal, symbol of a registered mark" }}
      />

      <Section flush className="pb-24">
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <Heading eyebrow="01 — Overview" em="infringement?">What is trademark</Heading>
            <p className="lead mt-7">{infringement.overview[0]}</p>
            <p className="prose-body mt-5">{infringement.overview[1]}</p>
          </div>
          <Photo src="/images/insight-infringement.jpg" alt="A wooden stamp resting on a legal document" arch className="mx-auto h-[clamp(360px,38vw,520px)] w-full max-w-[420px]" />
        </div>
      </Section>

      <Section tone="charcoal">
        <Heading eyebrow="02 — Unauthorized Use & Brand Misuse" em="brand misuse.">Unauthorized trademark use and</Heading>
        <div className="mt-10 md:mt-14">
          <Carousel label="Common situations" dark desktopClassName="md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-px md:border md:border-champagne/30 md:bg-champagne/30" itemClassName="border border-champagne/30 md:border-0">
            {infringement.situations.map((s) => (
              <div key={s.n} className="min-h-[200px] bg-charcoal p-7 md:p-8">
                <p className="font-serif text-[22px] italic text-champagne">{s.n}</p>
                <h3 className="mt-4 text-[26px] font-medium leading-[1.1] md:text-[28px]">{s.t}</h3>
                <p className="prose-body mt-2.5 text-sm">{s.d}</p>
              </div>
            ))}
          </Carousel>
        </div>
      </Section>

      <Section>
        <Heading eyebrow="03 — Enforcement Strategies & Litigation Options" em="to the dispute.">A response matched</Heading>
        <ProcessSteps steps={infringement.enforcement.map((e) => ({ n: e.n.replace("Stage ", ""), t: e.t, d: e.d }))} />
        <InlineCta className="mt-14" title="Is someone using your mark without permission?" text="Tell us what you have found and we will discuss your options." topic="Trademark Infringement" />
      </Section>

      <Section tone="soft">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <Heading eyebrow="04 — Legal Remedies & Damages Considerations" em="remedies.">Available legal</Heading>
            <p className="lead mt-6">Depending on the case, a court may order a party to stop the infringing use and may consider monetary relief. No outcome is guaranteed.</p>
            <div className="mt-8"><Button href="/damages-compensation">Damages &amp; Compensation</Button></div>
          </div>
          <ul>
            {infringement.remedies.map((r) => (
              <li key={r.t} className="flex flex-wrap justify-between gap-x-5 gap-y-1 border-t border-charcoal/25 py-5">
                <span className="font-serif text-[27px] font-medium">{r.t}</span>
                <span className="prose-body max-w-[16rem] text-[13.5px] sm:text-right">{r.d}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div><Heading eyebrow="05 — Frequently Asked" em="infringement.">Questions about</Heading><Eyebrow className="mt-8 text-[11px]">Consultation</Eyebrow><p className="prose-body mt-2 max-w-sm">Concerned about brand misuse? Request a consultation to discuss your options.</p></div>
          <FaqList faqs={infringement.faqs} schema />
        </div>
      </Section>

      <CtaSection />
    </>
  );
}
