import Hero from "@/components/sections/Hero";
import HomeAbout from "@/components/sections/HomeAbout";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import Services from "@/components/sections/Services";
import TransportationProcess from "@/components/sections/TransportationProcess";
import LogisticsPartner from "@/components/sections/LogisticsPartner";
import Locations from "@/components/sections/Locations";
import MapSnapshot from "@/components/sections/MapSnapshot";
import FAQ from "@/components/sections/FAQ";
import JsonLd from "@/components/ui/JsonLd";
import { faqJsonLd, jsonLdGraph, pageMeta, webPageJsonLd } from "@/lib/business";
import { homeFaqs } from "@/lib/faqContent";

const title = "24/7 Towing in Bluffdale, UT | Service Towing Utah";
const description =
  "Flatbed towing, accident recovery and roadside help across Bluffdale, Draper and the Salt Lake Valley. Call (801) 900-3869, any hour.";

export const metadata = pageMeta({
  title,
  description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph(
          webPageJsonLd({ title, description, path: "/" }),
          faqJsonLd(homeFaqs)
        )}
      />
      <Hero
        title="Towing in Bluffdale, Utah"
        description="Flatbed towing, accident recovery and roadside help for luxury, electric and everyday vehicles, day or night, along the I-15 corridor."
      />
      <HomeAbout />
      <Testimonials />
      <Gallery />
      <Services />
      <TransportationProcess />
      <LogisticsPartner />
      <Locations />
      <MapSnapshot />
      <FAQ />
    </>
  );
}
