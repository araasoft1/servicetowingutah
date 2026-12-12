import Contact from "@/components/sections/Contact";
import Testimonials from "@/components/sections/Testimonials";
import MapSnapshot from "@/components/sections/MapSnapshot";
import Services from "@/components/sections/Services";
import { pageMeta } from "@/lib/business";

export const metadata = pageMeta({
  title: "Contact",
  description:
    "Call (801) 900-3869 any hour, any day, or send a message and we will call you back.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Contact />
      <Testimonials />
      <MapSnapshot />
      <Services />
    </>
  );
}
