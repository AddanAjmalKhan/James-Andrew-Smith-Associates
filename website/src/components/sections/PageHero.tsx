import Link from "next/link";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/Heading";
import { ArchOrnament } from "@/components/ui/ArchOrnament";
import { Photo } from "@/components/ui/Photo";

type Props = {
  crumb: string;
  eyebrow: string;
  title: string;
  em?: string;
  lead: string;
  tone?: "light" | "dark";
  /** Arch-framed photograph shown on the right from `lg` up. */
  image?: { src: string; alt: string; position?: string };
};

export function PageHero({ crumb, eyebrow, title, em, lead, tone = "light", image }: Props) {
  const dark = tone === "dark";
  return (
    <section className={cn("relative overflow-hidden", dark ? "dark-surface bg-charcoal text-ivory" : "bg-ivory")}>
      {dark && !image && <ArchOrnament dark className="bottom-0 right-[7%] hidden h-[380px] w-[300px] lg:block" />}
      <div className={cn("container-page relative pb-16 pt-10 md:pb-20 md:pt-14", image && "lg:grid lg:grid-cols-[1.3fr_0.7fr] lg:items-center lg:gap-16")}>
        <div>
          <nav aria-label="Breadcrumb" className={cn("text-xs tracking-wide", dark ? "text-ivory/75" : "text-ink")}>
            <Link href="/" className="hover:underline">Home</Link> <span aria-hidden>/</span> <span>{crumb}</span>
          </nav>
          <Eyebrow className="mt-10">{eyebrow}</Eyebrow>
          <h1 className="mt-5 max-w-3xl text-balance text-display-xl font-medium">
            {title}
            {em && (<>{" "}<em className={cn("italic", dark ? "text-champagne" : "text-champagne-deep")}>{em}</em></>)}
          </h1>
          <p className={cn("mt-8 max-w-xl text-lg leading-[1.72]", dark ? "text-ivory/80" : "text-ink")}>{lead}</p>
        </div>

        {image && (
          <div className="relative mx-auto mt-12 hidden w-full max-w-[340px] lg:mt-0 lg:block lg:justify-self-end">
            <span aria-hidden className={cn("absolute -inset-3 rounded-arch border", dark ? "border-champagne/45" : "border-charcoal/20")} />
            <Photo
              src={image.src} alt={image.alt} arch priority position={image.position}
              sizes="340px" className="relative h-[clamp(360px,34vw,460px)] w-full"
            />
          </div>
        )}
      </div>
    </section>
  );
}
