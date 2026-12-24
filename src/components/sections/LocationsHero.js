import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "@phosphor-icons/react/dist/ssr";
import Container from "@/components/ui/Container";
import { business } from "@/lib/business";

export default function LocationsHero() {
  return (
    <section className="flex min-h-[calc(100svh-5.5rem)] items-end overflow-hidden bg-primary text-white lg:min-h-screen">
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src={business.locationsHeroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/01 to-black/01"
      />

      <Container className="relative w-full pb-16 pt-10">
        <h1 className="max-w-[16ch] text-display font-black uppercase leading-[0.9]">
          Locations we serve
        </h1>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={business.phoneHref}
            className="btn btn-xl rounded-xl border-0 bg-secondary text-black shadow-none transition-transform duration-300 ease-in-out hover:scale-[1.03] hover:text-black"
          >
            Call Dispatch
            <Phone size={18} weight="bold" aria-hidden="true" />
          </a>
          <Link
            href="/contact"
            className="btn btn-xl btn-outline rounded-xl border-white/70 bg-transparent text-white shadow-none hover:border-white hover:bg-white hover:text-primary"
          >
            Request a tow
            <ArrowUpRight size={22} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
