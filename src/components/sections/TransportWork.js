import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

const jobs = [
  {
    src: "/images/photos/flatbed-lake-mountains.webp",
    alt: "Service Towing Utah flatbed truck on the highway with mountains behind it",
    title: "Open-road long hauls",
    text: "Vehicles moving between cities, counties or states on our flatbed.",
    span: "sm:col-span-2 lg:col-span-7",
  },
  {
    src: "/images/photos/container-delivery-flatbed.webp",
    alt: "White container delivery truck secured on a Service Towing Utah flatbed",
    title: "Fleet and commercial moves",
    text: "Work trucks, box trucks and delivery units between yards and shops.",
    span: "sm:col-span-1 lg:col-span-5",
  },
  {
    src: "/images/photos/playhouse-flatbed.webp",
    alt: "Playhouse secured on a flatbed with Utah mountains in the background",
    title: "Specialty loads",
    text: "If it fits safely on a flatbed, we will plan the load around it.",
    span: "sm:col-span-1 lg:col-span-5",
  },
  {
    src: "/images/photos/fleet-yard-flatbeds.webp",
    alt: "Several vehicles loaded on flatbeds in a commercial lot",
    title: "Multi-vehicle coordination",
    text: "Dealership, auction and fleet transfers scheduled as one plan.",
    span: "sm:col-span-2 lg:col-span-7",
  },
];

export default function TransportWork() {
  return (
    <Section id="transport-work" tone="dark" padded={false} className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-secondary sm:text-body-sm">
              On the road
            </p>
            <h2 className="mt-2 text-[clamp(1.7rem,1.2rem+1.8vw,2.8rem)] font-black uppercase leading-[0.92]">
              Built for the long run.
            </h2>
          </div>
          <p className="max-w-md text-body-sm text-white/70">
            A short look at the kind of loads we move across Utah — from daily fleet transfers to
            one-off specialty hauls.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:gap-4">
          {jobs.map((job) => (
            <figure
              key={job.src}
              className={`group relative h-[220px] overflow-hidden rounded-panel bg-primary sm:h-[280px] lg:h-[340px] ${job.span}`}
            >
              <Image
                src={job.src}
                alt={job.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 55vw"
                className="object-cover transition duration-700 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="text-body-sm font-black uppercase text-white">{job.title}</p>
                <p className="mt-1 max-w-md text-xs leading-snug text-white/75 sm:text-sm">
                  {job.text}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  );
}
