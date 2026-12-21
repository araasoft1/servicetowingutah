import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

const steps = [
  {
    title: "Tell us what you need.",
    description:
      "Provide the year, make and model, pickup address, destination and vehicle condition.",
  },
  {
    title: "Confirm the arrangements.",
    description:
      "We review equipment needs, timing, access, transportation costs and payment before dispatch.",
  },
  {
    title: "We collect the vehicle.",
    description:
      "Your vehicle is prepared and loaded using procedures appropriate for its requirements.",
  },
  {
    title: "Receive delivery confirmation.",
    description:
      "We coordinate delivery and document pickup and drop-off for your records.",
  },
];

export default function TransportationProcess() {
  return (
    <Section
      id="transportation-process"
      tone="light"
      padded={false}
      className="py-10 sm:py-12 lg:py-14"
    >
      <Container>
        <p className="text-xs font-black uppercase tracking-[0.16em] text-secondary sm:text-body-sm">
          From pickup to delivery
        </p>
        <h2 className="mt-2 max-w-[32ch] text-[clamp(1.5rem,1.1rem+1.4vw,2.5rem)] font-black uppercase leading-[0.95]">
          A straightforward transportation process.
        </h2>

        <ol className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 sm:gap-x-8 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t border-black/15 pt-4">
              <span
                aria-hidden="true"
                className="grid size-8 place-items-center rounded-full bg-black text-xs font-black text-white"
              >
                {index + 1}
              </span>
              <h3 className="mt-3 text-[clamp(0.95rem,0.88rem+0.35vw,1.2rem)] font-black leading-tight">
                {step.title}
              </h3>
              <p className="mt-1.5 text-body-sm leading-snug text-black/70">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
