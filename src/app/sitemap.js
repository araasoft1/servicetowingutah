import { business } from "@/lib/business";
export const dynamic = "force-static";
// Every public route: one home page, the two hub pages, four service pages,
// three service-area pages, about and contact. The 404 is intentionally absent.
export default function sitemap() {
  const lastModified = new Date();

  const entries = [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    { path: "/services", changeFrequency: "monthly", priority: 0.9 },
    { path: "/locations", changeFrequency: "monthly", priority: 0.9 },
    ...business.services.map((service) => ({
      path: `/services/${service.slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
    ...business.cities
      .filter((city) => city.slug)
      .map((city) => ({
        path: `/service-areas/${city.slug}`,
        changeFrequency: "monthly",
        priority: 0.8,
      })),
    { path: "/contact", changeFrequency: "yearly", priority: 0.7 },
    { path: "/about", changeFrequency: "yearly", priority: 0.6 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.2 },
    { path: "/terms-of-service", changeFrequency: "yearly", priority: 0.2 },
  ];

  return entries.map((entry) => ({
    url: `${business.siteUrl}${entry.path}`,
    lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
