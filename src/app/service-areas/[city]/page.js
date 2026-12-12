import { notFound } from "next/navigation";
import UnderConstruction from "@/components/ui/under-construction";
import { business, getCity, pageMeta } from "@/lib/business";

export const instant = false;

export function generateStaticParams() {
  return business.cities
    .filter((city) => city.slug)
    .map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) return {};

  return pageMeta({
    title: `Towing in ${city.name}, UT`,
    description: `Towing, accident recovery and roadside help in ${city.name}, Utah, from our Bluffdale yard. Call ${business.phoneDisplay}, 24 hours a day.`,
    path: `/service-areas/${city.slug}`,
  });
}

export default async function CityPage({ params }) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();

  return <UnderConstruction />;
}
