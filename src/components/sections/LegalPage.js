import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export default function LegalPage({ title, updated, sections }) {
  return (
    <Section
      tone="light"
      padded={false}
      className="relative overflow-hidden py-12 sm:py-16 lg:pt-28 lg:pb-20"
    >
      <div aria-hidden="true" className="topo-bg pointer-events-none absolute inset-0 opacity-60" />

      <Container className="relative">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-secondary sm:text-body-sm">
            Legal
          </p>
          <h1 className="mt-3 text-heading font-black uppercase">{title}</h1>
          <p className="mt-3 text-xs text-black/50">Last updated: {updated}</p>

          <div className="mt-8 rounded-panel border border-black/10 bg-paper p-6 shadow-pill sm:p-8">
            {sections.map((section) => (
              <div key={section.heading} className="mt-6 first:mt-0">
                <h2 className="text-body font-black uppercase text-black">{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-2.5 text-body-sm text-black/75">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-body-sm text-black/75">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
