import { Suspense } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaSection } from "@/components/sections/CtaSection";
import { InsightsBrowser } from "@/components/sections/InsightsBrowser";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Legal Insights | Trademark & IP Articles",
  description: "TTAB updates, trademark law, USPTO developments, infringement, intellectual property litigation, and damages and compensation.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <PageHero
        crumb="Insights" eyebrow="Legal Insights"
        title="Perspective on trademark law," em="plainly put."
        lead="Articles on TTAB updates, trademark law, USPTO developments, infringement, intellectual property litigation, and damages and compensation. Articles are drafts pending review by the firm’s attorneys."
        image={{ src: "/images/insight-ttab.jpg", alt: "A person reviewing a legal document" }}
      />
      <Suspense>
        <InsightsBrowser />
      </Suspense>
      <CtaSection />
    </>
  );
}
