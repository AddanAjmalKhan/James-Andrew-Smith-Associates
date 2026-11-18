import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

type Props = {
  title: string;
  text?: string;
  tone?: "light" | "dark";
  className?: string;
  /** Pre-select context via query string on the contact page (e.g. "TTAB"). */
  topic?: string;
};

/** Compact consultation prompt placed between sections. */
export function InlineCta({ title, text, tone = "light", className, topic }: Props) {
  const dark = tone === "dark";
  return (
    <div className={cn("flex flex-col gap-6 border-y py-8 md:flex-row md:items-center md:justify-between md:py-10", dark ? "border-champagne/40" : "border-charcoal/25", className)}>
      <div className="max-w-xl">
        <p className="font-serif text-[26px] font-medium leading-[1.15] md:text-[30px]">{title}</p>
        {text && <p className={cn("mt-2 text-sm leading-relaxed", dark ? "text-ivory/75" : "text-ink")}>{text}</p>}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button href={topic ? `/contact?topic=${encodeURIComponent(topic)}` : "/contact"} variant={dark ? "champagne" : "solid"} className="justify-center">
          Request a Consultation
        </Button>
        <a
          href={`mailto:${site.email}`}
          className={cn("inline-flex min-h-[52px] items-center justify-center border px-6 text-xs font-bold uppercase tracking-[0.14em] transition-colors", dark ? "border-ivory/50 hover:bg-ivory hover:text-charcoal" : "border-charcoal/40 hover:bg-charcoal hover:text-ivory")}
        >
          Email the firm
        </a>
      </div>
    </div>
  );
}
