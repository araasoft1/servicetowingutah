import { notFound } from "next/navigation";
import UnderConstruction from "@/components/ui/under-construction";
import { business, getService, pageMeta } from "@/lib/business";

export const instant = false;

export function generateStaticParams() {
  return business.services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return pageMeta({
    title: service.name,
    description: service.tagline,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return <UnderConstruction />;
}
