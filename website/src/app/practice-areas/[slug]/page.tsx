import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { FaqList } from "@/components/ui/FaqList";
import { buildMetadata } from "@/lib/metadata";
import { practiceAreas, practiceDetails } from "@/data/practice-areas";

type Params = { slug: string };

export const dynamicParams = false;
export function generateStaticParams(): Params[] {
  return Object.keys(practiceDetails).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const area = practiceAreas.find((a) => a.slug === slug);
  if (!area) return {};
  return buildMetadata({ title: area.title, description: area.summary, path: `/practice-areas/${slug}` });
}

/** Generic practice-area template used by areas without a dedicated page (brief §5). */
export default async function PracticeAreaPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const area = practiceAreas.find((a) => a.slug === slug);
  const d = practiceDetails[slug];
  if (!area || !d) notFound();

  return (
    <>
      <PageHero crumb={area.title} eyebrow={`Practice Area ${area.number}`} title={area.title} lead={d.intro} />
      <Section flush className="pb-24">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <Heading eyebrow="The legal issue" size="md">{area.title}</Heading>
            <p className="lead mt-6">{d.issue}</p>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-eyebrow text-champagne-deep">Common situations</h2>
            <ul className="mt-4">{d.situations.map((s) => <li key={s} className="prose-body border-t border-charcoal/15 py-3.5">{s}</li>)}</ul>
          </div>
        </div>
      </Section>
      <Section tone="soft">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <Heading eyebrow="Services & approach" size="md">How the firm approaches it</Heading>
            <ul className="mt-6">{d.approach.map((s) => <li key={s} className="flex gap-3 border-t border-charcoal/20 py-3.5 text-[15px] font-semibold"><span className="text-champagne-deep">◆</span>{s}</li>)}</ul>
          </div>
          <div>
            <Heading eyebrow="Legal terminology" size="md">Terms to know</Heading>
            <dl className="mt-6">{d.terms.map((t) => <div key={t.term} className="border-t border-charcoal/20 py-3.5"><dt className="font-serif text-2xl font-semibold">{t.term}</dt><dd className="prose-body mt-1 text-sm">{t.definition}</dd></div>)}</dl>
          </div>
        </div>
      </Section>
      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <Heading eyebrow="Frequently asked" size="md">Questions</Heading>
          <FaqList faqs={d.faqs} />
        </div>
      </Section>
      <CtaSection />
    </>
  );
}
