import Image from "next/image";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { ActionButton } from "@/components/ui/action-button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export default function UnderConstruction() {
  return (
    <Section tone="light" padded={false} className="min-h-[calc(100svh-5.5rem)] py-16">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <Image
            src="/illustrations/under-construction.svg"
            alt=""
            width={800}
            height={270}
            className="h-auto w-full max-w-[30rem]"
          />
          <h1 className="mt-10 text-heading font-black uppercase">Still under construction</h1>
          <div className="mt-8">
            <ActionButton href="/" icon={ArrowLeft} size="lg">
              Back to home page
            </ActionButton>
          </div>
        </div>
      </Container>
    </Section>
  );
}
