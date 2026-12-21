import AboutIntro from "@/components/sections/AboutIntro";
import Story from "@/components/sections/Story";
import WhyUs from "@/components/sections/WhyUs";
import AccidentHelp from "@/components/sections/AccidentHelp";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import Services from "@/components/sections/Services";
import Locations from "@/components/sections/Locations";
import AboutLegal from "@/components/sections/AboutLegal";
import { pageMeta, breadcrumbJsonLd, jsonLdGraph, webPageJsonLd } from "@/lib/business";
import JsonLd from "@/components/ui/JsonLd";

const title = "About Our Locally Owned Bluffdale Towing Company";
const description =
  "A locally owned towing company based in Bluffdale, Utah, on call day and night for drivers across the Salt Lake Valley.";

export const metadata = pageMeta({
  title,
  description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph(
          webPageJsonLd({ type: "AboutPage", title, description, path: "/about" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        )}
      />
      <AboutIntro />
      <Story />
      <WhyUs />
      <AccidentHelp />
      <Testimonials />
      <Gallery />
      <Services />
      <Locations />
      <AboutLegal />
    </>
  );
}
