import Image from "next/image";
import Container from "@/components/ui/Container";
import TransportQuoteForm from "@/components/sections/TransportQuoteForm";

export default function TransportHero() {
  return (
    <section
      id="transport-hero"
      className="relative isolate overflow-hidden bg-primary pb-16 pt-4 text-white sm:pt-6 lg:min-h-screen lg:pb-20 lg:pt-32"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src="/images/photos/flatbed-lake-mountains.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/20 to-primary/30" />
      </div>

      <Container className="relative flex w-full flex-col items-center">
        <div className="w-full text-center lg:w-[min(66.666vw,78rem)]">
          <h1 className="mx-auto max-w-4xl text-[clamp(2.35rem,1.45rem+3.8vw,4.25rem)] font-black uppercase leading-[0.88] tracking-tight">
            Transport, Intercity &amp; Long Distance Towing in Utah
          </h1>
          <p className="mx-auto mt-2 max-w-2xl sm:mt-3 lg:mt-4 text-[clamp(1rem,0.94rem+0.35vw,1.15rem)] leading-relaxed text-white/85">
            From an in-city move to a long haul across Utah, we plan the load, quote the run and
            keep you updated until it is delivered.
          </p>
        </div>

        <div className="mt-4 w-full sm:mt-5 lg:mt-10 lg:w-[min(66.666vw,78rem)]">
          <TransportQuoteForm />
        </div>
      </Container>
    </section>
  );
}
