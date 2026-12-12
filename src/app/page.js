import Hero from "@/components/sections/Hero";
import HomeAbout from "@/components/sections/HomeAbout";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import Services from "@/components/sections/Services";
import Locations from "@/components/sections/Locations";
import MapSnapshot from "@/components/sections/MapSnapshot";

export default function Home() {
  return (
    <>
      <Hero
        title="24/7 towing in Bluffdale, Utah"
        description="Flatbed towing, accident recovery and roadside help, day or night, from our yard on 14600 South."
      />
      <HomeAbout />
      <Testimonials />
      <Gallery />
      <Services />
      <Locations />
      <MapSnapshot />
    </>
  );
}
