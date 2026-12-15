import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { business } from "@/lib/business";

const photo =
  business.gallery.find((image) => image.src.includes("pickup-roadside")) || business.gallery[0];

export default function WhyUs() {
  return (
    <Section id="why-us" tone="light" full>
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:order-2 md:col-span-6">
            <h2 className="max-w-[20ch] text-heading font-black uppercase">{business.whyUs.title}</h2>
            <p className="mt-8 text-body text-black/80">{business.whyUs.body}</p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-primary md:order-1 md:col-span-6">
            <Image
              src={photo.src}
              alt={photo.alt}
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
