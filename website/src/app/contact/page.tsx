import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/data/site";

export const metadata = buildMetadata({
  title: "Contact | Request a Consultation",
  description: `Request a consultation with ${site.name}. ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}.`,
  path: "/contact",
});

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
  return (
    <>
      <PageHero
        crumb="Contact" eyebrow="Contact"
        title="Tell us about" em="your matter."
        lead="Request a consultation with the firm. We respond to inquiries during business hours."
        image={{ src: "/images/contact-meeting.jpg", alt: "Colleagues working together at a table with a laptop" }}
      />
      <section className="bg-ivory pb-24 md:pb-32">
        <div className="container-page grid gap-16 lg:grid-cols-[2fr_1fr] lg:gap-24">
          <ContactForm topic={topic} />
          <aside className="self-start border-t-[3px] border-champagne pt-7">
            <h2 className="font-serif text-4xl font-medium">The office</h2>
            <address className="prose-body mt-5 not-italic !text-charcoal">
              {site.address.street}<br />{site.address.city}, {site.address.region} {site.address.postalCode}<br />{site.address.country}
            </address>
            <dl className="mt-7 text-sm leading-relaxed">
              <dt className="text-[11px] font-bold uppercase tracking-eyebrow text-champagne-deep">Email</dt>
              <dd className="mb-5 mt-1.5"><a className="underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a></dd>
              <dt className="text-[11px] font-bold uppercase tracking-eyebrow text-champagne-deep">Telephone</dt>
              <dd className="mb-5 mt-1.5"><a className="underline underline-offset-4" href={site.phoneHref}>{site.phone}</a></dd>
              <dt className="text-[11px] font-bold uppercase tracking-eyebrow text-champagne-deep">Business hours</dt>
              <dd className="mt-1.5">{site.hours}</dd>
            </dl>
            <iframe
              title={`Map showing ${site.name} office`} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              className="mt-8 h-56 w-full border border-charcoal/20 grayscale"
            />
          </aside>
        </div>
      </section>
    </>
  );
}
