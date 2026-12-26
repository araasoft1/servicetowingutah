import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import "./TransportationProcess.css";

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

const linePath =
  "M 540 0 C 524 85 460 145 460 300 C 460 455 540 445 540 600 C 540 755 460 745 460 900 C 460 1055 524 1115 540 1200";

export default function TransportationProcess() {
  return (
    <Section
      id="transportation-process"
      tone="light"
      padded={false}
      className="relative py-16 sm:py-20 lg:h-[150svh] lg:py-0 lg:pb-6 lg:pt-24"
    >
      <Container className="relative">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-secondary sm:text-body-sm">
          From pickup to delivery
        </p>
        <h2 className="mt-3 max-w-[32ch] text-[clamp(1.5rem,1.1rem+1.4vw,2.5rem)] font-black uppercase leading-[0.95]">
          A straightforward transportation process.
        </h2>

        <div className="process-timeline relative mx-auto mt-10 min-h-[600px] w-full max-w-6xl sm:mt-12 sm:min-h-[700px] lg:mt-8 lg:h-[min(93svh,780px)] lg:min-h-0">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 1200"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="processLineGradient"
                x1="0"
                y1="0"
                x2="1000"
                y2="1200"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#ffb672" />
                <stop offset="35%" stopColor="#ff8533" />
                <stop offset="68%" stopColor="#e45a08" />
                <stop offset="100%" stopColor="#ff9a4d" />
              </linearGradient>
            </defs>
            <path d={linePath} className="process-line" />
            <path
              d={linePath}
              pathLength="100"
              stroke="#ff7a1a"
              className="process-glow process-glow-wide"
            />
            <path
              d={linePath}
              pathLength="100"
              stroke="#ff8a3d"
              className="process-glow process-glow-mid"
            />
            <path
              d={linePath}
              pathLength="100"
              stroke="url(#processLineGradient)"
              className="process-glow process-glow-core"
            />
          </svg>

          <ol className="relative z-10 flex h-full flex-col justify-between gap-0">
            {steps.map((step, index) => {
              const onLeft = index % 2 === 0;
              return (
                <li
                  key={step.title}
                  className="process-step relative grid grid-cols-2 items-center gap-x-4 sm:gap-x-8"
                >
                  <div
                    className={
                      onLeft
                        ? "col-start-1 pr-7 text-right sm:pr-12 lg:pr-40"
                        : "col-start-2 pl-7 text-left sm:pl-12 lg:pl-40"
                    }
                  >
                    <div className={`max-w-md ${onLeft ? "ml-auto" : "mr-auto"}`}>
                      <h3 className="text-[clamp(0.95rem,0.84rem+0.55vw,1.5rem)] font-black uppercase leading-tight">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[0.8rem] leading-snug text-black/65 sm:text-body-sm">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
