import Image from "next/image";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import PhoneLink from "@/components/ui/PhoneLink";
import { ActionButton } from "@/components/ui/action-button";
import { BlurFade } from "@/components/ui/blur-fade";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Section tone="light" full>
      <Container>
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <h1 className="text-heading font-black uppercase">That page is not here</h1>
            <p className="mt-6 max-w-md text-body">
              If your car is, call us. We are on call 24 hours a day.
            </p>
            <div className="mt-8">
              <PhoneLink />
            </div>
            <p className="mt-8">
              <ActionButton href="/" icon={ArrowLeft} size="md">
                Back to the home page
              </ActionButton>
            </p>
          </div>

          <BlurFade delay={0.1}>
            <Image
              src="/illustrations/towing.svg"
              alt=""
              width={805}
              height={439}
              sizes="(max-width: 768px) 90vw, 45vw"
              className="h-auto w-full"
              priority
            />
          </BlurFade>
        </div>
      </Container>
    </Section>
  );
}
