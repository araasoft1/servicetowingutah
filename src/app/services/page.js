import CityCards from "@/components/sections/CityCards";
import Gallery from "@/components/sections/Gallery";
import LongForm from "@/components/sections/LongForm";
import PhotoWall from "@/components/sections/PhotoWall";
import ServiceCards from "@/components/sections/ServiceCards";
import ServicesIntro from "@/components/sections/ServicesIntro";
import WhyTrustUs from "@/components/sections/WhyTrustUs";
import { pageMeta } from "@/lib/business";
import { servicesArticle } from "@/lib/content";

export const metadata = pageMeta({
  title: "Services",
  description:
    "Accident recovery, flatbed and EV transport, roadside assistance, and commercial fleet towing across northern Utah.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <ServicesIntro />
      <PhotoWall />
      <ServiceCards />
      <LongForm article={servicesArticle} seed={2} />
      {/* <WhyTrustUs /> */}
      <Gallery />
      <CityCards />
    </>
  );
}
