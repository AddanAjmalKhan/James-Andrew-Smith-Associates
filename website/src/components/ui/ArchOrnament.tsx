import { cn } from "@/lib/utils";

/** Decorative nested-arch outlines (brand motif). */
export function ArchOrnament({ className, dark }: { className?: string; dark?: boolean }) {
  const c = dark ? "border-champagne/45" : "border-charcoal/20";
  const c2 = dark ? "border-champagne/25" : "border-charcoal/10";
  return (
    <div aria-hidden className={cn("pointer-events-none absolute", className)}>
      <div className={cn("h-full w-full rounded-arch border border-b-0", c)} />
      <div className={cn("absolute inset-x-[10%] bottom-0 top-[7%] rounded-arch border border-b-0", c2)} />
    </div>
  );
}
