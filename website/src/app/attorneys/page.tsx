import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { AttorneyProfile } from "@/components/cards/AttorneyProfile";
import { InlineCta } from "@/components/sections/InlineCta";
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
        lead="Only confirmed attorney information will be published. Everything else remains clearly marked as a placeholder until genuine details and photographs are supplied."
      />
      <div className="container-page pb-16">
        {attorneys.map((a) => <AttorneyProfile key={a.slug} attorney={a} />)}
        <InlineCta className="mb-10" title="Want to speak with an attorney?" text="Send a brief inquiry and the firm will respond during business hours." />
        <p className="border-t border-charcoal/25 pt-8 text-[13px] leading-relaxed text-ink">
          Open item: the exact number of attorneys (3 vs. 15+) and the leadership structure are to be confirmed. The profile template repeats for each attorney.
        </p>
      </div>
      <CtaSection />
    </>
  );
}
