import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { business } from "@/lib/business";

export default function WhyTrustUs() {
  return (
    <Section id="why-trust-us" tone="primary" padded={false} className="py-16 sm:py-20">
      <Container>
        <h2 className="max-w-[26ch] text-heading font-black uppercase">{business.story.title}</h2>

        <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-12">
          {business.story.body.map((paragraph) => (
            <p key={paragraph} className="text-body text-white/85">
              {paragraph}
            </p>
          ))}
        </div>
      </Container>
    </Section>
  );
}
