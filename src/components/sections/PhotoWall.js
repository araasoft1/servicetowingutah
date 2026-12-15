import DriftWall from "@/components/DriftWall";
import Section from "@/components/ui/Section";
import { business } from "@/lib/business";

const wallItems = business.gallery.map((image) => ({
  image: image.src,
  title: image.alt,
}));

export default function PhotoWall() {
  return (
    <Section tone="light" padded={false} className="py-8 sm:py-10">
      <div className="h-[56vh] min-h-[22rem] w-full sm:h-[62vh] lg:h-[68vh]">
        <DriftWall
          items={wallItems}
          columns={4}
          tileWidth={228}
          tileHeight={122}
          gap={14}
          radius={8}
          tilt={6}
          turn={-8}
          depth={80}
          speed={26}
          variance={0.35}
          parallax={0.5}
          fade={0.25}
          dim={1}
          overlayColor="transparent"
          className="h-full w-full"
        />
      </div>
    </Section>
  );
}
