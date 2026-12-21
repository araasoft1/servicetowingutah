import Image from "next/image";
import Stack from "@/components/Stack";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { business } from "@/lib/business";

const stackPhotos = business.stackPhotos;

const cards = stackPhotos.map((photo) => (
  <Image
    key={photo.src}
    src={photo.src}
    alt={photo.alt}
    fill
    sizes="(max-width: 768px) 80vw, 40vw"
    className="object-cover"
    draggable={false}
  />
));

export default function HomeAbout() {
  return (
    <Section tone="light">
      <Container>
        <div className="grid items-center gap-16 md:grid-cols-2 md:gap-12 lg:gap-20">
          <div className="relative mx-auto w-full max-w-[calc(100%-3rem)] pb-24 pt-4 md:mx-0 md:max-w-[calc(100%-2rem)] lg:max-w-[min(36rem,calc(100%-1rem))]">
            <div className="relative h-[15rem] w-full sm:h-[17rem] lg:h-[19.5rem]">
              <Stack
                cards={cards}
                layout="spread"
                visible={6}
                spread={1.2}
                depth={0}
                driftRight={12}
                radius={14}
                frame={0}
                tilt={18}
              />
            </div>
          </div>

          <div className="max-w-xl">
            <h2 className="text-heading font-black uppercase">Who we are</h2>
            {[business.intro.lead, ...business.intro.body].map((paragraph) => (
              <p key={paragraph} className="mt-5 text-body first:mt-6">
                {paragraph}
              </p>
            ))}
            <ul className="mt-6 space-y-3">
              {[
                "Locally operated since 2012.",
                "Professional flatbed towing and specialized accident recovery.",
                "Luxury and EV vehicle transportation.",
                "Insurance coordination for qualifying accident-related towing.",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-body">
                  <span aria-hidden="true" className="mt-2 size-2 shrink-0 bg-secondary" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
