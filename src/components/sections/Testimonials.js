import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { Marquee } from "@/components/ui/marquee";
import { business } from "@/lib/business";

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return `${first}${last}`.toUpperCase();
}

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
                <span
                  aria-hidden="true"
                  className="grid size-14 shrink-0 place-items-center rounded-full border border-black/10 bg-neutral-300 text-lg font-black text-black"
                >
                  {getInitials(item.name)}
                </span>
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
