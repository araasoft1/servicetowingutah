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
    <Section
      tone="secondary"
      padded={false}
      className="relative overflow-hidden py-16 sm:py-20 lg:h-screen lg:py-0"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 size-[460px] rounded-full bg-white/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -right-28 size-[460px] rounded-full bg-primary/20 blur-3xl"
      />

      <Container className="relative z-10">
        <p className="text-center text-xs font-black uppercase tracking-[0.16em] text-black/60 sm:text-body-sm">
          Reviews from Utah drivers
        </p>
        <h2 className="mt-3 text-center text-heading font-black uppercase">
          What people say about us
        </h2>
      </Container>

      <div className="relative z-10 mt-10 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] sm:mt-12">
        <Marquee pauseOnHover repeat={2} className="[--duration:70s] [--gap:1.5rem]">
          {business.testimonials.map((item) => (
            <figure
              key={item.name}
              className="flex h-[22rem] w-[19rem] shrink-0 flex-col rounded-panel border border-black/10 bg-paper p-6 text-black shadow-pill sm:h-[24rem] sm:w-[24rem]"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-14 shrink-0 place-items-center rounded-full border border-black/10 bg-secondary text-lg font-black text-black"
                >
                  {getInitials(item.name)}
                </span>
                <figcaption className="text-body-sm font-bold uppercase tracking-wide">
                  {item.name}
                </figcaption>
              </div>

              <blockquote className="mt-6 flex flex-1 items-center text-body text-black/85">
                "{item.quote}"
              </blockquote>
            </figure>
          ))}
        </Marquee>
      </div>
    </Section>
  );
}