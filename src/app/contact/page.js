import Contact from "@/components/sections/Contact";
import Testimonials from "@/components/sections/Testimonials";
import MapSnapshot from "@/components/sections/MapSnapshot";
import Services from "@/components/sections/Services";
import { pageMeta, breadcrumbJsonLd, jsonLdGraph, webPageJsonLd } from "@/lib/business";
import JsonLd from "@/components/ui/JsonLd";

const title = "Contact Dispatch — Call (801) 900-3869";
const description =
  "Call (801) 900-3869 any hour, any day, or send a message and we will call you back.";

export const metadata = pageMeta({
  title,
  description,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph(
          webPageJsonLd({ type: "ContactPage", title, description, path: "/contact" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        )}
      />
      <Contact />
      <Testimonials />
      <MapSnapshot />
      <Services />
    </>
  );
}
