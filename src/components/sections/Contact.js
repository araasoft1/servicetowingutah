import Link from "next/link";
import { ChatCircleDots, Phone } from "@phosphor-icons/react/dist/ssr";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { ActionButton } from "@/components/ui/action-button";
import { ContactForm } from "@/components/ui/contact-form";
import SocialCards from "@/components/ui/social-cards";
import { business } from "@/lib/business";

export default function Contact() {
  return (
    <Section
      id="contact"
      tone="light"
      padded={false}
      className="relative min-h-[calc(100svh-5.5rem)] overflow-hidden py-4 lg:min-h-screen lg:pt-24"
    >
      <div aria-hidden="true" className="topo-bg pointer-events-none absolute inset-0 opacity-70" />

      <Container className="relative">
        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="text-center md:text-left lg:col-span-7">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-secondary sm:text-body-sm">
              Get in touch
            </p>
            <h2 className="mt-3 text-heading font-black uppercase">Contact us</h2>
            <p className="mt-5 max-w-lg text-body-sm text-black/70">
              Call or text dispatch any hour, or send the quote request and we will get back to
              you.
            </p>
            <p className="mt-3 max-w-lg text-body-sm text-black/70">
              Not sure what you need? See{" "}
              <Link
                href="/services"
                className="font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-2 hover:text-secondary"
              >
                all towing services
              </Link>{" "}
              or check{" "}
              <Link
                href="/locations"
                className="font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-2 hover:text-secondary"
              >
                where we work
              </Link>
              .
            </p>

            <a
              href={business.phoneHref}
              className="mt-6 block whitespace-nowrap text-[clamp(2rem,3.4vw,3.5rem)] font-black uppercase leading-[0.92] text-black hover:underline"
            >
              {business.phoneDisplay}
            </a>

            <div className="mt-6 flex flex-wrap justify-center gap-4 md:justify-start">
              <ActionButton href={business.phoneHref} icon={Phone} size="md">
                Call now
              </ActionButton>
              <ActionButton href={business.smsHref} icon={ChatCircleDots} size="md">
                Text the same number
              </ActionButton>
            </div>

            <div className="mt-10">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-black/50 sm:text-body-sm">
                Follow us
              </p>
              <SocialCards className="mt-4" />
            </div>
          </div>

          <div className="text-center md:text-left lg:col-span-5">
            <div className="rounded-panel border border-black/10 bg-paper p-4 shadow-pill sm:p-5">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-secondary">
                Request a quote
              </p>
              <h3 className="mt-1.5 text-body-sm font-black uppercase">Send a message</h3>
              <div className="mt-4">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
