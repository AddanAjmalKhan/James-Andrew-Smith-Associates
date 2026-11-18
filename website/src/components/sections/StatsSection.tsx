import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { PendingTag } from "@/components/ui/Placeholder";
import { Carousel } from "@/components/ui/Carousel";
import { stats, statsPublished, type Stat } from "@/data/stats";

type Props = { ids?: readonly string[]; eyebrow?: string; heading?: string; headingEm?: string };

/**
 * Statistics are client-provided and unverified (brief §6). Figures only render
 * when NEXT_PUBLIC_PUBLISH_STATS="true"; they always carry a pending tag until verified.
 */
export function StatsSection({ ids, eyebrow = "Firm Experience", heading = "A record built", headingEm = "one proceeding at a time." }: Props) {
  const items: Stat[] = ids ? ids.map((id) => stats.find((s) => s.id === id)!).filter(Boolean) : stats;
  const anyUnverified = items.some((s) => !s.verified);
  const cols = items.length > 4 ? "lg:grid-cols-4" : "lg:grid-cols-4";

  return (
    <Section tone="charcoal">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <Heading eyebrow={eyebrow} em={headingEm}>{heading}</Heading>
        {anyUnverified && <span className="text-champagne"><PendingTag>Client-reported · pending verification</PendingTag></span>}
      </div>

      {statsPublished ? (
        <div className="mt-12 border-t border-champagne/40 pt-2 md:mt-16 md:pt-0">
          <Carousel label="Firm statistics" dark slideWidth="basis-[64%]" desktopClassName={`md:grid md:grid-cols-2 ${cols}`}>
            {items.map((s) => (
              <div key={s.id} className="h-full border-l border-champagne/25 py-7 pl-6 pr-4 md:py-9 md:pl-7">
                <p className="font-serif text-[clamp(2.5rem,4.4vw,4.25rem)] font-medium leading-[0.95]" aria-label={s.value}>{s.short ?? s.value}</p>
                <p className="mt-4 text-[12.5px] font-bold uppercase tracking-[0.14em] text-champagne">{s.label}</p>
                {s.note && <p className="mt-2 text-[13px] leading-relaxed text-ivory/70">{s.note}</p>}
              </div>
            ))}
          </Carousel>
        </div>
      ) : (
        <p className="mt-12 max-w-xl border-t border-champagne/40 pt-8 text-[15px] leading-relaxed text-ivory/75">
          Firm experience figures are being verified and will be published once approved by the firm.
        </p>
      )}
      <p className="mt-10 max-w-2xl text-[12.5px] leading-[1.7] text-ivory/65">
        Prior results do not guarantee a similar outcome. Recovery figures will state whether they reflect court-awarded damages, settlements, collected recoveries, or a verified combination.
      </p>
    </Section>
  );
}
