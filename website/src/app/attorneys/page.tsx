import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { InlineCta } from "@/components/sections/InlineCta";
import { AttorneyCard } from "@/components/cards/AttorneyCard";
import { Carousel } from "@/components/ui/Carousel";
import { buildMetadata } from "@/lib/metadata";
import { attorneys } from "@/data/attorneys";

export const metadata = buildMetadata({
  title: "Attorneys",
  description: "Attorney profiles at James Andrew Smith & Associates.",
  path: "/attorneys",
});

export default function AttorneysPage() {
  return (
    <>
      <PageHero
        crumb="Attorneys" eyebrow="The Team"
        title="Counsel for brands," em="in dispute and in growth."
        lead="Meet the attorneys. Profiles are being finalized with each attorney, and details not yet confirmed are marked."
      />

      <section className="bg-ivory pb-16 md:pb-24">
        <div className="container-page">
          <Carousel label="Attorneys" slideWidth="basis-[80%]" desktopClassName="md:grid md:grid-cols-3 md:gap-10 lg:gap-14">
            {attorneys.map((a) => <AttorneyCard key={a.slug} attorney={a} />)}
          </Carousel>

          <InlineCta className="mt-16" title="Want to speak with an attorney?" text="Send a brief inquiry and the firm will respond during business hours." />
          <p className="mt-8 text-[13px] leading-relaxed text-ink">
            Open item: the exact number of attorneys (3 vs. 15+) and the leadership structure are to be confirmed.
          </p>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
