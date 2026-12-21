import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { legalUpdated, privacySections, termsSections } from "@/lib/legalContent";

const documents = [
  {
    title: "Terms of Service",
    href: "/terms-of-service",
    sections: termsSections,
  },
  {
    title: "Privacy Policy",
    href: "/privacy-policy",
    sections: privacySections,
  },
];

export default function AboutLegal() {
  return (
    <Section id="legal" tone="light" className="border-t border-black/10">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-secondary sm:text-body-sm">
              Legal information
            </p>
            <h2 className="mt-3 max-w-[11ch] text-heading font-black uppercase">
              Terms &amp; privacy.
            </h2>
            <p className="mt-6 max-w-md text-body text-black/70">
              Review how we handle your information and the terms that apply when you use our
              website or services.
            </p>
          </div>

          <div className="border-t border-black/15 lg:col-span-7">
            {documents.map((doc) => (
              <details key={doc.title} className="group border-b border-black/15">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 text-body font-bold">
                  <span>
                    {doc.title}
                    <span className="mt-1 block text-xs font-normal text-black/50">
                      Last updated: {legalUpdated}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-secondary transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>

                <div className="max-w-2xl pb-6">
                  {doc.sections.map((section) => (
                    <div key={section.heading} className="mt-4 first:mt-0">
                      <h3 className="text-body-sm font-black uppercase text-black">
                        {section.heading}
                      </h3>
                      {section.paragraphs?.map((paragraph) => (
                        <p key={paragraph} className="mt-1.5 text-body-sm text-black/75">
                          {paragraph}
                        </p>
                      ))}
                      {section.bullets && (
                        <ul className="mt-1.5 list-disc space-y-1 pl-5 text-body-sm text-black/75">
                          {section.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}

                  <Link
                    href={doc.href}
                    className="mt-5 inline-flex items-center gap-1 text-body-sm font-bold text-secondary underline decoration-2 underline-offset-4 hover:text-black"
                  >
                    Read the full {doc.title}
                    <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                  </Link>
                </div>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
