import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";
import { LogoMark } from "./LogoMark";

/** Horizontal lockup: monogram + wordmark. Use `dark` on charcoal backgrounds. */
export function Logo({ dark, className }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label={`${site.name} — home`} className={cn("flex items-center gap-3.5", className)}>
      <LogoMark tone={dark ? "reversed" : "ink"} className="h-[46px] w-auto sm:h-[50px]" />
      <span className="flex flex-col gap-1.5 whitespace-nowrap">
        <span className={cn("font-serif text-[19px] font-semibold leading-none sm:text-[21px]", dark && "text-ivory")}>{site.name}</span>
        <span className={cn("text-[9px] font-semibold uppercase tracking-[0.2em] sm:text-[9.5px]", dark ? "text-champagne" : "text-champagne-deep")}>
          Intellectual Property Law · Est. {site.established}
        </span>
      </span>
    </Link>
  );
}
