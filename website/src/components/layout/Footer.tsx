import Link from "next/link";
import { Logo } from "./Logo";
import { footerNav } from "@/data/navigation";
import { disclaimers, site } from "@/data/site";

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="font-sans text-[11px] font-bold uppercase tracking-eyebrow text-champagne">{title}</h2>
      <ul className="mt-5 flex flex-col gap-3 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-ivory/85 transition-colors hover:text-champagne">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="dark-surface bg-charcoal text-ivory">
      <div className="container-page pb-24 pt-14 md:pb-8 md:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
          <div>
            <Logo dark className="[&_span:nth-child(2)>span:first-child]:text-ivory" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/75">{site.tagline}. Established {site.established}.</p>
          </div>
          <Column title="Practice" links={footerNav.practice} />
          <Column title="Firm" links={footerNav.firm} />
          <div>
            <h2 className="font-sans text-[11px] font-bold uppercase tracking-eyebrow text-champagne">Contact</h2>
            <address className="mt-5 flex flex-col gap-3 text-sm not-italic leading-relaxed text-ivory/85">
              <span>{site.address.street}<br />{site.address.city}, {site.address.region} {site.address.postalCode}<br />{site.address.country}</span>
              <a href={`mailto:${site.email}`} className="hover:text-champagne">{site.email}</a>
              <a href={site.phoneHref} className="hover:text-champagne">Tel: {site.phone}</a>
              <span>{site.hours}</span>
              <span>LinkedIn: {site.linkedin}</span>
            </address>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-6 border-t border-champagne/30 pt-7 lg:flex-row lg:justify-between">
          <p className="max-w-3xl text-xs leading-[1.75] text-ivory/70">
            {disclaimers.short} {disclaimers.review}
          </p>
          <div className="flex flex-wrap items-start gap-x-6 gap-y-2 text-xs">
            {footerNav.legal.map((l) => (
              <Link key={l.href} href={l.href} className="text-ivory/85 underline underline-offset-4 hover:text-champagne">{l.label}</Link>
            ))}
            <span className="text-ivory/70">© {new Date().getFullYear()} {site.name}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
