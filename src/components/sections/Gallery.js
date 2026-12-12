import Section from "@/components/ui/Section";
import FlexCarousel from "@/components/FlexCarousel";
import { business } from "@/lib/business";

const items = business.gallery.map((image) => ({ src: image.src, alt: image.alt }));

export default function Gallery() {
  return (
    <Section tone="light" padded={false}>
      <FlexCarousel
        items={items}
        captions={false}
        autoplay
        autoSpeed={34}
        cardHeight={0.64}
        gap={14}
        radius={0}
        tilt={0}
        bend={0}
        dispersion={0}
        liquid={0}
        captureWheel={false}
        className="h-[62vh] max-h-[620px] min-h-[340px] w-full"
      />
    </Section>
  );
}
