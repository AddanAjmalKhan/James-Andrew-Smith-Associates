import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PracticeArea } from "@/data/practice-areas";

export function PracticeAreaCard({ area }: { area: PracticeArea }) {
  return (
    <Link
      href={area.href}
      className="group flex min-h-[280px] flex-col bg-ivory p-8 transition-colors duration-300 hover:bg-charcoal hover:text-ivory"
    >
      <span className="font-serif text-xl italic text-champagne-deep transition-colors group-hover:text-champagne">{area.number}</span>
      <h3 className="mt-7 text-[28px] font-medium leading-[1.1]">{area.title}</h3>
      <p className="mt-3.5 flex-1 text-sm leading-relaxed text-ink transition-colors group-hover:text-ivory/80">{area.summary}</p>
      <ArrowRight aria-hidden className="mt-5 transition-transform group-hover:translate-x-1" size={20} />
    </Link>
  );
}
