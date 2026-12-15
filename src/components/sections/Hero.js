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
    <section className="flex min-h-screen flex-col justify-center align-center overflow-hidden  text-white">
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src={business.heroImage}
          alt=""
          fill
          priority
          sizes="100vh"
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
        className="absolute inset-0 bg-gradient-to-r from-primary/25 via-primary/15 to-primary/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-primary/0 via-secondary/10 to-transparent"
      />

      <Container className="relative min-w-full min-h-full">
        <div className="grid min-w-full min-h-full items-start  gap-10 pb-60 pt-20 text-center lg:grid-cols-12 lg:gap-10 lg:text-left">
          <div className="lg:col-span-8">
            <h1 className="text-heading font-black uppercase lg:pb-8">
              24/7 Towing & Accident Recovery in Bluffdale and Draper, Utah
            </h1>
            <p className="text-2xl">Serving Salt Lake and Utah counties along I-15 since 2012.</p>

           
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 lg:col-span-4 lg:justify-end lg:self-end lg:pb-8">
            <Link
              href="/services"
              className="btn btn-xl btn-outline rounded-xl border-white/70 bg-transparent text-white shadow-none hover:border-white hover:bg-white hover:text-primary"
            >
              Services
            </Link>
            <Link
              href="/contact"
              className="btn btn-xl btn-outline rounded-xl border-white/70 bg-transparent text-white shadow-none hover:border-white hover:bg-white hover:text-primary"
            >
              Request a Tow
              <ArrowUpRight size={24} weight="bold" aria-hidden="true" />
            </Link>
            <a
              href={business.phoneHref}
              className="btn btn-xl btn-solid rounded-xl border-1 border-white/80 bg-secondary text-white shadow-lg hover:text-black scale-[1] hover:scale-[1.05] duration-300 ease-in-out"
            >
              Call Dispatch
              <Phone size={18} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
