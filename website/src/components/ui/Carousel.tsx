"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  /** Layout classes applied from `md` upward (e.g. "md:grid md:grid-cols-3 md:gap-8"). */
  desktopClassName?: string;
  /** Extra classes for each slide wrapper. */
  itemClassName?: string;
  /** Slide width on mobile. */
  slideWidth?: string;
  label: string;
  /** Light controls for dark backgrounds. */
  dark?: boolean;
};

/**
 * Below `md`: a native scroll-snap carousel with arrows and dots.
 * From `md` up: the children are laid out by `desktopClassName` (grid/list).
 */
export function Carousel({ children, desktopClassName, itemClassName, slideWidth = "basis-[84%]", label, dark }: Props) {
  const items = Children.toArray(children);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const slide = el.children[0] as HTMLElement | undefined;
    if (!slide) return;
    const step = slide.offsetWidth + 16;
    setActive(Math.min(items.length - 1, Math.max(0, Math.round(el.scrollLeft / step))));
  }, [items.length]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  const go = (dir: -1 | 1) => {
    const el = track.current;
    if (!el) return;
    const slide = el.children[0] as HTMLElement | undefined;
    el.scrollBy({ left: dir * ((slide?.offsetWidth ?? 280) + 16), behavior: "smooth" });
  };

  const btn = cn(
    "flex h-11 w-11 items-center justify-center border transition-colors disabled:opacity-35",
    dark ? "border-ivory/40 text-ivory hover:bg-ivory hover:text-charcoal" : "border-charcoal/40 text-charcoal hover:bg-charcoal hover:text-ivory",
  );

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className="min-w-0 max-w-full">
      <div
        ref={track}
        className={cn(
          "-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 [&::-webkit-scrollbar]:hidden",
          "md:mx-0 md:block md:snap-none md:overflow-visible md:p-0",
          desktopClassName,
        )}
      >
        {items.map((child, i) => (
          <div key={i} className={cn("min-w-0 shrink-0 snap-start", slideWidth, "md:basis-auto [&>*]:h-full", itemClassName)}>
            {child}
          </div>
        ))}
      </div>

      {items.length > 1 && (
        <div className="mt-5 flex items-center justify-between md:hidden">
          <div className="flex gap-2" aria-hidden>
            {items.map((_, i) => (
              <span key={i} className={cn("h-1.5 transition-all", i === active ? (dark ? "w-6 bg-champagne" : "w-6 bg-charcoal") : dark ? "w-1.5 bg-ivory/35" : "w-1.5 bg-charcoal/30")} />
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" className={btn} onClick={() => go(-1)} disabled={active === 0} aria-label="Previous"><ChevronLeft size={18} /></button>
            <button type="button" className={btn} onClick={() => go(1)} disabled={active === items.length - 1} aria-label="Next"><ChevronRight size={18} /></button>
          </div>
        </div>
      )}
    </div>
  );
}
