import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { InlineCta } from "@/components/sections/InlineCta";
import { buildMetadata } from "@/lib/metadata";
import { practiceAreas, practicePageParts } from "@/data/practice-areas";

export const metadata = buildMetadata({
  title: "Practice Areas | Trademark & IP Litigation",
  description: "TTAB opposition and cancellation, trademark infringement litigation, damages and recovery, enforcement, registration, IP litigation and brand protection.",
  path: "/practice-areas",
});

export default function PracticeAreasPage() {
  return (
    <>
      <PageHero
        crumb="Practice Areas" eyebrow="Practice Areas"
        title="Eight practices, one" em="specialization."
        lead="Every service centers on protecting, challenging and enforcing trademark and intellectual property rights. The final service list is subject to confirmation by the firm."
        image={{ src: "/images/practice-reading-room.jpg", alt: "A grand law library reading room with chandeliers" }}
      />
      <Section flush className="pb-24">
        <div className="border-b border-charcoal/25">
          {practiceAreas.map((a) => (
            <Link
              key={a.slug} href={a.href}
              className="group grid grid-cols-[48px_1fr] items-center gap-x-6 gap-y-3 border-t border-charcoal/25 px-2 py-9 transition-all duration-300 hover:bg-charcoal hover:px-6 hover:text-ivory md:grid-cols-[70px_1.1fr_1.4fr_40px]"
            >
              <span className="font-serif text-2xl italic text-champagne-deep group-hover:text-champagne">{a.number}</span>
              <h2 className="font-serif text-[clamp(1.7rem,3vw,2.6rem)] font-medium leading-[1.05]">{a.title}</h2>
              <p className="col-start-2 text-[15px] leading-relaxed text-ink group-hover:text-ivory/80 md:col-start-auto">{a.summary}</p>
              <ArrowRight aria-hidden className="hidden justify-self-end md:block" />
            </Link>
          ))}
        </div>
      </Section>
      <Section tone="soft">
        <InlineCta className="mb-14" title="Not sure which service fits your situation?" text="Describe your matter and the firm will point you in the right direction." />
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          <Heading eyebrow="Each practice page includes" em="structure.">A consistent, useful</Heading>
          <ul className="sm:columns-2 sm:gap-10">
            {practicePageParts.map((p) => (
              <li key={p} className="flex break-inside-avoid gap-3 border-t border-charcoal/20 py-3.5 text-sm font-semibold"><span className="text-champagne-deep">◆</span>{p}</li>
            ))}
          </ul>
        </div>
        <p className="mt-12 max-w-2xl text-[13px] leading-relaxed text-ink">Additional services — copyright disputes, patent litigation, trade secret disputes, licensing and federal appeals — will be listed only if confirmed by the firm.</p>
      </Section>
      <CtaSection />
    </>
  );
}
