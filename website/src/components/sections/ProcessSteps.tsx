import { Carousel } from "@/components/ui/Carousel";

type Step = { n: string; t: string; d: string };

/** Numbered procedure: carousel on mobile, rail with diamond markers from md up. */
export function ProcessSteps({ steps, dark }: { steps: Step[]; dark?: boolean }) {
  return (
    <div className="mt-10 md:mt-16">
      <Carousel
        label="Procedure steps"
        dark={dark}
        slideWidth="basis-[78%]"
        desktopClassName="md:grid md:grid-cols-3 lg:grid-cols-[repeat(auto-fit,minmax(170px,1fr))] md:border-t md:border-charcoal/30"
      >
        {steps.map((s) => (
          <div key={s.n} className="relative border-t border-charcoal/30 pb-2 pr-4 pt-7 md:border-t-0 md:pr-6">
            <span aria-hidden className="absolute -top-1.5 left-0 hidden h-[11px] w-[11px] rotate-45 border border-champagne-deep bg-ivory md:block" />
            <p className="mt-2 font-serif text-[40px] italic leading-none text-champagne">{s.n}</p>
            <h3 className="mt-4 text-[26px] font-medium leading-[1.1]">{s.t}</h3>
            <p className="prose-body mt-3 text-sm">{s.d}</p>
          </div>
        ))}
      </Carousel>
    </div>
  );
}
