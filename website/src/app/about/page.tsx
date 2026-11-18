import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Carousel } from "@/components/ui/Carousel";
import { InlineCta } from "@/components/sections/InlineCta";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/data/site";

export const metadata = buildMetadata({
  title: "About the Firm",
  description: `${site.name}, established ${site.established} in Los Angeles: an intellectual property and trademark law firm.`,
  path: "/about",
});

const principles = [
  { n: "i.", t: "Precision", d: "Claims, evidence and filings are built to hold up under scrutiny." },
  { n: "ii.", t: "Candor", d: "Clients receive a realistic view of risk, cost and outcome." },
  { n: "iii.", t: "Preparation", d: "Matters are prepared as though they will be decided on the record." },
  { n: "iv.", t: "Value", d: "Strategy is tied to the commercial goal, including financial recovery." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About the Firm" eyebrow={`About · Established ${site.established}`}
        title="An IP practice with" em="a point of view."
        lead={`${site.name} was established in ${site.established} in Los Angeles, California, to represent brand owners in intellectual property and trademark disputes.`}
      />

      <Section flush className="pb-24">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <Heading eyebrow="01 — Firm History" em={`${site.established},`}>Since</Heading>
            <p className="lead mt-7">The firm concentrates on trademark and intellectual property disputes: proceedings before the USPTO Trademark Trial and Appeal Board, trademark infringement litigation and the pursuit of financial remedies.</p>
            <p className="prose-body mt-5">[Firm history narrative to be supplied or approved by the firm.]</p>
          </div>
          <Photo src="/images/about-office.jpg" alt="Light-filled office corridor with glass partitions" arch className="mx-auto h-[clamp(380px,44vw,560px)] w-full max-w-[440px]" />
        </div>
      </Section>

      <Section tone="charcoal">
        <Heading eyebrow="02 — Professional Philosophy & Legal Approach" em="every matter.">Principles that shape</Heading>
        <div className="mt-10 md:mt-14">
          <Carousel label="Principles" dark slideWidth="basis-[74%]" desktopClassName="md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-x-10">
            {principles.map((p) => (
              <div key={p.t} className="border-t border-champagne/40 py-7">
                <p className="font-serif text-5xl italic leading-none text-champagne">{p.n}</p>
                <h3 className="mt-5 text-[30px] font-medium leading-[1.1]">{p.t}</h3>
                <p className="prose-body mt-3 text-sm">{p.d}</p>
              </div>
            ))}
          </Carousel>
        </div>
      </Section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
          <Heading eyebrow="03 — IP Specialization & International Reach" em="international reach.">A focused practice with</Heading>
          <div>
            <p className="lead">The firm’s primary market is the United States. Additional coverage in Canada and the United Kingdom is subject to verification of the firm’s actual service arrangements and professional authorizations.</p>
            <div className="mt-8 grid border border-charcoal/20 sm:grid-cols-3">
              {[["United States", "Primary market"], ["Canada", "To be verified"], ["United Kingdom", "To be verified"]].map(([t, s]) => (
                <div key={t} className="border-charcoal/15 p-6 sm:border-r sm:last:border-r-0">
                  <p className="font-serif text-[28px] font-medium">{t}</p>
                  <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.12em] text-champagne-deep">{s}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow="04 — Commitment to Clients & Team" em="expect.">What clients can</Heading>
          <Button href="/attorneys">Meet the attorneys</Button>
        </div>
        <InlineCta className="mt-10" title="Ready to discuss your trademark matter?" text="Request a consultation with the firm." />
        <p className="prose-body mt-8 max-w-2xl">The firm is reported to have an international team of 15+ attorneys and professionals. The exact number of attorneys and the leadership structure are to be confirmed before publication.</p>
      </Section>

      <CtaSection />
    </>
  );
}
