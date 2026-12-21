import {
  business,
  pageMeta,
  breadcrumbJsonLd,
  faqJsonLd,
  itemListJsonLd,
  jsonLdGraph,
  webPageJsonLd,
} from "@/lib/business";
import JsonLd from "@/components/ui/JsonLd";
import CityCards from "@/components/sections/CityCards";
import LongForm from "@/components/sections/LongForm";
import MapSnapshot from "@/components/sections/MapSnapshot";
import LocationsHero from "@/components/sections/LocationsHero";
import ServiceAreasIntro from "@/components/sections/ServiceAreasIntro";
import Services from "@/components/sections/Services";
import { locationsArticle } from "@/lib/content";

const title = "Towing Service Areas Along the I-15 Corridor in Utah";
const description =
  "Bluffdale, Draper and Spanish Fork towing along the I-15 corridor. Call (801) 900-3869 any hour, any day.";

export const metadata = pageMeta({
  title,
  description,
  path: "/locations",
});

export default function LocationsPage() {
  const faqs = locationsArticle.blocks.find((block) => block.type === "faq")?.items;

  return (
    <>
      <JsonLd
        data={jsonLdGraph(
          webPageJsonLd({ type: "CollectionPage", title, description, path: "/locations" }),
          itemListJsonLd({
            name: "Service areas with dedicated pages",
            items: business.cities
              .filter((city) => city.slug)
              .map((city) => ({
                name: `${city.name}, UT`,
                path: `/service-areas/${city.slug}`,
              })),
          }),
          faqJsonLd(faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Locations", path: "/locations" },
          ]),
        )}
      />
      <LocationsHero />
      <CityCards />
      <ServiceAreasIntro />
      <LongForm article={locationsArticle} seed={1} />
      <Services />
      <MapSnapshot />
    </>
  );
}
