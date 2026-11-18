import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { PendingTag } from "@/components/ui/Placeholder";
import { Carousel } from "@/components/ui/Carousel";
import { InlineCta } from "@/components/sections/InlineCta";
import { buildMetadata } from "@/lib/metadata";
import { matterCategories } from "@/data/matters";

export const metadata = buildMetadata({
  title: "Case Experience",
  description: "Anonymized representative matters in trademark opposition, cancellation, infringement, IP litigation and financial recovery.",
  path: "/case-experience",
});

export default function CaseExperiencePage() {
  return (
    <>
      <PageHero
        crumb="Case Experience" eyebrow="Case Experience"
        title="Experience, presented" em="with discretion."
        lead="Anonymized representative matters. No client names, no confidential information, and only results the firm has approved."
        image={{ src: "/images/insight-litigation.jpg", alt: "Two people reviewing papers at a table" }}
      />
      <StatsSection eyebrow="Reported figures" heading="Client-provided figures," headingEm="pending verification." />
      <Section>
        <Heading eyebrow="Representative matters" em="of work.">Five categories</Heading>
        <div className="mt-10 md:mt-14">
        <Carousel label="Representative matters" desktopClassName="md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-0.5 md:bg-charcoal/20" itemClassName="border border-charcoal/15 md:border-0">
          {matterCategories.map((m) => (
            <article key={m.category} className="border-t-[3px] border-champagne bg-ivory p-7 md:p-9">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-bold uppercase tracking-eyebrow text-champagne-deep">{m.category}</p>
                <span className="text-champagne-deep"><PendingTag>Placeholder</PendingTag></span>
              </div>
              <h3 className="mt-6 text-[28px] font-medium leading-[1.1]">{m.title}</h3>
              <dl className="mt-5 grid grid-cols-[80px_1fr] gap-x-4 gap-y-2.5 text-sm leading-relaxed">
                <dt className="font-bold text-champagne-deep">Matter</dt><dd className="text-ink">[Anonymized description — pending firm approval]</dd>
                <dt className="font-bold text-champagne-deep">Forum</dt><dd className="text-ink">{m.forum}</dd>
                <dt className="font-bold text-champagne-deep">Result</dt><dd className="text-ink">[Approved result only]</dd>
              </dl>
            </article>
          ))}
          <div className="flex flex-col justify-center bg-soft p-7 md:p-9">
            <p className="font-serif text-[30px] font-medium leading-[1.15]">Every result depends on its own facts.</p>
            <p className="prose-body mt-3.5 text-sm">Prior results do not guarantee a similar outcome.</p>
          </div>
        </Carousel>
        </div>
        <InlineCta className="mt-14" title="Have a similar matter?" text="Request a consultation to discuss your situation." />
      </Section>
      <CtaSection />
    </>
  );
}
