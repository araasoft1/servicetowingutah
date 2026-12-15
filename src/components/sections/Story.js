import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { business } from "@/lib/business";

export default function Story() {
  return (
    <Section id="story" tone="light" full>
      <Container>
        <h2 className="max-w-[24ch] text-heading font-black uppercase">{business.story.title}</h2>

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
