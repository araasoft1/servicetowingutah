import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { business } from "@/lib/business";

const photo = business.gallery.find((image) => image.src.includes("fleet-sunset")) || business.gallery[0];

export default function Story() {
  return (
    <Section id="story" tone="light" full>
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-6">
            <h2 className="text-heading font-black uppercase">Our story</h2>

            <p className="mt-8 text-body text-black/80">
              We are a locally owned towing company running out of a yard on 14600 South in
              Bluffdale. Our equipment is flatbed and wheel-lift, and every vehicle is strapped at
              the wheels and photographed before it moves.
            </p>
            <p className="mt-4 text-body text-black/80">{business.intro.body[1]}</p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-primary md:col-span-6">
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
