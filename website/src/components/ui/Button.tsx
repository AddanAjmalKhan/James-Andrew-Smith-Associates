import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "champagne";

const variants: Record<Variant, string> = {
  solid: "bg-charcoal text-ivory border-charcoal hover:bg-champagne hover:text-charcoal hover:border-champagne",
  outline: "bg-transparent text-charcoal border-charcoal hover:bg-charcoal hover:text-ivory",
  champagne: "bg-champagne text-charcoal border-champagne hover:bg-ivory hover:border-ivory",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
};

export function Button({ href, children, variant = "solid", arrow = true, className }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-[52px] items-center gap-3 border px-7 text-xs font-bold uppercase tracking-[0.14em] transition-colors duration-300",
        variants[variant],
        className,
      )}
    >
      {children}
      {arrow && <ArrowRight size={16} aria-hidden />}
    </Link>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 border-b border-champagne pb-1.5 text-[13px] font-bold uppercase tracking-[0.1em] transition-colors hover:border-charcoal"
    >
      {children}
      <ArrowRight size={14} aria-hidden />
    </Link>
  );
}
