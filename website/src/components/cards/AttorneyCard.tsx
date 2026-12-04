import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { attorneySummary, type Attorney } from "@/data/attorneys";

/** Compact attorney card for the team grid. The full profile lives on /attorneys/[slug]. */
export function AttorneyCard({ attorney }: { attorney: Attorney }) {
  const tags = attorney.practiceAreas?.slice(0, 3) ?? [];
  const more = (attorney.practiceAreas?.length ?? 0) - tags.length;
  const summary = attorneySummary(attorney);

  return (
    <Link href={`/attorneys/${attorney.slug}`} className="group flex h-full flex-col">
      <div className="relative">
        <Photo
          src={attorney.photo ?? "/images/about-office.jpg"} alt={`Portrait of ${attorney.name}`} arch
          position={attorney.photoPosition} sizes="(min-width: 1024px) 320px, 80vw"
          className="h-[360px] w-full max-w-[320px] transition-transform duration-500 group-hover:-translate-y-1"
        />
      </div>

      <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.16em] text-champagne-deep">{attorney.position ?? attorney.positionNote}</p>
      <h3 className="mt-2.5 font-serif text-[34px] font-medium leading-[1.05]">{attorney.name}</h3>

      {summary && <p className="mt-4 line-clamp-4 text-[14.5px] leading-relaxed text-ink">{summary}</p>}

      {tags.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Practice areas">
          {tags.map((t) => (
            <li key={t} className="border border-charcoal/25 px-2.5 py-1 text-[11.5px] font-semibold text-ink">{t}</li>
          ))}
          {more > 0 && <li className="px-1 py-1 text-[11.5px] font-semibold text-champagne-deep">+{more} more</li>}
        </ul>
      )}

      <span className="mt-auto inline-flex items-center gap-2 border-b border-champagne pb-1.5 pt-7 text-[13px] font-bold uppercase tracking-[0.1em] self-start transition-colors group-hover:border-charcoal">
        View full profile <ArrowRight size={14} aria-hidden />
      </span>
    </Link>
  );
}
