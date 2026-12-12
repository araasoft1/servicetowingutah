import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import { business } from "@/lib/business";

export default function Services({ heading = "Services" }) {
  return (
    <Section id="services" tone="light" full className="py-14 sm:py-16">
      <Container>
        <SectionHeader title={heading} />

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
          {business.services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex flex-col overflow-hidden rounded-panel border border-black/10 bg-paper transition duration-300 hover:-translate-y-1 hover:border-black/20 hover:shadow-pill"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.06]"
                />
                <span
                  className="absolute right-2 top-2 grid size-8 place-items-center rounded-[8px] bg-paper text-black ring-1 ring-black/10 transition-colors duration-300 group-hover:bg-secondary group-hover:text-black group-hover:ring-transparent sm:right-4 sm:top-4 sm:size-10"
                  aria-hidden="true"
                >
                  <ArrowUpRight size={18} weight="bold" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-3 sm:p-5">
                <h3 className="text-body-sm font-black uppercase leading-tight sm:text-body">
                  {service.name}
                </h3>
                <p className="mt-2 hidden text-body-sm text-black/70 sm:block">{service.tagline}</p>
                <p className="mt-3 hidden text-body-sm text-black/60 sm:mt-3 sm:line-clamp-2">
                  {service.includes.join(" · ")}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
