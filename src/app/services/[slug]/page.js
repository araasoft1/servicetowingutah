import { notFound } from "next/navigation";
import CityHero from "@/components/sections/CityHero";
import ServiceBody from "@/components/sections/ServiceBody";
import Services from "@/components/sections/Services";
import Locations from "@/components/sections/Locations";
import { business, getService, pageMeta } from "@/lib/business";
import { getServiceContent } from "@/lib/serviceContent";

export const instant = false;

export function generateStaticParams() {
  return business.services.map((service) => ({ slug: service.slug }));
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
};

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  const content = getServiceContent(slug);
  if (!service || !content) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: content.title,
    serviceType: service.name,
    description: content.metaDescription,
    url: `${business.siteUrl}/services/${service.slug}`,
    areaServed: business.cities.map((city) => ({ "@type": "City", name: `${city.name}, UT` })),
    provider: {
      "@type": "AutoWrecker",
      name: business.name,
      telephone: business.phoneDisplay,
      address: {
        "@type": "PostalAddress",
        streetAddress: business.address.street,
        addressLocality: business.address.city,
        addressRegion: business.address.region,
        postalCode: business.address.postal,
        addressCountry: business.address.country,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CityHero
        title={content.title}
        image={content.heroPhoto}
        imageAlt={content.heroAlt}
        {...(ctaLabels[service.slug] || {})}
      />
      <ServiceBody service={service} content={content} />
      <Services heading={`Other services`} />
      <Locations heading="Where we work" />
    </>
  );
}
