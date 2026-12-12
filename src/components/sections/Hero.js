import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "@phosphor-icons/react/dist/ssr";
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
            <h1 className="text-display font-black uppercase lg:pb-8">
              24/7 Towing & Accident Recovery in Utah, I-15 CORRIDOR
            </h1>

            {points.length > 0 && (
              <ul className="mt-8 grid gap-x-8 gap-y-2 text-body-sm sm:grid-cols-2">
                {points.map((point) => (
                  <li key={point} className="border-t border-white/30 pt-2">
                    {point}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 lg:col-span-4 lg:justify-end lg:self-end lg:pb-8">
            <Link
              href="/services"
              className="btn btn-xl btn-outline rounded-xl border-white/70 bg-transparent text-white shadow-none hover:border-white hover:bg-white hover:text-primary"
            >
              Services
            </Link>
            <Link
              href="/#locations"
              className="btn btn-xl btn-outline rounded-xl border-white/70 bg-transparent text-white shadow-none hover:border-white hover:bg-white hover:text-primary"
            >
              Locations
            </Link>
            <a
              href={business.phoneHref}
              className="btn btn-xl btn-outline rounded-xl border-2 border-dashed border-secondary bg-transparent text-white shadow-none hover:border-solid hover:border-secondary hover:bg-secondary hover:text-black"
            >
              Give us a call
              <Phone size={18} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
