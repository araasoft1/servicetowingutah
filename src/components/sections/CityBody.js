import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import RichText from "@/components/ui/RichText";
import { business } from "@/lib/business";

export default function CityBody({ city, content, photo, photoAlt }) {
  const relatedServices = (content.relatedServices || [])
    .map((slug) => business.services.find((item) => item.slug === slug))
    .filter(Boolean);

  return (
    <Section id="city-detail" tone="light">
      <Container>
        <div className="grid items-start gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            {content.intro.map((paragraph) => (
              <p key={paragraph} className="text-body text-black/80 [&+&]:mt-5">
                <RichText text={paragraph} />
              </p>
            ))}

            <h2 className="mt-12 max-w-[24ch] text-[clamp(1.5rem,1.2rem+1.5vw,2.5rem)] font-black uppercase leading-[0.95]">
              {content.servicesHeading}
            </h2>

            <ul className="mt-6 border-t border-black/15">
              {content.services.map((service) => (
                <li
                  key={service}
                  className="flex items-start gap-3 border-b border-black/15 py-4 text-body"
                >
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-secondary" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <figure className="md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-panel bg-primary">
              <Image src={photo} alt={photoAlt} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
            </div>
          </figure>
        </div>

        {relatedServices.length > 0 && (
          <div className="mt-16 border-t border-black/15 pt-8">
            <h2 className="text-body font-black uppercase tracking-wide">
              Services in {city.name}
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-panel border border-black/10 bg-paper px-5 py-4 text-body font-bold transition duration-200 hover:-translate-y-1 hover:border-black/20 hover:shadow-pill"
                >
                  <span className="min-w-0">
                    {item.cardName} in {city.name}
                  </span>
                  <ArrowUpRight
                    size={18}
                    weight="bold"
                    aria-hidden="true"
                    className="shrink-0 text-secondary transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
              ))}
            </div>
          </div>
        )}

        {content.notes.map((note) => (
          <div key={note.title} className="mt-16 border-t border-black/15 pt-8">
            <h2 className="max-w-[30ch] text-body font-black uppercase tracking-wide">{note.title}</h2>
            <p className="mt-4 max-w-3xl text-body text-black/80">
              <RichText text={note.text} />
            </p>
          </div>
        ))}

        <div className="mt-16 border-t border-black/15 pt-8">
          <h2 className="text-[clamp(1.5rem,1.2rem+1.5vw,2.5rem)] font-black uppercase leading-[0.95]">
            Questions we get in {city.name}
          </h2>
          <div className="mt-8 max-w-3xl border-t border-black/15">
            {content.faqs.map((faq) => (
              <details key={faq.q} className="group border-b border-black/15 py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-body font-bold">
                  {faq.q}
                  <span
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-secondary transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-body text-black/80">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-black/15 pt-8">
          {[
            { href: "/services", text: "All towing services" },
            { href: "/locations", text: "Locations we serve" },
            { href: "/contact", text: "Contact and message form" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group inline-flex items-center gap-2 text-body font-bold uppercase tracking-wide text-primary hover:underline"
            >
              {item.text}
              <ArrowRight size={16} weight="bold" aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
