import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { homeFaqs } from "@/lib/faqContent";

export default function FAQ() {
  return (
    <Section id="faq" tone="light" className="border-t border-black/10">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-heading font-black uppercase">Frequently asked questions</h2>
          <div className="mt-8 border-t border-black/15">
            {homeFaqs.map((faq) => (
              <details key={faq.q} className="group border-b border-black/15 py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-body font-bold">
                  {faq.q}
                  <span
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-secondary transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-body text-black/80">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
