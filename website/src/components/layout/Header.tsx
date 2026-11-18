"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { primaryNav } from "@/data/navigation";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuTop, setMenuTop] = useState(72);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll, position the panel directly under the header, close on Escape / resize.
  useEffect(() => {
    if (!open) return;
    const place = () => setMenuTop(headerRef.current?.getBoundingClientRect().bottom ?? 72);
    place();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => (window.innerWidth >= 1280 ? setOpen(false) : place());
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header ref={headerRef} className="sticky top-0 z-50">
      <div className="hidden bg-charcoal text-xs tracking-wide text-ivory/80 lg:block">
        <div className="container-page flex justify-between gap-6 py-2.5">
          <span>{site.address.street} · {site.address.city}, {site.address.region} {site.address.postalCode}</span>
          <span>{site.hoursShort} · {site.email}</span>
        </div>
      </div>
      <div className={cn("border-b border-charcoal/15 bg-ivory/95 backdrop-blur transition-shadow", scrolled && "shadow-[0_10px_30px_-22px_rgba(37,42,48,.5)]")}>
        <div className="container-page flex items-center justify-between gap-4 py-3 xl:py-3.5">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center gap-6 whitespace-nowrap xl:flex">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "border-b-2 py-1.5 text-[13.5px] font-semibold tracking-wide transition-colors hover:text-charcoal",
                  isActive(item.href) ? "border-champagne text-charcoal" : "border-transparent text-ink",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/contact"
            className="hidden min-h-[46px] items-center whitespace-nowrap bg-charcoal px-5 text-[11px] font-bold uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-champagne hover:text-charcoal xl:inline-flex"
          >
            Request a Consultation
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 shrink-0 items-center justify-center border border-charcoal/30 xl:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          style={{ top: menuTop }}
          className="dark-surface fixed inset-x-0 bottom-0 z-50 overflow-y-auto overscroll-contain bg-charcoal text-ivory xl:hidden"
        >
          <nav aria-label="Mobile" className="container-page flex min-h-full flex-col pb-10 pt-4">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="flex items-center justify-between border-b border-champagne/25 py-4 font-serif text-[28px] font-medium"
              >
                <span className={cn(isActive(item.href) && "text-champagne")}>{item.label}</span>
                <ArrowRight size={18} className="text-champagne" aria-hidden />
              </Link>
            ))}
            <Link href="/contact" className="mt-8 inline-flex min-h-[54px] items-center justify-center bg-champagne px-7 text-xs font-bold uppercase tracking-[0.14em] text-charcoal">
              Request a Consultation
            </Link>
            <address className="mt-8 text-sm not-italic leading-relaxed text-ivory/70">
              {site.address.street}<br />{site.address.city}, {site.address.region} {site.address.postalCode}<br />
              <a href={`mailto:${site.email}`} className="mt-1 inline-block underline underline-offset-4">{site.email}</a><br />
              {site.hoursShort}
            </address>
          </nav>
        </div>
      )}
    </header>
  );
}
