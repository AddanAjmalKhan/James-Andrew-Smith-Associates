import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CtaSection } from "@/components/sections/CtaSection";
import { AttorneyTabs } from "@/components/cards/AttorneyTabs";
import { AttorneyCard } from "@/components/cards/AttorneyCard";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import { buildMetadata } from "@/lib/metadata";
import { attorneys, attorneySummary } from "@/data/attorneys";
import { site } from "@/data/site";

type Params = { slug: string };

export const dynamicParams = false;
export const generateStaticParams = (): Params[] => attorneys.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const a = attorneys.find((x) => x.slug === slug);
  if (!a) return {};
  return buildMetadata({ title: a.name, description: attorneySummary(a) ?? `Attorney profile of ${a.name} at ${site.name}.`, path: `/attorneys/${slug}` });
}

export default async function AttorneyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const attorney = attorneys.find((a) => a.slug === slug);
  if (!attorney) notFound();
  const others = attorneys.filter((a) => a.slug !== slug);

  return (
    <>
      <section className="bg-ivory">
        <div className="container-page pb-16 pt-10 md:pb-24 md:pt-14">
          <nav aria-label="Breadcrumb" className="text-xs tracking-wide text-ink">
            <Link href="/" className="hover:underline">Home</Link> / <Link href="/attorneys" className="hover:underline">Attorneys</Link> / {attorney.name}
          </nav>

          <div className="mt-10 grid gap-12 lg:grid-cols-[340px_1fr] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:self-start">
              {attorney.photo && (
                <Photo src={attorney.photo} alt={`Portrait of ${attorney.name}`} arch priority position={attorney.photoPosition} sizes="340px" className="h-[420px] w-full max-w-[340px] md:h-[460px]" />
              )}
              <div className="mt-8 hidden flex-col gap-3 lg:flex lg:max-w-[340px]">
                <Button href="/contact" className="justify-center">Request a Consultation</Button>
                <a href={site.phoneHref} className="inline-flex min-h-[52px] items-center justify-center border border-charcoal/40 px-6 text-xs font-bold uppercase tracking-[0.14em] transition-colors hover:bg-charcoal hover:text-ivory">
                  Call {site.phone}
                </a>
              </div>
            </div>

            <div className="min-w-0">
              <Link href="/attorneys" className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-ink hover:text-charcoal">
                <ArrowLeft size={14} aria-hidden /> All attorneys
              </Link>
              <Eyebrow className="mt-8">{attorney.position ?? attorney.positionNote}</Eyebrow>
              <h1 className="mt-4 text-display-xl font-medium">{attorney.name}</h1>
              <p className="mt-5 inline-block border border-champagne-deep px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-champagne-deep">
                Profile pending confirmation by the attorney
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:hidden">
                <Button href="/contact" className="justify-center">Request a Consultation</Button>
                <a href={site.phoneHref} className="inline-flex min-h-[52px] items-center justify-center border border-charcoal/40 px-6 text-xs font-bold uppercase tracking-[0.14em]">
                  Call {site.phone}
                </a>
              </div>
              <div className="mt-10">
                <AttorneyTabs attorney={attorney} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-charcoal/15 bg-soft py-16 md:py-20">
        <div className="container-page">
          <h2 className="text-display-md font-medium">The rest of <em className="italic text-champagne-deep">the team</em></h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:max-w-4xl lg:gap-14">
            {others.map((a) => <AttorneyCard key={a.slug} attorney={a} />)}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
