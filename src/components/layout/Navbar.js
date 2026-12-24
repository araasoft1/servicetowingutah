"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, List, Phone, X } from "@phosphor-icons/react";
import { business } from "@/lib/business";

const emptySubscribe = () => () => {};

const drawerLinks = [
  { href: "/", label: "Home", isActive: (path) => path === "/" },
  { href: "/services", label: "Services", isActive: (path) => path.startsWith("/services") },
  { href: "/locations", label: "Locations", isActive: (path) => path.startsWith("/locations") || path.startsWith("/service-areas") },
  { href: "/about", label: "About", isActive: (path) => path === "/about" },
  { href: "/contact", label: "Contact us", isActive: (path) => path === "/contact" },
];

const desktopLinks = [
  { href: "/", label: "Home", isActive: (path) => path === "/" },
  { href: "/services", label: "What we offer", isActive: (path) => path.startsWith("/services") },
  {
    href: "/locations",
    label: "Where we work",
    isActive: (path) => path.startsWith("/locations") || path.startsWith("/service-areas"),
  },
  { href: "/about", label: "About Us", isActive: (path) => path === "/about" },
  { href: "/contact", label: "Book a Tow", isActive: (path) => path === "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const navLinkClass = (active) =>
    `text-[0.875rem] font-bold tracking-tight transition-colors duration-300 xl:text-[1rem] ${
      active ? "text-secondary" : "text-white hover:text-secondary"
    }`;

  const drawer = (
    <div
      id="mobile-menu"
      aria-hidden={!open}
      inert={!open}
      className={`fixed inset-0 z-[90] lg:hidden ${open ? "" : "pointer-events-none"}`}
    >
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Close menu"
        tabIndex={open ? 0 : -1}
        className={`absolute inset-y-0 left-0 w-[10%] cursor-default bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`absolute inset-y-0 right-0 flex h-full w-[90%] flex-col bg-black text-white transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-end  px-6 py-4">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="grid size-11 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-black"
          >
            <X size={18} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex flex-col my-auto gap-4 overflow-y-auto">
          {drawerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={link.isActive(pathname) ? "page" : undefined}
              className={`flex w-full flex-col px-6 py-4 text-display font-bold uppercase ${
                link.isActive(pathname) ? "text-secondary" : "text-white"
              }`}
            >
              <span className="flex items-center justify-between">
                {link.label}
                <ArrowUpRight size={24} weight="bold" className="text-secondary" aria-hidden="true" />
              </span>
              <span aria-hidden="true" className="mt-4 h-px w-[95%] bg-white/20" />
            </Link>
          ))}
        </nav>

        <a
          href={business.phoneHref}
          className="mt-auto flex flex-col items-center bg-secondary px-6 py-5 text-center text-[1.1em] font-black uppercase text-black"
        >
          Call {business.phoneDisplay}
        </a>
      </div>
    </div>
  );

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#1e1e1e] lg:fixed lg:inset-x-0 lg:top-0 lg:bg-transparent lg:px-4 lg:pt-4">
        <div className="mx-auto w-full max-w-screen">
          <div className="relative flex h-[76px] items-center justify-between gap-4 px-4 sm:px-6 lg:rounded-2xl lg:border lg:border-white/10 lg:bg-[#1e1e1e] lg:px-5 lg:shadow-pill">
            <Link
              href="/"
              className="flex shrink-0 items-center"
              aria-label={`${business.name} home`}
            >
              <Image
                src={business.logo.src}
                alt={business.name}
                width={business.logo.width}
                height={business.logo.height}
                className="h-11 w-auto sm:h-14 lg:h-12"
                sizes="180px"
                priority
              />
            </Link>

            <div className="flex items-center gap-3">
              <nav
                aria-label="Main"
                className="hidden items-center gap-6 lg:absolute lg:left-1/2 lg:top-1/2 lg:flex lg:-translate-x-1/2 lg:-translate-y-1/2 xl:gap-9"
              >
                {desktopLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={link.isActive(pathname) ? "page" : undefined}
                    className={navLinkClass(link.isActive(pathname))}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <a
                href={business.phoneHref}
                className="flex shrink-0 items-center gap-2 rounded-xl bg-[#e45a08] px-4 py-2 font-black text-black transition-colors duration-200 hover:bg-[#c94e06] sm:px-5 sm:py-2.5 lg:hidden"
              >
                <Phone size={20} weight="fill" aria-hidden="true" />
                <span className="hidden text-[1.05rem] sm:inline">{business.phoneDisplay}</span>
                <span className="sm:hidden">Call</span>
              </a>

              <a
                href={business.phoneHref}
                className="hidden shrink-0 items-center gap-2 rounded-xl bg-secondary px-4 py-2.5 text-[0.95rem] font-black text-black transition-colors duration-200 hover:bg-[#c94e06] lg:inline-flex xl:px-5 xl:text-[1rem]"
              >
                <Phone size={18} weight="fill" aria-hidden="true" />
                <span className="whitespace-nowrap">{business.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="inline-flex w-fit items-center text-white transition-opacity hover:opacity-80 lg:hidden"
              >
                <List size={28} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {mounted ? createPortal(drawer, document.body) : null}
    </>
  );
}
