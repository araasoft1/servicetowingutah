import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { business } from "@/lib/business";

export default function Story() {
  return (
    <Section id="story" tone="light" full>
      <Container>
        <h2 className=" text-heading mx-auto text-center mb-24 underline  font-black uppercase">Our History</h2>
        <h2 className="max-w-[65vw] text-4xl font-semibold uppercase">{business.story.title}</h2>

        <div className="mt-10 max-w-4xl">
          {business.story.body.map((paragraph) => (
            <p key={paragraph} className="text-body text-black/80 [&+&]:mt-5">
              {paragraph}
            </p>
          ))}
        </div>
      </Container>
    </Section>
  );
}
