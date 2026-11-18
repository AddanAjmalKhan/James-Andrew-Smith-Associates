import { Hero } from "@/components/sections/home/Hero";
import {
  ServiceStrip, FirmIntro, PracticeAreasSection, TtabSection, InfringementSection,
  DamagesSection, AttorneyIntro, WhyChoose, InsightsPreview,
} from "@/components/sections/home/HomeSections";
import { StatsSection } from "@/components/sections/StatsSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { homeStatIds } from "@/data/stats";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceStrip />
      <FirmIntro />
      <PracticeAreasSection />
      <TtabSection />
      <InfringementSection />
      <DamagesSection />
      <StatsSection ids={homeStatIds} />
      <AttorneyIntro />
      <WhyChoose />
      <InsightsPreview />
      <CtaSection />
    </>
  );
}
