import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "@phosphor-icons/react/dist/ssr";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { business } from "@/lib/business";

export default function ServicesHero() {
  return (
    <Section
      id="services-hero"
      tone="primary"
      padded={false}
      className="relative flex min-h-[calc(100svh-4.75rem)] items-center overflow-hidden bg-[radial-gradient(circle_at_85%_15%,rgba(228,90,8,0.3),transparent_42%),radial-gradient(circle_at_8%_92%,rgba(0,0,0,0.4),transparent_48%)] lg:min-h-screen"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:72px_72px]"
      />

      <Container className="relative w-full pb-24 pt-12 sm:pt-16 lg:pb-20 lg:pt-32">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h1 className="text-[clamp(3.25rem,2rem+5.5vw,6.75rem)] font-black uppercase leading-[0.82] tracking-[-0.03em] text-white">
              Services
            </h1>
            <p className="mt-7 max-w-xl text-body text-white/75">
              Service Towing Utah moves vehicles that cannot move themselves. Collision recovery
              on I-15, a car that will not start in a Bluffdale driveway, an EV heading to a
              dealership, a fleet truck before the morning shift, or a long-distance haul across
              Utah &mdash; one set of trucks, one phone number.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={business.phoneHref}
                className="inline-flex items-center gap-3 rounded-xl bg-secondary px-6 py-3 text-[1.02rem] font-black text-black transition-colors duration-200 hover:bg-white"
              >
                <Phone size={22} weight="bold" aria-hidden="true" />
                Call Now
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-xl border-2 border-white/80 px-6 py-3 text-[1.02rem] font-black text-white transition-colors duration-200 hover:border-white hover:bg-white hover:text-black"
              >
                Request a Tow
                <ArrowUpRight size={22} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto w-full max-w-[32rem] pb-10 lg:mx-0 lg:ml-auto lg:max-w-[34rem]">
              <div
                aria-hidden="true"
                className="absolute right-0 top-5 h-[76%] w-[86%] rounded-[28px] bg-secondary"
              />

              <div className="relative ml-auto aspect-[4/3] w-[88%] overflow-hidden rounded-[26px] border-[6px] border-paper bg-primary shadow-[0_35px_70px_-25px_rgba(0,0,0,0.75)]">
                <Image
                  src="/images/photos/damaged-sedan-flatbed.webp"
                  alt="Damaged sedan secured on a Service Towing Utah flatbed"
                  fill
                  priority
                  sizes="(max-width: 1023px) 80vw, 40vw"
                  className="object-cover"
                  draggable={false}
                />
              </div>

              <div className="absolute bottom-0 left-0 z-10 aspect-square w-[44%] overflow-hidden rounded-[22px] border-[6px] border-paper bg-primary shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)]">
                <Image
                  src="/images/photos/tesla-flatbed.webp"
                  alt="Red Tesla on a flatbed tow truck"
                  fill
                  sizes="(max-width: 1023px) 40vw, 20vw"
                  className="object-cover"
                  draggable={false}
                />
              </div>

              <div className="absolute left-0 top-6 z-20 inline-flex items-center gap-2 rounded-r-2xl bg-paper py-2.5 pl-4 pr-5 text-xs font-black uppercase tracking-[0.12em] text-primary shadow-pill">
                <span aria-hidden="true" className="size-2 rounded-full bg-secondary" />
                24/7 dispatch
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
