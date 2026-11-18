import { cn } from "@/lib/utils";

type Tone = "ivory" | "soft" | "charcoal" | "graphite";

const tones: Record<Tone, string> = {
  ivory: "bg-ivory text-charcoal",
  soft: "bg-soft text-charcoal",
  charcoal: "bg-charcoal text-ivory dark-surface",
  graphite: "bg-graphite text-ivory dark-surface",
};

type Props = {
  tone?: Tone;
  id?: string;
  className?: string;
  children: React.ReactNode;
  /** Remove default vertical padding (e.g. directly under a page hero). */
  flush?: boolean;
};

export function Section({ tone = "ivory", id, className, children, flush }: Props) {
  return (
    <section id={id} className={cn(tones[tone], !flush && "section-y", "scroll-mt-24", className)}>
      <div className="container-page">{children}</div>
    </section>
  );
}
