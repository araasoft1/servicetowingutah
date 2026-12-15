import { pageMeta } from "@/lib/business";
import CityCards from "@/components/sections/CityCards";
import LongForm from "@/components/sections/LongForm";
import Locations from "@/components/sections/Locations";
import LocationsHero from "@/components/sections/LocationsHero";
import MapSnapshot from "@/components/sections/MapSnapshot";
import Services from "@/components/sections/Services";
import { locationsArticle } from "@/lib/content";

export const metadata = pageMeta({
  title: "Locations",
  description:
    "Bluffdale, Draper and Spanish Fork towing along the I-15 corridor. Call (801) 900-3869 any hour, any day.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <>
      <LocationsHero />
      <CityCards />
      <LongForm article={locationsArticle} seed={1} />
      <Locations />
      <Services />
      <MapSnapshot />
    </>
  );
}
