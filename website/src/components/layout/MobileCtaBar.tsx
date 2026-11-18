"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";

/** Sticky consultation bar for small screens. Hidden on the contact page and near the top. */
export function MobileCtaBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (pathname.startsWith("/contact")) return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-px border-t border-champagne/40 bg-charcoal pb-[env(safe-area-inset-bottom)] transition-transform duration-300 md:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
      aria-hidden={!show}
    >
      <Link href="/contact" tabIndex={show ? 0 : -1} className="flex min-h-[56px] flex-1 items-center justify-center bg-champagne text-[11px] font-bold uppercase tracking-[0.14em] text-charcoal">
        Request a Consultation
      </Link>
      <a href={`mailto:${site.email}`} tabIndex={show ? 0 : -1} className="flex min-h-[56px] w-[34%] items-center justify-center text-[11px] font-bold uppercase tracking-[0.14em] text-ivory">
        Email
      </a>
    </div>
  );
}
