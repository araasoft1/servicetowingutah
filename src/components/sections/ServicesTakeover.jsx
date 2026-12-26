"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "@phosphor-icons/react";
import { business } from "@/lib/business";
import "./ServicesTakeover.css";

const descriptions = {
  "accident-recovery":
    "Collision towing, winch-outs and site clearance, day or night. From highway incidents to driveway breakdowns, we recover and transport your vehicle safely.",
  "luxury-vintage":
    "Flatbed transport for luxury, classic and collector cars. Low-clearance loading and careful handling for vehicles that deserve extra care.",
  ev: "Flatbed-only transport for electric and hybrid vehicles. Dead batteries, no tow mode and wheel damage are handled with all four wheels off the road.",
  "roadside-assistance":
    "Help at the roadside when the car cannot move itself. No-starts, lockouts, tyre damage and ditch winch-outs - we come out and move it safely.",
  commercial:
    "Fleet moves and long-distance transport for businesses. Scheduled moves between sites, vans, pickups and box trucks with documentation for your records.",
  transport:
    "Long-distance, intercity and in-city flatbed transport for vehicles, equipment and specialty loads - planned, photographed and delivered on schedule.",
};

const services = business.services.map((service) => ({
  ...service,
  description: descriptions[service.slug] ?? service.tagline,
}));

const orderedCities = [...business.cities].sort((a, b) => {
  if (a.slug === "spanish-fork") return 1;
  if (b.slug === "spanish-fork") return -1;
  return Number(Boolean(b.slug)) - Number(Boolean(a.slug));
});

function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

