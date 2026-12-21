import LegalPage from "@/components/sections/LegalPage";
import JsonLd from "@/components/ui/JsonLd";
import { pageMeta, breadcrumbJsonLd, jsonLdGraph, webPageJsonLd } from "@/lib/business";
import { legalUpdated, privacySections } from "@/lib/legalContent";

const title = "Privacy Policy";
const description =
  "How Service Towing Utah collects, uses and protects information submitted through servicetowingutah.com.";

export const metadata = pageMeta({
  title,
  description,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph(
          webPageJsonLd({ type: "WebPage", title, description, path: "/privacy-policy" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy-policy" },
          ]),
        )}
      />
      <LegalPage title="Privacy Policy" updated={legalUpdated} sections={privacySections} />
    </>
  );
}
