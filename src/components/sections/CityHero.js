import Image from "next/image";
import { ArrowUpRight, Phone } from "@phosphor-icons/react/dist/ssr";
import Container from "@/components/ui/Container";
import { business } from "@/lib/business";

export default function CityHero({ title, image, imageAlt, primaryLabel, secondaryLabel = "Request a tow" }) {
  return (
    <section className="relative flex min-h-[calc(100svh-5.5rem)] items-end overflow-hidden bg-primary text-white lg:min-h-screen">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-primary/05 to-primary/05" />

      <Container className="relative w-full pb-16 pt-40">
        <h1 className="max-w-[18ch] text-display font-black uppercase leading-[0.9]">{title}</h1>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={business.phoneHref}
            className="btn btn-xl rounded-xl border-0 bg-secondary text-black hover:bg-black hover:text-white"
          >
            <Phone size={18} weight="fill" aria-hidden="true" />
            {primaryLabel}
          </a>
          <a
            href="/contact"
            className="btn btn-xl btn-outline rounded-xl border-white/70 bg-transparent text-white hover:border-white hover:bg-white hover:text-primary"
          >
            {secondaryLabel}
            <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
