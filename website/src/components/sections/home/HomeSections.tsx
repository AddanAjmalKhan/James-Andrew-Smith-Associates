import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Heading, Eyebrow } from "@/components/ui/Heading";
import { TextLink, Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Carousel } from "@/components/ui/Carousel";
import { InlineCta } from "@/components/sections/InlineCta";
import { PracticeAreaCard } from "@/components/cards/PracticeAreaCard";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { practiceAreas } from "@/data/practice-areas";
import { attorneys, attorneySummary } from "@/data/attorneys";
import { articles } from "@/data/articles";
import { disclaimers, site } from "@/data/site";
import { ttab } from "@/data/pages/ttab";
import { damages } from "@/data/pages/damages";
import { infringement } from "@/data/pages/infringement";

export function ServiceStrip() {
  const items = ["Opposition", "Cancellation", "Infringement", "Damages", "Enforcement", "Registration"];
  return (
    <section aria-label="Services" className="dark-surface border-t border-champagne/40 bg-charcoal text-ivory">
      <ul className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5 font-serif text-[22px] italic">
        {items.map((s, i) => (
          <li key={s} className="flex items-center gap-6">
            {s}
            {i < items.length - 1 && <span aria-hidden className="hidden text-champagne sm:inline">◆</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function FirmIntro() {
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div>
          <Eyebrow>01 — The Firm</Eyebrow>
          <p aria-hidden className="mt-6 font-serif text-[clamp(5rem,9vw,8rem)] font-medium leading-[0.85] text-transparent [-webkit-text-stroke:1px_#B6A584]">{site.established}</p>
          <p className="mt-3 text-xs font-bold uppercase tracking-eyebrow text-ink">Established · Los Angeles, California</p>
        </div>
        <Reveal>
          <h2 className="text-[clamp(1.6rem,2.6vw,2.4rem)] font-medium leading-[1.2]">
            A boutique practice built around one conviction: a brand is an asset worth{" "}
            <em className="italic text-champagne-deep">defending with precision.</em>
          </h2>
          <p className="lead mt-8 max-w-2xl">
            {site.name} represents businesses and brand owners in intellectual property law, trademark disputes, USPTO Trademark Trial and Appeal Board proceedings, trademark infringement, and intellectual property damages and compensation.
          </p>
          <div className="mt-9"><TextLink href="/about">About the firm</TextLink></div>
        </Reveal>
      </div>
    </Section>
  );
}

export function PracticeAreasSection() {
  return (
    <Section tone="soft">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Heading eyebrow="02 — Practice Areas" em="define a brand.">Focused on the disputes that</Heading>
        <TextLink href="/practice-areas">All practice areas</TextLink>
      </div>
      <div className="mt-10 md:mt-14">
        <Carousel
          label="Practice areas"
          desktopClassName="md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-px md:border md:border-charcoal/20 md:bg-charcoal/20"
          itemClassName="border border-charcoal/20 md:border-0"
        >
          {practiceAreas.map((a) => <PracticeAreaCard key={a.slug} area={a} />)}
        </Carousel>
      </div>
    </Section>
  );
}

export function TtabSection() {
  return (
    <Section tone="charcoal">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <Heading eyebrow="03 — TTAB Expertise" em="won, challenged and lost.">Where trademark registrations are</Heading>
          <p className="lead mt-7">The USPTO Trademark Trial and Appeal Board decides who may register a mark. Oppositions and cancellations are litigated on a record: pleadings, discovery, testimony and briefs.</p>
          <div className="mt-10"><Button href="/ttab-representation" variant="champagne">TTAB Representation</Button></div>
        </div>
        <ol className="relative pl-9">
          <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-champagne/50" />
          {ttab.procedure.slice(0, 5).map((s) => (
            <li key={s.n} className="relative pb-8">
              <span aria-hidden className="absolute -left-9 top-1.5 h-[15px] w-[15px] rotate-45 border border-champagne bg-charcoal" />
              <h3 className="text-[28px] font-medium leading-[1.1]">{s.t}</h3>
              <p className="prose-body mt-1.5 max-w-md text-[14.5px]">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

export function InfringementSection() {
  return (
    <Section>
      <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <Photo src="/images/infringement-seal.jpg" alt="A gold embossed seal, symbol of a registered mark" arch className="mx-auto h-[clamp(360px,46vw,560px)] w-full max-w-[440px]" />
        <div>
          <Heading eyebrow="04 — Infringement & Litigation" em="your name.">When someone trades on</Heading>
          <p className="lead mt-7">{infringement.overview[0]}</p>
          <ul className="mt-8 border-t border-charcoal/20">
            {infringement.situations.map((s, i) => (
              <li key={s.n} className="flex justify-between gap-4 border-b border-charcoal/20 py-4 text-[15px] font-semibold">
                {s.t}<span className="font-serif text-lg font-medium italic text-champagne-deep">{["i", "ii", "iii", "iv"][i]}</span>
              </li>
            ))}
          </ul>
          <div className="mt-9"><TextLink href="/trademark-infringement">Trademark infringement</TextLink></div>
        </div>
      </div>
    </Section>
  );
}

export function DamagesSection() {
  return (
    <Section tone="soft">
      <div className="grid items-end gap-10 lg:grid-cols-2 lg:gap-24">
        <Heading eyebrow="05 — Damages & Compensation" em="value of the brand.">Remedies that reflect the</Heading>
        <p className="lead">Intellectual property damages and compensation are a core part of the firm’s work: building the evidence and strategy to pursue the monetary remedies the law may allow.</p>
      </div>
      <div className="mt-10 md:mt-14">
        <Carousel label="Monetary remedies" desktopClassName="md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6">
          {damages.remedies.map((r) => (
            <div key={r.t} className="border-t-[3px] border-champagne bg-ivory p-7 md:p-8">
              <p className="font-serif text-[36px] italic leading-none text-champagne-deep">{r.n}</p>
              <h3 className="mt-5 text-[26px] font-medium leading-[1.1]">{r.t}</h3>
              <p className="prose-body mt-3 text-sm">{r.d}</p>
            </div>
          ))}
        </Carousel>
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-5">
        <p className="max-w-xl text-[13px] leading-relaxed text-ink">{disclaimers.remedies}</p>
        <Button href="/damages-compensation">Damages &amp; Compensation</Button>
      </div>
    </Section>
  );
}

export function AttorneyIntro() {
  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Heading eyebrow="07 — Attorneys" em="behind the practice.">The people</Heading>
        <TextLink href="/attorneys">Meet the team</TextLink>
      </div>
      <div className="mt-10 md:mt-14">
        <Carousel label="Attorneys" desktopClassName="md:grid md:grid-cols-3 md:gap-10" slideWidth="basis-[72%]">
          {attorneys.map((a) => (
            <Link key={a.slug} href={`/attorneys/${a.slug}`} className="group block">
              {a.photo ? (
                <Photo src={a.photo} alt={`Portrait of ${a.name}`} arch position={a.photoPosition} sizes="300px" className="h-[340px] w-full max-w-[300px] md:h-[400px]" />
              ) : (
                <Placeholder label={`Portrait — ${a.name}`} arch className="h-[340px] w-full max-w-[300px] md:h-[400px]" />
              )}
              <h3 className="mt-6 text-[28px] font-medium leading-[1.05] md:text-[32px]">{a.name}</h3>
              <p className="mt-2.5 text-xs font-bold uppercase tracking-[0.16em] text-champagne-deep">{a.position ?? a.positionNote}</p>
              <p className="prose-body mt-2.5 text-sm">{attorneySummary(a) ?? "[Biography pending client approval]"}</p>
            </Link>
          ))}
        </Carousel>
      </div>
      <div className="mt-10"><InlineCta title="Speak with the team about your matter." text="Tell us about your trademark dispute and we will respond during business hours." /></div>
    </Section>
  );
}

export function WhyChoose() {
  const items = [
    { n: "01", t: "Specialized focus", d: "Trademark and intellectual property disputes are the practice, not a side line." },
    { n: "02", t: "TTAB fluency", d: "Procedure, evidence and briefing handled with Board practice in mind." },
    { n: "03", t: "Litigation readiness", d: "Matters are prepared as though they will be decided on the record." },
    { n: "04", t: "Remedy-minded strategy", d: "Financial recovery is considered from the outset, never promised." },
  ];
  return (
    <Section tone="soft">
      <div className="grid gap-14 lg:grid-cols-[1fr_2fr] lg:gap-24">
        <Heading eyebrow="08 — Why Choose the Firm" em="focus.">A specialist’s</Heading>
        <Carousel label="Why choose the firm" desktopClassName="md:grid md:grid-cols-2 md:gap-x-12">
          {items.map((i) => (
            <div key={i.n} className="border-t border-charcoal/25 py-6 md:py-7">
              <h3 className="text-[27px] font-medium leading-[1.1]"><span className="mr-3 text-xl italic text-champagne-deep">{i.n}</span>{i.t}</h3>
              <p className="prose-body mt-3 text-sm">{i.d}</p>
            </div>
          ))}
        </Carousel>
      </div>
    </Section>
  );
}

export function InsightsPreview() {
  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Heading eyebrow="09 — Legal Insights" em="trademark law.">Perspective on</Heading>
        <TextLink href="/insights">All insights</TextLink>
      </div>
      <div className="mt-10 md:mt-14">
        <Carousel label="Latest insights" desktopClassName="md:grid md:grid-cols-3 md:gap-10">
          {articles.slice(0, 3).map((a) => <ArticleCard key={a.slug} article={a} />)}
        </Carousel>
      </div>
    </Section>
  );
}
