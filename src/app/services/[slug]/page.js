import { notFound } from "next/navigation";
import CityHero from "@/components/sections/CityHero";
import ServiceBody from "@/components/sections/ServiceBody";
import LogisticsPartner from "@/components/sections/LogisticsPartner";
import Services from "@/components/sections/Services";
import Locations from "@/components/sections/Locations";
import {
  business,
  getService,
  pageMeta,
  breadcrumbJsonLd,
  faqJsonLd,
  jsonLdGraph,
  serviceJsonLd,
} from "@/lib/business";
import { getServiceContent } from "@/lib/serviceContent";
import JsonLd from "@/components/ui/JsonLd";

// export const instant = false;

export function generateStaticParams() {
  return business.services
    .filter((service) => service.slug !== "transport")
    .map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  const content = getServiceContent(slug);
  if (!service || !content) return {};

  return pageMeta({
    title: content.metaTitle,
    description: content.metaDescription,
    path: `/services/${service.slug}`,
  });
}

const ctaLabels = {
  "accident-recovery": { primaryLabel: "Call dispatch", secondaryLabel: "Request a tow" },
  "flatbed-ev-luxury": { primaryLabel: "Call dispatch", secondaryLabel: "Request transport" },
  "roadside-assistance": { primaryLabel: "Call dispatch", secondaryLabel: "Request a tow" },
  "commercial-fleet": { primaryLabel: "Call dispatch", secondaryLabel: "Request transport" },
  transport: { primaryLabel: "Call dispatch", secondaryLabel: "Request transport" },
};

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  const content = getServiceContent(slug);
  if (!service || !content) notFound();

  const serviceSchema = serviceJsonLd(service, content);

  return (
    <>
      <JsonLd
        data={jsonLdGraph(
          serviceSchema,
          faqJsonLd(content.faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: content.metaTitle, path: `/services/${service.slug}` },
          ]),
        )}
      />
      <CityHero
        title={content.title}
        image={content.heroPhoto}
        imageAlt={content.heroAlt}
        {...(ctaLabels[service.slug] || {})}
      />
      <ServiceBody service={service} content={content} />
      {(service.slug === "commercial" || service.slug === "accident-recovery") && (
        <LogisticsPartner />
      )}
      <Services heading="What we do" />
      <Locations heading="Where we work" />
    </>
  );
}
