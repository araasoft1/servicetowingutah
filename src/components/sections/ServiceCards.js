import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { business } from "@/lib/business";

export default function ServiceCards() {
  return (
    <Section id="service-cards" tone="light" padded={false} className="py-14 sm:py-16">
      <Container>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
          {business.services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group relative isolate aspect-[4/3] overflow-hidden rounded-panel border border-black/10 bg-primary transition duration-300 hover:-translate-y-1 hover:border-black/20 hover:shadow-pill"
            >
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-[1.06]"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
              />

              <span className="absolute right-2 top-2 z-20 grid size-8 place-items-center rounded-[8px] bg-paper text-black ring-1 ring-black/10 transition-colors duration-300 group-hover:bg-secondary group-hover:ring-transparent sm:right-4 sm:top-4 sm:size-10">
                <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
              </span>

              <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-3 sm:p-5">
                <h2 className="text-body-sm font-black uppercase leading-tight text-white mix-blend-difference sm:text-body">
                  {service.name}
                </h2>
                <ArrowUpRight
                  size={18}
                  weight="bold"
                  aria-hidden="true"
                  className="shrink-0 text-white mix-blend-difference transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
