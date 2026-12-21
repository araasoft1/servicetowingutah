import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

const paragraphs = [
  "An accident can be overwhelming. You shouldn't have to figure out the entire vehicle recovery process on your own.",
  "Service Towing Utah provides professional accident recovery, vehicle transportation, storage coordination when appropriate, and communication with your insurance company.",
  "For qualifying accident-related towing services, direct insurance billing may be available depending on your coverage and claim circumstances.",
  "Our goal is to simplify the process so you can focus on what matters most.",
];

export default function AccidentHelp() {
  return (
    <Section id="accident-help" tone="light" full>
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-6">
            <h2 className="max-w-[20ch] text-heading font-black uppercase">
              Been in an Accident? We Can Help.
            </h2>
            <div className="mt-8 space-y-5">
              {paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === paragraphs.length - 1
                      ? "text-body font-bold text-black"
                      : "text-body text-black/80"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-primary md:col-span-6">
            <Image
              src="/images/photos/accident-help-flatbed.png"
              alt="Service Towing Utah flatbed loading a damaged sedan at the roadside after an accident"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
