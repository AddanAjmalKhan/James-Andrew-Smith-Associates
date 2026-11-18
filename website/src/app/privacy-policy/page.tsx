import { LegalPage } from "@/components/sections/LegalPage";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({ title: "Privacy Policy", description: "Privacy policy of James Andrew Smith & Associates.", path: "/privacy-policy" });

export default function PrivacyPage() {
  return (
    <LegalPage crumb="Privacy Policy" title="Privacy Policy" intro="How information submitted through this website is handled.">
      <p>The firm’s existing privacy policy has not yet been supplied. This page will carry the approved policy.</p>
      <p>Please do not send confidential or privileged information through the website’s inquiry form. It is not a secure channel.</p>
    </LegalPage>
  );
}
