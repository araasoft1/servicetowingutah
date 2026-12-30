import Link from "next/link";
import { ArrowRight, Phone } from "@phosphor-icons/react/dist/ssr";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { ActionButton } from "@/components/ui/action-button";
import { business } from "@/lib/business";

// The cities with their own page lead the list, except Spanish Fork, which is
// shown last because it is served for specialty and long-distance work.
const orderedCities = [...business.cities].sort((a, b) => {
  if (a.slug === "spanish-fork") return 1;
  if (b.slug === "spanish-fork") return -1;
  return Number(Boolean(b.slug)) - Number(Boolean(a.slug));
});

export default function Locations({ heading = "Where we work", excludeSlug }) {
  const listedCities = excludeSlug
    ? orderedCities.filter((city) => city.slug !== excludeSlug)
    : orderedCities;

  return (
    <Section
      id="locations"
      tone="light"
      padded={false}
      className="py-16 sm:py-20 lg:h-screen lg:py-0"
    >
      <div aria-hidden="true" className="topo-bg absolute inset-0" />

      <Container className="relative">
        <div className="grid gap-10 md:grid-cols-2 md:gap-12 lg:gap-20">
          <div>
            <h2 className="text-heading font-black uppercase">{heading}</h2>
            <p className="mt-8 text-body text-black/80">{business.intro.lead}</p>
            <p className="mt-4 text-body text-black/80">{business.intro.body[0]}</p>
            <div className="mt-8">
              <ActionButton href={business.phoneHref} icon={Phone} size="md">
                Call and ask
              </ActionButton>
            </div>
          </div>

          <ul className="border-t border-black/15 sm:grid sm:grid-cols-2 sm:gap-x-10">
            {listedCities.map((city) => (
              <li key={city.name} className="border-b border-black/15">
                {city.slug ? (
                  <Link
                    href={`/service-areas/${city.slug}`}
                    className="flex items-center justify-between gap-4 py-4 text-body font-bold text-black transition-colors duration-200 hover:text-primary"
                  >
                    {city.name}
                    <ArrowRight size={18} className="text-primary" aria-hidden="true" />
                  </Link>
                ) : (
                  <span className="flex items-center justify-between gap-4 py-4 text-body text-black/55">
                    {city.name}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
