import { PageHero } from "@/components/sections/PageHero";

/** Shell for legal notices. Copy must be supplied/approved by the firm (brief §11, §13). */
export function LegalPage({ crumb, title, intro, children }: { crumb: string; title: string; intro: string; children?: React.ReactNode }) {
  return (
    <>
      <PageHero crumb={crumb} eyebrow="Legal" title={title} lead={intro} />
      <section className="bg-ivory pb-24">
        <div className="container-page max-w-3xl">
          <p className="border border-dashed border-charcoal/40 p-6 text-[15px] leading-relaxed text-ink">
            [Placeholder — the final text of this notice is pending the firm’s attorneys. It must be reviewed against applicable California and other jurisdictional attorney advertising and professional responsibility rules before publication.]
          </p>
          <div className="mt-10 space-y-5 text-[16px] leading-[1.8] text-ink">{children}</div>
        </div>
      </section>
    </>
  );
}
