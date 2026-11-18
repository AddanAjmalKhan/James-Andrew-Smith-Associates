import Link from "next/link";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/Heading";
import { ArchOrnament } from "@/components/ui/ArchOrnament";

type Props = {
  crumb: string;
  eyebrow: string;
  title: string;
  em?: string;
  lead: string;
  tone?: "light" | "dark";
};

export function PageHero({ crumb, eyebrow, title, em, lead, tone = "light" }: Props) {
  const dark = tone === "dark";
  return (
    <section className={cn("relative overflow-hidden", dark ? "dark-surface bg-charcoal text-ivory" : "bg-ivory")}>
      {dark && <ArchOrnament dark className="bottom-0 right-[7%] hidden h-[380px] w-[300px] lg:block" />}
      <div className="container-page relative pb-16 pt-10 md:pb-20 md:pt-14">
        <nav aria-label="Breadcrumb" className={cn("text-xs tracking-wide", dark ? "text-ivory/75" : "text-ink")}>
          <Link href="/" className="hover:underline">Home</Link> <span aria-hidden>/</span> <span>{crumb}</span>
        </nav>
        <Eyebrow className="mt-10">{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-3xl text-display-xl font-medium">
          {title}
          {em && (<>{" "}<em className={cn("italic", dark ? "text-champagne" : "text-champagne-deep")}>{em}</em></>)}
        </h1>
        <p className={cn("mt-8 max-w-xl text-lg leading-[1.72]", dark ? "text-ivory/80" : "text-ink")}>{lead}</p>
      </div>
    </section>
  );
}
