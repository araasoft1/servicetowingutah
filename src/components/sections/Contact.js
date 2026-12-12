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
      className="min-h-[calc(100svh-5.5rem)] py-10 sm:py-12"
    >
      <Container>
        <div className="grid gap-10 md:grid-cols-2 md:gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="text-center md:text-left lg:col-span-7">
            <h2 className="text-heading font-black uppercase">Contact us</h2>

            <a
              href={business.phoneHref}
              className="mt-8 block whitespace-nowrap text-[clamp(2rem,3.4vw,3.5rem)] font-black uppercase leading-[0.92] text-black hover:underline"
            >
              {business.phoneDisplay}
            </a>

            <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
              <ActionButton href={business.phoneHref} icon={Phone} size="md">
                Call now
              </ActionButton>
              <ActionButton href={business.smsHref} icon={ChatCircleDots} size="md">
                Text the same number
              </ActionButton>
            </div>

            <SocialCards className="mt-10" />
          </div>

          <div className="text-center md:text-left lg:col-span-5">
            <h3 className="text-body font-black uppercase">Send a message</h3>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
