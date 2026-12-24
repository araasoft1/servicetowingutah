"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Phone } from "@phosphor-icons/react";
import { business } from "@/lib/business";

export default function CallButton() {
  const buttonRef = useRef(null);
  const pathname = usePathname();
  const isContactPage =
    pathname === "/contact" || pathname === "/contact/" || pathname === "/contact.html";

  useEffect(() => {
    if (isContactPage) return undefined;
    const button = buttonRef.current;
    const footer = document.querySelector("footer");
    if (!button || !footer) return undefined;

    let frame = 0;
    const lift = 10;
    const gap = 16 + lift;

    const update = () => {
      frame = 0;
      const base = (window.matchMedia("(min-width: 640px)").matches ? 24 : 16) + lift;
      const footerVisible = window.innerHeight - footer.getBoundingClientRect().top;
      const bottom = Math.max(base, Math.round(footerVisible + gap));
      button.style.setProperty("--call-button-bottom", `${bottom}px`);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
    };
  }, [isContactPage]);

  if (isContactPage) return null;

  return (
    <a
      ref={buttonRef}
      href={business.phoneHref}
      data-call-button
      aria-label={`Call ${business.name} at ${business.phoneDisplay}`}
      style={{ bottom: "calc(var(--call-button-bottom, 1.625rem) + env(safe-area-inset-bottom))" }}
      className="fixed right-4 z-40 flex items-center gap-2.5 rounded-full bg-secondary py-2.5 pl-5 pr-2.5 font-black text-black shadow-pill transition-[transform,opacity] duration-200 hover:-translate-y-0.5 active:translate-y-px sm:right-6"
    >
      <span className="text-[1.05rem] leading-none">{business.phoneDisplay}</span>
      <span className="grid size-9 place-items-center rounded-full bg-black text-secondary">
        <Phone size={20} weight="fill" aria-hidden="true" />
      </span>
    </a>
  );
}
