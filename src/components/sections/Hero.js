import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Container from "@/components/ui/Container";
import { business } from "@/lib/business";

const heroVideo = path.join(process.cwd(), "public", "media", "hero.mp4");
const hasHeroVideo = fs.existsSync(heroVideo);

export default function Hero({ title, description, points = [], video = true }) {
  return (
    <section className="relative flex min-h-[calc(100svh-4.5rem)] items-start overflow-hidden bg-black text-white">
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src={business.heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      {video && hasHeroVideo && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          poster={business.heroImage}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        >
          {/* Drop the client's background video at public/media/hero.mp4 */}
          <source src="/media/hero.mp4" type="video/mp4" />
        </video>
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/5 to-transparent"
      />

      <Container className="relative w-full pb-10 pt-10 sm:pt-14">
        <div className="max-w-3xl text-left">
          <p className="text-body font-black uppercase tracking-[0.18em] text-[#e45a08]">
            Serving Utah since 2012
          </p>
          <h1 className="mt-5 text-[clamp(2.15rem,1.3rem+3.6vw,4.25rem)] font-black leading-[0.95] tracking-tight">
            24/7 Towing &amp;
            <br />
            Accident Recovery
          </h1>
          <p className="mt-6 max-w-xl text-[clamp(1rem,0.96rem+0.4vw,1.3rem)] text-white/90">
            Serving Salt Lake and Utah counties along I-15.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-xl bg-[#e45a08] px-6 py-3 text-[1.02rem] font-black text-black transition-colors duration-200 hover:bg-[#c94e06] hover:text-white"
            >
              Request a Tow
              <ArrowUpRight size={22} weight="bold" aria-hidden="true" />
            </Link>
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-3 rounded-xl border-2 border-white bg-black/80 px-6 py-3 text-[1.02rem] font-black text-white transition-colors duration-200 hover:bg-white hover:text-black"
            >
              <Phone size={22} weight="bold" aria-hidden="true" />
              Call Dispatch
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
