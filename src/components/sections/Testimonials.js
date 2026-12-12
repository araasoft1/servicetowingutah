import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { Marquee } from "@/components/ui/marquee";
import { business } from "@/lib/business";

export default function Testimonials() {
  return (
    <Section tone="light">
      <Container>
        <h2 className="text-center text-heading font-black uppercase">
          What people say about us
        </h2>
      </Container>

      <div className="mt-12 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <Marquee pauseOnHover repeat={2} className="[--duration:70s] [--gap:1.5rem]">
          {business.testimonials.map((item) => (
            <figure
              key={item.name}
              className="flex h-[24rem] w-[19rem] shrink-0 flex-col rounded-panel border border-black/10 bg-paper p-6 sm:h-[26rem] sm:w-[24rem]"
            >
              <div className="flex items-center gap-3">
                <Image
                  src={item.avatar}
                  alt=""
                  width={56}
                  height={56}
                  sizes="56px"
                  className="size-14 shrink-0 rounded-full border border-black/10 object-cover"
                />
                <figcaption className="text-body-sm font-bold uppercase tracking-wide">
                  {item.name}
                </figcaption>
              </div>

              <blockquote className="mt-6 flex flex-1 items-center text-body">
                “{item.quote}”
              </blockquote>
            </figure>
          ))}
        </Marquee>
      </div>
    </Section>
  );
}
