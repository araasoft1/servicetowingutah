import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { business } from "@/lib/business";

export default function CityCards() {
  const cities = business.cities.filter((city) => city.slug);

  return (
    <Section id="cities" tone="light">
      <Container>
        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          {cities.map((city) => (
            <Link
              key={city.slug}
              href={`/service-areas/${city.slug}`}
              className="group flex flex-col overflow-hidden rounded-panel border border-black/10 bg-paper transition duration-300 hover:-translate-y-1 hover:border-black/20 hover:shadow-pill"
            >
              <span className="relative aspect-[4/3] w-full overflow-hidden bg-primary">
                <Image
                  src={city.image}
                  alt={`Towing in ${city.name}, Utah`}
                  fill
                  sizes="(max-width: 640px) 30vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </span>
              <span className="flex items-center justify-between gap-1.5 p-2.5 sm:gap-3 sm:p-6">
                <span className="text-[0.8rem] font-black uppercase leading-tight sm:text-body">
                  {city.name}
                </span>
                <ArrowUpRight
                  size={22}
                  weight="bold"
                  className="h-4 w-4 shrink-0 text-secondary transition-transform duration-200 group-hover:translate-x-0.5 sm:h-[22px] sm:w-[22px]"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
