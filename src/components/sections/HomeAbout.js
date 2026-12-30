import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { business } from "@/lib/business";

const inlineLink =
  "font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-2 hover:text-secondary";

const points = [
  "Locally operated 2012-2027.",
  "Professional flatbed towing and specialized accident recovery.",
  "Luxury and EV vehicle transportation.",
  "Insurance coordination for qualifying accident-related towing.",
];

export default function HomeAbout() {
  return (
    <Section
      tone="light"
      padded={false}
      className="relative overflow-hidden py-16 sm:py-20 lg:h-screen lg:pb-6 lg:pt-[6.5rem]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-1/4 size-64 rounded-full bg-secondary/10 blur-3xl"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="relative mx-auto w-full max-w-[30rem] lg:col-span-5 lg:mx-0">
            <div className="relative ml-3 mt-3 w-[86%] pb-14 sm:pb-16">
              <div
                aria-hidden="true"
                className="absolute -left-3 -top-3 h-full w-full rounded-[26px] bg-secondary"
              />

              <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border-[5px] border-paper bg-primary shadow-[0_28px_55px_-24px_rgba(0,0,0,0.5)]">
                <Image
                  src="/images/photos/playhouse-flatbed.webp"
                  alt="Service Towing Utah flatbed truck transporting a playhouse below Utah mountains"
                  fill
                  sizes="(max-width: 767px) 86vw, 42vw"
                  className="object-cover object-[38%_50%]"
                  draggable={false}
                />
              </div>

              <div className="absolute bottom-0 right-0 z-10 aspect-square w-[48%] overflow-hidden rounded-[22px] border-[5px] border-paper bg-primary shadow-pill">
                <Image
                  src="/images/photos/tesla-flatbed.webp"
                  alt="Red Tesla secured on a Service Towing Utah flatbed"
                  fill
                  sizes="(max-width: 767px) 40vw, 20vw"
                  className="object-cover"
                  draggable={false}
                />
              </div>
            </div>

            <div className="absolute right-0 top-4 z-20 inline-flex items-center gap-2 rounded-l-2xl bg-primary py-2.5 pl-4 pr-3 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-pill">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-secondary" />
              Bluffdale, Utah
            </div>
          </div>

          <div className="max-w-xl lg:col-span-7">
            <h2 className="text-heading font-black uppercase leading-[0.9]">Who we are</h2>

            <p className="mt-5 border-l-2 border-secondary pl-4 text-body font-medium leading-[1.45]">
              {business.intro.lead}
            </p>

            {business.intro.body.map((paragraph) => {
              const parts = paragraph.includes(business.phoneDisplay)
                ? paragraph.split(business.phoneDisplay)
                : null;
              return (
                <p key={paragraph} className="mt-3 text-body-sm text-black/75">
                  {parts ? (
                    <>
                      {parts[0]}
                      <span className="whitespace-nowrap">{business.phoneDisplay}</span>
                      {parts[1]}
                    </>
                  ) : (
                    paragraph
                  )}
                </p>
              );
            })}

            <ul className="mt-5 space-y-2 border-t border-black/10 pt-4">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-body-sm font-medium">
                  <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 bg-secondary" />
                  {point}
                </li>
              ))}
            </ul>

            <p className="mt-5 text-body-sm text-black/75">
              Read more about{" "}
              <Link href="/services/accident-recovery" className={inlineLink}>
                accident recovery
              </Link>
              ,{" "}
              <Link href="/services/ev" className={inlineLink}>
                EV towing
              </Link>{" "}
              and{" "}
              <Link href="/services/transport" className={inlineLink}>
                long-distance transport
              </Link>
              , or see the{" "}
              <Link href="/locations" className={inlineLink}>
                areas we serve
              </Link>
              .
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
