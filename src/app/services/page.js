import CityCards from "@/components/sections/CityCards";
import Gallery from "@/components/sections/Gallery";
import LongForm from "@/components/sections/LongForm";
import PhotoWall from "@/components/sections/PhotoWall";
import ServiceCards from "@/components/sections/ServiceCards";
import ServicesIntro from "@/components/sections/ServicesIntro";
import TransportationProcess from "@/components/sections/TransportationProcess";
import LogisticsPartner from "@/components/sections/LogisticsPartner";
import WhyTrustUs from "@/components/sections/WhyTrustUs";
import {
  business,
  pageMeta,
  breadcrumbJsonLd,
  faqJsonLd,
  itemListJsonLd,
  jsonLdGraph,
  webPageJsonLd,
} from "@/lib/business";
import { servicesArticle } from "@/lib/content";
import JsonLd from "@/components/ui/JsonLd";

const title = "Towing Services in Bluffdale, Draper & Spanish Fork";
const description =
  "Accident recovery, flatbed and EV transport, roadside assistance, and commercial fleet towing across northern Utah.";

export const metadata = pageMeta({
  title,
  description,
  path: "/services",
});

export default function ServicesPage() {
  const faqs = servicesArticle.blocks.find((block) => block.type === "faq")?.items;

  return (
    <>
      <JsonLd
        data={jsonLdGraph(
          webPageJsonLd({ type: "CollectionPage", title, description, path: "/services" }),
          itemListJsonLd({
            name: "Towing services",
            items: business.services.map((service) => ({
              name: service.name,
              path: `/services/${service.slug}`,
            })),
          }),
          faqJsonLd(faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        )}
      />
      <ServicesIntro />
      <PhotoWall />
      <ServiceCards />
      <TransportationProcess />
      <LongForm article={servicesArticle} seed={2} />
      <LogisticsPartner />
      {/* <WhyTrustUs /> */}
      <Gallery />
      <CityCards />
    </>
  );
}
