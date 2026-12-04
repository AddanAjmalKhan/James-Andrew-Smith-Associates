import { Placeholder } from "@/components/ui/Placeholder";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/utils";
import type { Attorney } from "@/data/attorneys";

const Pending = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-2 border border-dashed border-charcoal/35 px-3.5 py-3 text-[13.5px] text-ink">{children}</p>
);

const Field = ({ label, value }: { label: string; value: string[] | string | null }) => (
  <div>
    <h4 className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-champagne-deep">{label}</h4>
    {value ? <p className="prose-body mt-2">{Array.isArray(value) ? value.join(", ") : value}</p> : <Pending>[Pending client verification]</Pending>}
  </div>
);

/** Attorney profile template. Missing data always renders as a labelled placeholder. */
export function AttorneyProfile({ attorney }: { attorney: Attorney }) {
  return (
    <article className="grid gap-10 border-t border-charcoal/25 py-16 md:grid-cols-[minmax(0,340px)_1fr] md:gap-16">
      {attorney.photo ? (
        <Photo src={attorney.photo} alt={`Portrait of ${attorney.name}`} arch position={attorney.photoPosition} sizes="340px" className="h-[440px] w-full max-w-[340px]" />
      ) : (
        <Placeholder label={`Professional photograph — ${attorney.name}`} arch className={cn("h-[440px] w-full max-w-[340px]")} />
      )}
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-champagne-deep">{attorney.position ?? attorney.positionNote}</p>
        <h2 className="mt-3.5 text-display-lg font-medium">{attorney.name}</h2>
        <div className="mt-8"><Field label="Professional biography" value={attorney.bio} /></div>
        <div className="mt-8 grid gap-7 sm:grid-cols-2">
          <Field label="Education" value={attorney.education} />
          <Field label="Bar admissions" value={attorney.barAdmissions} />
          <Field label="Practice areas" value={attorney.practiceAreas} />
          <Field label="Verified professional experience" value={attorney.experience} />
        </div>
      </div>
    </article>
  );
}
