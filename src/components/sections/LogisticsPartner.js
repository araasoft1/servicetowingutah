import Link from "next/link";
import { Check } from "@phosphor-icons/react/dist/ssr";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

const benefits = [
  "First-mile and last-mile vehicle pickup and delivery",
  "Local assistance for out-of-state transportation carriers",
  "Operable and non-operable vehicle transfers, subject to assessment",
  "Temporary vehicle storage and coordinated carrier pickup",
  "Pickup and delivery photo documentation",
  "Coordination with dispatchers and transportation managers",
];

const highlights = [
  "Local pickup",
  "Vehicle storage if needed",
  "Scheduled carrier handoff",
];

export default function LogisticsPartner() {
  return (
    <Section
      id="logistics-partner"
      tone="secondary"
      padded={false}
      className="relative mt-6 overflow-hidden py-12 sm:mt-8 sm:py-14 lg:mt-10 lg:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-white/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-24 size-80 rounded-full bg-primary/20 blur-3xl"
      />

      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-black/70 sm:text-body-sm">
              For auto shipping &amp; logistics companies
            </p>
            <h2 className="mt-3 max-w-[34ch] text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] font-black uppercase leading-[0.95]">
              Your local transportation partner in Utah.
            </h2>
            <p className="mt-5 max-w-2xl text-body-sm text-black/80">
              When your car hauler cannot reach a customer, when pickup and loading schedules
              don&apos;t align, or when you need a local vehicle transfer, we can help coordinate
              the missing leg of the journey.
            </p>

            <ul className="mt-6 border-t border-black/15">
              {benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 border-b border-black/15 py-2.5 text-body-sm text-black/90"
                >
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-black text-secondary">
                    <Check size={12} weight="bold" aria-hidden="true" />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>

            <Link
              href="/contact"
              className="mt-7 inline-flex w-fit items-center justify-center rounded-xl bg-black px-6 py-3 text-body-sm font-bold text-white transition-colors duration-200 hover:bg-white hover:text-black"
            >
              Discuss a logistics arrangement
            </Link>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-panel border border-black/10 bg-paper p-6 text-black shadow-pill sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-secondary/15 blur-2xl"
              />
              <div className="relative">
                <p className="text-[0.7rem] font-black uppercase tracking-[0.16em] text-secondary">
                  Storage &amp; coordination
                </p>
                <h3 className="mt-2 text-[clamp(1.05rem,0.95rem+0.5vw,1.35rem)] font-black uppercase leading-tight">
                  Vehicle storage &amp; carrier coordination
                </h3>
                <p className="mt-4 text-body-sm text-black/70">
                  When immediate carrier pickup is not possible, we can arrange temporary vehicle
                  storage and release to the designated carrier, subject to availability.
                </p>
                <p className="mt-3 text-body-sm text-black/70">
                  Our dedicated storage arrangements for high-end and transportation vehicles are
                  separate from accident-damaged vehicle storage.
                </p>

                <ul className="mt-5 space-y-2.5">
                  {highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="border-l-2 border-secondary bg-secondary/10 px-3.5 py-2.5 text-body-sm font-bold text-black"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-xs leading-snug text-black/60">
                  Storage terms, access and pickup requirements are confirmed before scheduling.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
