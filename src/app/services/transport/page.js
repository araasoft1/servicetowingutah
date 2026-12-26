import ServiceBody from "@/components/sections/ServiceBody";
import TransportHero from "@/components/sections/TransportHero";
import TransportWork from "@/components/sections/TransportWork";
import LogisticsPartner from "@/components/sections/LogisticsPartner";
import Services from "@/components/sections/Services";
import Locations from "@/components/sections/Locations";
import JsonLd from "@/components/ui/JsonLd";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  getService,
  jsonLdGraph,
  pageMeta,
  serviceJsonLd,
  webPageJsonLd,
} from "@/lib/business";
import { getServiceContent } from "@/lib/serviceContent";

const service = getService("transport");
const content = getServiceContent("transport");

export const metadata = pageMeta({
  title: content.metaTitle,
  description: content.metaDescription,
  path: "/services/transport",
});

export default function TransportPage() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph(
          webPageJsonLd({
            title: content.metaTitle,
            description: content.metaDescription,
            path: "/services/transport",
          }),
          serviceJsonLd(service, content),
          faqJsonLd(content.faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Transport, Intercity & Long Distance Towing in Utah", path: "/services/transport" },
          ]),
        )}
      />
      <TransportHero />
      <ServiceBody service={service} content={content} />
      <TransportWork />
      <LogisticsPartner />
      <Services heading="What we do" />
      <Locations heading="Where we work" />
    </>
  );
}
