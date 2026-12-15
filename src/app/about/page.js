import AboutIntro from "@/components/sections/AboutIntro";
import Story from "@/components/sections/Story";
import WhyUs from "@/components/sections/WhyUs";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import Services from "@/components/sections/Services";
import Locations from "@/components/sections/Locations";
import { pageMeta } from "@/lib/business";

export const metadata = pageMeta({
  title: "About",
  description:
    "A locally owned towing company based in Bluffdale, Utah, on call day and night for drivers across the Salt Lake Valley.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutIntro />
      <Story />
      <WhyUs />
      <Testimonials />
      <Gallery />
      <Services />
      <Locations />
    </>
  );
}
