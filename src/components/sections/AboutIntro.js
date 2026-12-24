import DriftWall from "@/components/DriftWall";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { business } from "@/lib/business";

const wallItems = business.gallery.map((image) => ({
  image: image.src,
  title: image.alt,
}));

export default function AboutIntro() {
  return (
    <Section
      tone="light"
      padded={false}
      className="min-h-[calc(100svh-5.5rem)] py-12 sm:py-14 lg:min-h-screen lg:pt-28"
    >
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h1 className="text-display font-black uppercase leading-[0.9]">About us</h1>

            <p className="mt-8 text-body text-black/80">{business.intro.lead}</p>
            <p className="mt-4 text-body text-black/80">{business.intro.body[0]}</p>
          </div>

          <div className="h-[24rem] sm:h-[28rem] lg:col-span-7 lg:h-[70vh]">
            <DriftWall
              items={wallItems}
              columns={3}
              tileWidth={228}
              tileHeight={122}
              gap={14}
              radius={8}
              tilt={8}
              turn={-10}
              depth={90}
              speed={24}
              variance={0.35}
              parallax={0.5}
              fade={0.45}
              dim={1}
              overlayColor="transparent"
              className="h-full w-full"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
