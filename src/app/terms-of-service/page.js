import LegalPage from "@/components/sections/LegalPage";
import JsonLd from "@/components/ui/JsonLd";
import { pageMeta, breadcrumbJsonLd, jsonLdGraph, webPageJsonLd } from "@/lib/business";
import { legalUpdated, termsSections } from "@/lib/legalContent";

const title = "Terms of Service";
const description =
  "Terms of Service for Service Towing Utah, including towing, accident recovery and vehicle transportation services.";

export const metadata = pageMeta({
  title,
  description,
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph(
          webPageJsonLd({ type: "WebPage", title, description, path: "/terms-of-service" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Terms of Service", path: "/terms-of-service" },
          ]),
        )}
      />
      <LegalPage title="Terms of Service" updated={legalUpdated} sections={termsSections} />
    </>
  );
}
