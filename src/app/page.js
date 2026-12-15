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
        title="Towing in Bluffdale, Utah"
        description="Flatbed towing, accident recovery and roadside help for luxury, electric and everyday vehicles, day or night, along the I-15 corridor."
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
