import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Heading";
import { ArchOrnament } from "@/components/ui/ArchOrnament";
import { disclaimers, site } from "@/data/site";

export function CtaSection() {
  return (
    <section className="dark-surface relative overflow-hidden bg-graphite text-ivory">
      <ArchOrnament dark className="bottom-[-40px] right-[6%] hidden h-[420px] w-[340px] lg:block" />
      <div className="container-page section-y relative">
        <Eyebrow>Consultation</Eyebrow>
        <h2 className="mt-5 max-w-3xl text-display-xl font-medium">
          Discuss your matter <em className="italic text-champagne">with the firm.</em>
        </h2>
        <p className="mt-7 max-w-lg text-[17px] leading-[1.7] text-ivory/80">
          Tell us about the trademark dispute, proceeding or infringement concern you are facing. We will review your inquiry and respond during business hours.
        </p>
        <div className="mt-10 flex flex-wrap gap-3.5">
          <Button href="/contact" variant="champagne">Request a Consultation</Button>
          <a href={`mailto:${site.email}`} className="inline-flex min-h-[52px] items-center border border-ivory/50 px-7 text-xs font-bold uppercase tracking-[0.14em] transition-colors hover:bg-ivory hover:text-charcoal">
            {site.email}
          </a>
        </div>
        <p className="mt-9 max-w-xl text-[12.5px] leading-[1.7] text-ivory/70">{disclaimers.form}</p>
      </div>
    </section>
  );
}
