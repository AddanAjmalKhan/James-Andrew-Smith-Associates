import { LegalPage } from "@/components/sections/LegalPage";
import { buildMetadata } from "@/lib/metadata";
import { disclaimers } from "@/data/site";

export const metadata = buildMetadata({ title: "Legal Disclaimer", description: "Legal disclaimer and attorney advertising notice.", path: "/legal-disclaimer" });

export default function DisclaimerPage() {
  return (
    <LegalPage crumb="Legal Disclaimer" title="Legal Disclaimer" intro="General notices about the information on this website.">
      <p>{disclaimers.short}</p>
      <p>{disclaimers.remedies}</p>
      <p>{disclaimers.form}</p>
    </LegalPage>
  );
}