export default function ServicesTakeover({ children }) {
  const trackRef = useRef(null);
  const stickyRef = useRef(null);
  const panelRef = useRef(null);
  const contentRef = useRef(null);
  const tabRef = useRef(null);
  const textWindowRef = useRef(null);
  const textRefs = useRef([]);
  const imageRefs = useRef([]);

  useEffect(() => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    const panel = panelRef.current;
    const content = contentRef.current;
    const tab = tabRef.current;
    const textWindow = textWindowRef.current;
    if (!track || !sticky || !panel || !content || !tab || !textWindow) {
      return undefined;
    }

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const callButton = document.querySelector("[data-call-button]");
    let callButtonHidden = null;
    let frameRequest = 0;

    const readMetrics = () => {
      const stickyRect = sticky.getBoundingClientRect();
      return {
        stickyTop: parseFloat(getComputedStyle(sticky).top) || 0,
        textHeight: textWindow.clientHeight,
      };
    };

    let metrics = readMetrics();

    const setCallButtonHidden = (hidden) => {
      if (!callButton || callButtonHidden === hidden) return;
      callButtonHidden = hidden;
      callButton.style.opacity = hidden ? "0" : "";
      callButton.style.pointerEvents = hidden ? "none" : "";
    };

    const update = () => {
      frameRequest = 0;
      const { stickyTop, textHeight } = metrics;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const pinStart = trackTop - stickyTop;
      const distance = track.offsetHeight - sticky.offsetHeight;
      const progress = clamp((window.scrollY - pinStart) / Math.max(1, distance));

      // Read the tab's real position each frame so the sheet always grows out of it,
      // even after layout shifts or scrolling back up.
      const stickyEl = sticky.getBoundingClientRect();
      const tabEl = tab.getBoundingClientRect();
      const height = stickyEl.height;
      const tabHeight = tabEl.height || 88;
      const tabLeft = Math.max(0, tabEl.left - stickyEl.left);
      const tabRight = Math.max(0, stickyEl.right - tabEl.right);
      const totalUnits = services.length + 1;
      const units = progress * totalUnits;
      const expand = clamp(units);
      const eased = expand * expand * (3 - 2 * expand);

      // Bottom sheet rises into the full panel and stays open until the track ends.
      const topInset = (1 - eased) * (height - tabHeight);
      const leftInset = (1 - eased) * tabLeft;
      const rightInset = (1 - eased) * tabRight;
      const radius = (1 - eased) * 28;
      panel.style.clipPath = `inset(${topInset}px ${rightInset}px 0px ${leftInset}px round ${radius}px ${radius}px 0px 0px)`;
      panel.style.opacity = "1";

      const tabFade = 1 - clamp((expand - 0.02) / 0.24);
      tab.style.opacity = String(tabFade);
      tab.style.transform = `translate3d(0, ${-expand * 10}px, 0)`;
      tab.style.visibility = tabFade <= 0.001 ? "hidden" : "visible";

      const reveal = clamp((expand - 0.25) / 0.35);
      const revealEased = reveal * reveal * (3 - 2 * reveal);
      const contentFade = revealEased;
      content.style.opacity = String(contentFade);
      content.style.transform = `translate3d(0, ${(1 - revealEased) * 18}px, 0)`;
      content.style.pointerEvents = contentFade > 0.6 ? "auto" : "none";

      const raw = clamp(units - 1, 0, services.length);
      const idx = Math.min(services.length - 1, Math.floor(raw));
      const local = clamp(raw - idx);
      const isLast = idx === services.length - 1;
      const move = isLast ? 0 : clamp((local - 0.12) / 0.76);
      const rawPosition = idx + move;
      const nearest = clamp(Math.round(rawPosition), 0, services.length - 1);

      setCallButtonHidden(progress > 0.004 && progress < 0.996);

      // Images float in and out on scroll: the active image drifts up and fades
      // away while the next one rises from below and fades in.
      const float = isLast ? 0 : move * move * (3 - 2 * move);
      imageRefs.current.forEach((el, j) => {
        if (!el) return;
        if (j === idx) {
          el.style.visibility = "visible";
          el.style.zIndex = "2";
          el.style.opacity = String(1 - float);
          el.style.transform = `translate3d(0, ${-float * 26}%, 0) scale(${1 - float * 0.06}) rotate(${-float * 1.4}deg)`;
          el.setAttribute("aria-hidden", j === nearest ? "false" : "true");
        } else if (!isLast && j === idx + 1) {
          el.style.visibility = "visible";
          el.style.zIndex = "3";
          el.style.opacity = String(float);
          el.style.transform = `translate3d(0, ${(1 - float) * 26}%, 0) scale(${0.94 + float * 0.06}) rotate(${(1 - float) * 1.4}deg)`;
          el.setAttribute("aria-hidden", "true");
        } else {
          el.style.visibility = "hidden";
          el.style.zIndex = "1";
          el.style.opacity = "0";
          el.style.transform = "translate3d(0, 26%, 0) scale(0.94)";
          el.setAttribute("aria-hidden", "true");
        }
      });

      // Text flows upward like normal page scroll; no per-character animation.
      textRefs.current.forEach((el, j) => {
        if (!el) return;
        const delta = (j - rawPosition) * textHeight;
        const inRange = Math.abs(delta) < textHeight * 1.3;
        el.style.visibility = inRange ? "visible" : "hidden";
        el.style.transform = `translate3d(0, ${delta}px, 0)`;
        const isNearest = j === nearest;
        el.style.pointerEvents = isNearest ? "auto" : "none";
        el.inert = !isNearest;
        el.setAttribute("aria-hidden", isNearest ? "false" : "true");
      });
    };

    const schedule = () => {
      if (!frameRequest) frameRequest = requestAnimationFrame(update);
    };

    const resize = () => {
      metrics = readMetrics();
      schedule();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(track);
    observer.observe(sticky);
    observer.observe(tab);
    observer.observe(textWindow);
    desktopQuery.addEventListener("change", resize);

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frameRequest);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      desktopQuery.removeEventListener("change", resize);
      observer.disconnect();
      if (callButton) {
        callButton.style.opacity = "";
        callButton.style.pointerEvents = "";
      }
    };
  }, []);

  return (
    <div
      ref={trackRef}
      className="takeover-track relative [--takeover-vh:calc(100svh_-_4.75rem)] lg:[--takeover-vh:100svh]"
      style={{ height: `calc(var(--takeover-vh) + ${(services.length + 1) * 80}svh)` }}
    >
      <div
        ref={stickyRef}
        className="sticky top-[4.75rem] h-[var(--takeover-vh)] overflow-hidden lg:top-0"
      >
        <div className="absolute inset-0 z-0 [&>section]:h-full">{children}</div>


        <div
          ref={panelRef}
          aria-label="Services we offer"
          className="takeover-panel absolute inset-0 z-20 overflow-hidden bg-paper text-black"
        >
          <div
            ref={contentRef}
            className="relative z-10 flex h-full flex-col px-6 pb-5 pt-5 sm:px-10 sm:pb-6 sm:pt-6 lg:px-16 lg:pb-8 lg:pt-28"
            style={{ opacity: 0, transform: "translate3d(0, 18px, 0)", pointerEvents: "none" }}
          >
            <div className="grid min-h-0 flex-1 gap-5 md:grid-cols-12 md:gap-8 lg:gap-10">
              <div
                ref={textWindowRef}
                className="relative h-[200px] overflow-hidden md:col-span-6 md:h-auto md:min-h-0"
              >
                {services.map((service, i) => (
                  <div
                    key={service.slug}
                    ref={(el) => {
                      textRefs.current[i] = el;
                    }}
                    style={{ visibility: "hidden" }}
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 flex h-full flex-col justify-center"
                  >
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-[clamp(2rem,1.35rem+2.6vw,4.25rem)] font-black uppercase leading-[0.92] tracking-tight text-black transition-colors duration-200 hover:text-secondary"
                    >
                      {service.cardName}
                    </Link>
                    <p className="mt-4 max-w-md text-[clamp(0.95rem,0.88rem+0.35vw,1.15rem)] leading-relaxed text-black/70">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex min-h-0 flex-col items-center justify-center gap-3 md:col-span-6">
                <div className="relative h-[min(28vh,220px)] w-full max-w-[32rem] shrink-0 md:h-[min(40vh,320px)]">
                  {services.map((service, i) => (
                    <div
                      key={service.slug}
                      ref={(el) => {
                        imageRefs.current[i] = el;
                      }}
                      style={{ visibility: "hidden", opacity: 0 }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px] border border-black/10 bg-primary shadow-[0_24px_50px_-24px_rgba(0,0,0,0.45)] will-change-transform"
                    >
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 767px) 92vw, 512px"
                        className="object-cover"
                        draggable={false}
                      />
                    </div>
                  ))}
                </div>

                <div className="relative z-10 flex shrink-0 flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-black px-5 py-3 text-body-sm font-bold text-white transition-colors duration-200 hover:bg-secondary hover:text-black"
                  >
                    Book a Tow
                    <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
                  </Link>
                  <a
                    href={business.phoneHref}
                    className="inline-flex items-center gap-2 rounded-xl bg-secondary px-5 py-3 text-body-sm font-bold text-black transition-colors duration-200 hover:bg-black hover:text-white"
                  >
                    <Phone size={18} weight="bold" aria-hidden="true" />
                    Call Now
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-4 shrink-0 text-left text-[clamp(0.95rem,0.85rem+0.35vw,1.15rem)] font-medium leading-snug">
              <span className="font-semibold text-black/60">Service available in </span>
              {orderedCities.map((city, i) => {
                const last = i === orderedCities.length - 1;
                const secondLast = i === orderedCities.length - 2;
                return (
                  <span key={city.name}>
                    <span className={city.slug ? "font-bold text-secondary" : "text-black"}>
                      {city.name}
                    </span>
                    {last ? "." : secondLast ? " and " : ", "}
                  </span>
                );
              })}
            </p>
          </div>
        </div>

        <div
          ref={tabRef}
          className="pointer-events-none absolute bottom-0 left-3 z-40 flex h-[88px] w-32 items-center justify-start px-3.5 text-left lg:left-1/2 lg:h-28 lg:w-1/3 lg:-translate-x-1/2 lg:justify-center lg:px-4 lg:text-center"
        >
          <span className="whitespace-nowrap text-[clamp(1.25rem,2.75vw,2.75rem)] font-black uppercase leading-none tracking-tight text-black">
            <span className="lg:hidden">Services</span>
            <span className="hidden lg:inline">Services we offer</span>
          </span>
        </div>
      </div>
    </div>
  );
}