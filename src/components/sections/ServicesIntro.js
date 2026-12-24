import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export default function ServicesIntro() {
  return (
    <Section tone="light" padded={false} className="py-16 sm:py-20 lg:pt-28">
      <Container>
        <h1 className="max-w-[20ch] text-heading font-black uppercase">Services</h1>

        <p className="mt-8 max-w-3xl text-body text-black/80">
          Service Towing Utah moves vehicles that cannot move themselves. That covers a collision on I-15, a car that will not start in a Bluffdale driveway, an EV that needs to travel to a dealership in Salt Lake County, and a fleet truck that has to be repositioned before a morning shift. Four service lines, one set of trucks, one phone number.
        </p>
      </Container>
    </Section>
  );
}
