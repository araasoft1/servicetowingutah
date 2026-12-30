import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { ArrowUpRight, Plus } from "@phosphor-icons/react/dist/ssr";
import { business, getCity } from "@/lib/business";
import { serviceRelated, serviceCities } from "@/lib/serviceContent";
import RichText from "@/components/ui/RichText";

export default function ServiceBody({ service, content }) {
  const related = (serviceRelated[service.slug] || [])
    .map((slug) => business.services.find((item) => item.slug === slug))
    .filter(Boolean);

  const cities = (serviceCities[service.slug] || []).map((slug) => getCity(slug)).filter(Boolean);

  return (
    <Section id="service-detail" tone="light">
      <Container>
        <div className="grid items-start gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            {content.intro.map((paragraph) => (
              <p key={paragraph} className="text-body text-black/80 [&+&]:mt-5">
                <RichText text={paragraph} />
              </p>
            ))}

            <h2 className="mt-14 text-[clamp(1.5rem,1.2rem+1.5vw,2.5rem)] font-black uppercase leading-[0.95]">
              {content.servicesHeading}
            </h2>
            <ul className="mt-8 border-t border-black/15">
              {content.services.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-4 border-b border-black/15 py-4 text-body text-black/80"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-2 shrink-0 bg-secondary"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-14 flex flex-col gap-10">
              {content.notes.map((note) => (
                <div key={note.title} className="border-t border-black/15 pt-6">
                  <h3 className="text-body font-black uppercase tracking-wide">{note.title}</h3>
                  <p className="mt-3 text-body text-black/80">
                    <RichText text={note.text} />
                  </p>
                </div>
              ))}
            </div>

            <h2 className="mt-16 text-[clamp(1.5rem,1.2rem+1.5vw,2.5rem)] font-black uppercase leading-[0.95]">
              Questions about {service.name.toLowerCase()}
            </h2>
            <div className="mt-6 border-t border-black/15">
              {content.faqs.map((faq) => (
                <details key={faq.q} className="group border-b border-black/15 py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-body font-bold">
                    {faq.q}
                    <Plus
                      size={18}
                      weight="bold"
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-secondary transition-transform duration-200 group-open:rotate-45"
                    />
                  </summary>
                  <p className="mt-3 max-w-2xl text-body text-black/70">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="md:col-span-5">
            <figure className="relative aspect-[4/5] overflow-hidden rounded-panel bg-primary">
              <Image
                src={content.bodyPhoto}
                alt={content.bodyAlt}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </figure>
            <p className="mt-4 text-body-sm text-black/60">{content.bodyAlt}</p>
          </div>
        </div>

        {cities.length > 0 && (
          <div className="mt-16 border-t border-black/15 pt-8">
            <h2 className="text-body font-black uppercase tracking-wide">Where we do this</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {cities.map((city) => (
                <Link
                  key={city.slug}
                  href={`/service-areas/${city.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-panel border border-black/10 bg-paper px-5 py-4 text-body font-bold transition duration-200 hover:-translate-y-1 hover:border-black/20 hover:shadow-pill"
                >
                  <span className="min-w-0">
                    {service.cardName} in {city.name}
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

        <div className="mt-16 border-t border-black/15 pt-8">
          <h2 className="text-body font-black uppercase tracking-wide">Other services</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group flex items-center justify-between gap-4 rounded-panel border border-black/10 bg-paper px-5 py-4 text-body font-bold transition duration-200 hover:-translate-y-1 hover:border-black/20 hover:shadow-pill"
              >
                <span className="min-w-0">{item.name}</span>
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
      </Container>
    </Section>
  );
}
