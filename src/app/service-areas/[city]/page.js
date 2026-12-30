import { notFound } from "next/navigation";
import CityBody from "@/components/sections/CityBody";
import CityHero from "@/components/sections/CityHero";
import Locations from "@/components/sections/Locations";
import MapSnapshot from "@/components/sections/MapSnapshot";
import Services from "@/components/sections/Services";
import {
  business,
  getCity,
  pageMeta,
  breadcrumbJsonLd,
  faqJsonLd,
  jsonLdGraph,
  providerJsonLd,
} from "@/lib/business";
import { getCityContent } from "@/lib/cityContent";
import JsonLd from "@/components/ui/JsonLd";

// export const instant = false;

const descriptions = {
  bluffdale:
    "Accident recovery, emergency towing, EV flatbeds and fleet transport in Bluffdale, Utah. Call (801) 900-3869 any hour, any day.",
  draper:
    "Luxury, EV and accident towing in Draper, Utah, including dealership transport and remote-authorized pickups. Call (801) 900-3869.",
  "spanish-fork":
    "Luxury, classic and long-distance flatbed transport in Spanish Fork, Utah. Planned pickups — call (801) 900-3869 to plan yours.",
};

const ctas = {
  bluffdale: { primaryLabel: "Call dispatch", secondaryLabel: "Request a tow" },
  draper: { primaryLabel: "Call dispatch", secondaryLabel: "Request a tow" },
  "spanish-fork": { primaryLabel: "Call to plan pickup", secondaryLabel: "Request transport" },
};

const bodyPhotos = {
  bluffdale: {
    photo: "/images/photos/pickup-roadside.webp",
    photoAlt: "Pickup truck secured on a flatbed at the side of a suburban road",
  },
  draper: {
    photo: "/images/photos/mustang-flatbed.webp",
    photoAlt: "Classic car secured on a Service Towing Utah flatbed in Draper",
  },
  "spanish-fork": {
    photo: "/images/photos/vintage-car-flatbed.webp",
    photoAlt: "Vintage car loaded on a flatbed in a residential street",
  },
};

export function generateStaticParams() {
  return business.cities.filter((city) => city.slug).map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }) {
  const { city: slug } = await params;
  const city = getCity(slug);
  const content = getCityContent(slug);
  if (!city || !content) return {};
  return pageMeta({
    title: content.title,
    description: descriptions[slug],
    path: `/service-areas/${city.slug}`,
  });
}

export default async function CityPage({ params }) {
  const { city: slug } = await params;
  const city = getCity(slug);
  const content = getCityContent(slug);
  if (!city || !content) notFound();

  const url = `${business.siteUrl}/service-areas/${city.slug}`;
  const citySchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: content.title,
    serviceType: content.services.join(", "),
    description: descriptions[slug],
    provider: providerJsonLd(),
    areaServed: { "@type": "City", name: `${city.name}, ${business.address.region}` },
    url,
  };

  return (
    <>
      <JsonLd
        data={jsonLdGraph(
          citySchema,
          faqJsonLd(content.faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Locations", path: "/locations" },
            { name: `${city.name}, UT`, path: `/service-areas/${city.slug}` },
          ]),
        )}
      />
      <CityHero title={content.title} image={content.photo} imageAlt={content.photoAlt} {...ctas[slug]} />
      <CityBody city={city} content={content} {...bodyPhotos[slug]} />
      <Services />
      <Locations heading={`Towing around ${city.name}`} excludeSlug={city.slug} />
      {slug === "bluffdale" ? <MapSnapshot /> : null}
    </>
  );
}
