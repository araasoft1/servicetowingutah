import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { business } from "@/lib/business";
import { homeFaqs } from "@/lib/faqContent";

export default function FAQ() {
  return (
    <Section
      id="faq"
      tone="light"
      padded={false}
      className="border-t border-black/10 py-16 sm:py-20 lg:h-screen lg:pb-6 lg:pt-28"
    >
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-secondary sm:text-body-sm">
              Common questions
            </p>
            <h2 className="mt-3 max-w-[11ch] text-heading font-black uppercase">
              Frequently asked questions.
            </h2>
            <p className="mt-6 max-w-md text-body text-black/70">
              Need help with a tow, accident recovery or vehicle transport? Talk directly with
              our team.
            </p>
            <a
              href={business.phoneHref}
              className="mt-5 inline-block text-body font-black text-secondary underline decoration-2 underline-offset-4 transition-colors hover:text-black"
            >
              {business.phoneDisplay}
            </a>
          </div>

          <div className="border-t border-black/15 lg:col-span-7 lg:max-h-[calc(100svh-10rem)] lg:overflow-y-auto lg:pr-2">
            {homeFaqs.map((faq) => (
              <details key={faq.q} className="group border-b border-black/15">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 text-body font-bold">
                  {faq.q}
                  <span
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-secondary transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-5 text-body text-black/80">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
