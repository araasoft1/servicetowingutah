import { business } from "@/lib/business";

export default function sitemap() {
  const routes = [
    "",
    "/about",
    "/contact",
    "/services",
    ...business.services.map((service) => `/services/${service.slug}`),
    ...business.cities
      .filter((city) => city.slug)
      .map((city) => `/service-areas/${city.slug}`),
  ];

  return routes.map((route) => ({
    url: `${business.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
