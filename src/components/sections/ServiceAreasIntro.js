import Link from "next/link";
import { ArrowUpRight, Phone } from "@phosphor-icons/react/dist/ssr";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { ActionButton } from "@/components/ui/action-button";
import { business } from "@/lib/business";

const placeSlugs = Object.fromEntries(
  business.cities.filter((city) => city.slug).map((city) => [city.name, city.slug])
);

const places = [
  "Bluffdale",
  "Draper",
  "Riverton",
  "Herriman",
  "South Jordan",
  "Sandy",
  "Lehi",
  "Highland",
  "Alpine",
  "American Fork",
  "Saratoga Springs",
  "Eagle Mountain",
  "Spanish Fork",
];

export default function ServiceAreasIntro() {
  return (
    <Section id="service-areas-intro" tone="light" padded={false}>
      <Container>
        <div className="relative overflow-hidden rounded-panel bg-secondary px-6 py-10 text-black shadow-pill sm:px-10 sm:py-12 lg:px-16 lg:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-white/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 size-72 rounded-full bg-primary/20 blur-3xl"
          />

          <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
            <p className="text-body text-black/80">
              Professional towing and accident recovery throughout Salt Lake and Utah counties,
              focused on the I-15 corridor between Salt Lake City and Lehi.
            </p>

            <ul className="mt-8 flex flex-wrap justify-center gap-2">
              {places.map((place) => {
                const slug = placeSlugs[place];
                const chip =
                  "inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white/25 px-3.5 py-2 text-body-sm font-bold leading-none";

                return (
                  <li key={place}>
                    {slug ? (
                      <Link
                        href={`/service-areas/${slug}`}
                        className={`${chip} transition-colors duration-200 hover:border-black/35 hover:bg-white/50`}
                      >
                        {place}
                        <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                      </Link>
                    ) : (
                      <span className={chip}>{place}</span>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-8">
              <ActionButton
                href={business.phoneHref}
                icon={Phone}
                size="md"
                tileClassName="bg-white text-black"
              >
                Call now
              </ActionButton>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
