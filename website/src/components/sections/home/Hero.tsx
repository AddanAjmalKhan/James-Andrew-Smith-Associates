import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Heading";
import { hero } from "@/data/site";

export function Hero() {
  return (
    <section className="overflow-hidden bg-ivory">
      <div className="container-page grid items-center gap-12 pb-16 pt-10 md:pb-20 md:pt-14 lg:min-h-[calc(100vh-190px)] lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="animate-rise">
          <Eyebrow className="flex items-center gap-3.5">
            <span aria-hidden className="inline-block h-px w-11 bg-champagne" />
            Trademark &amp; IP litigation · Los Angeles
          </Eyebrow>
          <h1 className="mt-6 max-w-[17ch] text-[clamp(2.5rem,calc(3.6vw+0.5rem),4.25rem)] font-medium leading-none tracking-[-0.02em]">
            {hero.headline[0]} <em className="italic text-champagne-deep">{hero.headline[1]}</em> {hero.headline[2]}
          </h1>
          <p className="lead mt-6 max-w-[34rem] !text-base">{hero.supporting}</p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <Button href="/contact">Request a Consultation</Button>
            <Button href="/practice-areas" variant="outline" arrow={false}>Explore Practice Areas</Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-9 gap-y-3 border-t border-charcoal/15 pt-7 text-xs font-bold uppercase tracking-[0.14em] text-ink">
            <li>TTAB Proceedings</li><li>Infringement Litigation</li><li>Damages &amp; Recovery</li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[420px] pb-8 sm:pb-9">
          <div className="dark-surface relative h-[clamp(380px,min(46vw,62vh),560px)] overflow-hidden rounded-t-[210px] bg-charcoal">
            <Image
              src="/images/hero-law-books.jpg" alt="Shelves of bound law reports" fill priority
              sizes="(min-width: 1024px) 420px, 90vw" className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-charcoal/45" />
            <div aria-hidden className="absolute inset-[18px] rounded-t-[192px] border border-champagne/60" />
            <div aria-hidden className="absolute inset-[40px] rounded-t-[170px] border border-champagne/30" />
            <span aria-hidden className="absolute left-1/2 top-[20%] -translate-x-1/2 font-serif text-[clamp(4.5rem,7vw,6.5rem)] italic leading-none text-champagne">®</span>
            <p className="absolute inset-x-0 top-[46%] px-8 text-center font-serif text-[22px] italic leading-snug text-ivory">Registered. Defended. Enforced.</p>
          </div>
          <div className="absolute -left-2 bottom-0 hidden w-[230px] border border-charcoal/20 bg-ivory p-5 shadow-[0_20px_40px_-24px_rgba(37,42,48,.4)] sm:block lg:-left-7">
            <Eyebrow className="text-[10px]">TTAB proceeding · stages</Eyebrow>
            <ol className="mt-3 text-[13px] font-medium leading-[1.9]">
              <li>01 &nbsp;Pleadings</li><li>02 &nbsp;Discovery</li><li>03 &nbsp;Trial &amp; briefing</li><li>04 &nbsp;Decision</li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
