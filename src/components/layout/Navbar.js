"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, CaretDown, List, Phone, X } from "@phosphor-icons/react";
import { business } from "@/lib/business";
import { ActionButton } from "@/components/ui/action-button";

const emptySubscribe = () => () => {};

const drawerLinks = [
  { href: "/", label: "Home", isActive: (path) => path === "/" },
  { href: "/services", label: "Services", isActive: (path) => path.startsWith("/services") },
  { href: "/locations", label: "Locations", isActive: (path) => path.startsWith("/locations") || path.startsWith("/service-areas") },
  { href: "/about", label: "About", isActive: (path) => path === "/about" },
  { href: "/contact", label: "Contact us", isActive: (path) => path === "/contact" },
];

const serviceCards = [
  { href: "/services", label: "All services", image: "/images/photos/winter-loading.webp" },
  {
    href: "/services/luxury-vintage",
    label: "Luxury & Vintage",
    image: "/images/photos/mustang-flatbed.webp",
  },
  {
    href: "/services/ev",
    label: "EV towing",
    image: "/images/photos/suv-flatbed-station.webp",
  },
  {
    href: "/services/roadside-assistance",
    label: "Roadside assistance",
    image: "/images/photos/pickup-roadside.webp",
  },
  {
    href: "/services/commercial",
    label: "Commercial & fleet",
    image: "/images/photos/fleet-yard-flatbeds.webp",
  },
];

const locationCards = [
  { href: "/locations", label: "All locations", image: "/images/locations/all-locations.webp" },
  ...business.cities
    .filter((city) => city.slug)
    .map((city) => ({
      href: `/service-areas/${city.slug}`,
      label: city.name,
      image: city.image,
    })),
];

const navLinkClass = (active, transparent) =>
  `text-[clamp(0.9625rem,0.924rem+0.22vw,1.1rem)] font-medium uppercase tracking-wide transition-colors duration-300 ${
    active
      ? "underline decoration-secondary decoration-2 underline-offset-[6px]"
      : "hover:underline"
  } ${transparent ? "text-white" : "text-black"}`;

const menuTriggerClass = (active, transparent) =>
  `flex items-center gap-1.5 ${navLinkClass(active, transparent)}`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(null);
  const closeTimer = useRef(null);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;

  const openMenu = (name) => {
    clearTimeout(closeTimer.current);
    setMenu(name);
  };

  const closeMenu = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenu(null), 180);
  };

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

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
      <header
        className={`${isHome ? "fixed inset-x-0 top-0" : "sticky top-0"} z-50 px-3 pt-2 sm:px-5 sm:pt-3`}
      >
        <div className="mx-auto w-full max-w-screen">
          <div
            className={`relative flex items-center justify-between gap-4 rounded-full border py-2 pl-4 pr-[1.125rem] transition-colors duration-300 sm:py-3 sm:pl-6 sm:pr-3 ${
              transparent
                ? "border-transparent bg-transparent shadow-none"
                : "border-black/15 bg-white shadow-pill"
            }`}
          >
            <Link href="/" className="flex shrink-0 items-center" aria-label={`${business.name} home`}>
              <Image
                src={business.logo.src}
                alt={business.name}
                width={business.logo.width}
                height={business.logo.height}
                className="h-11 w-auto sm:h-14"
                sizes="180px"
                priority
              />
            </Link>

            <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
              <Link
                href="/"
                aria-current={pathname === "/" ? "page" : undefined}
                className={navLinkClass(pathname === "/", transparent)}
              >
                Home
              </Link>
              <Link
                href="/services"
                onMouseEnter={() => openMenu("services")}
                onFocus={() => openMenu("services")}
                aria-haspopup="true"
                aria-expanded={menu === "services"}
                aria-current={pathname.startsWith("/services") ? "page" : undefined}
                className={menuTriggerClass(pathname.startsWith("/services"), transparent)}
              >
                Services
                <CaretDown size={10} weight="bold" aria-hidden="true" />
              </Link>
              <Link
                href="/locations"
                onMouseEnter={() => openMenu("locations")}
                onFocus={() => openMenu("locations")}
                aria-haspopup="true"
                aria-expanded={menu === "locations"}
                aria-current={pathname.startsWith("/locations") || pathname.startsWith("/service-areas") ? "page" : undefined}
                className={menuTriggerClass(pathname.startsWith("/locations") || pathname.startsWith("/service-areas"), transparent)}
              >
                Locations
                <CaretDown size={10} weight="bold" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                aria-current={pathname === "/about" ? "page" : undefined}
                className={navLinkClass(pathname === "/about", transparent)}
              >
                About
              </Link>
              <Link
                href="/contact"
                aria-current={pathname === "/contact" ? "page" : undefined}
                className={navLinkClass(pathname === "/contact", transparent)}
              >
                Contact us
              </Link>
            </nav>

            <div className="flex items-center gap-2 md:gap-3">
              <span className="flex shrink-0 md:hidden">
                <ActionButton href={business.phoneHref} icon={Phone} size="sm" className="whitespace-nowrap">
                  Call dispatch
                </ActionButton>
              </span>
              <span className="hidden shrink-0 md:flex mr-4">
                <ActionButton href={business.phoneHref} icon={Phone} size="md" className="whitespace-nowrap">
                  {business.phoneDisplay}
                </ActionButton>
              </span>

              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="group inline-flex w-fit items-center rounded-xl bg-black p-1 transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-px lg:hidden"
              >
                <span className="grid size-10 place-items-center rounded-lg bg-secondary text-black transition-transform duration-200 group-hover:translate-x-0.5">
                  <List size={22} weight="bold" aria-hidden="true" />
                </span>
              </button>
            </div>

            <div
              aria-hidden={!menu}
              inert={!menu}
              onMouseEnter={() => menu && openMenu(menu)}
              onMouseLeave={closeMenu}
              className={`absolute left-1/2 top-full z-50 hidden w-[90vw] max-w-[1600px] -translate-x-1/2 pt-3 transition duration-200 lg:block ${
                menu ? "visible opacity-100" : "invisible opacity-0"
              }`}
            >
              <div className="overflow-hidden rounded-panel border border-black/10 bg-black/15 shadow-pill">
                <div className={menu === "services" ? "grid grid-cols-5 gap-px" : "grid grid-cols-4 gap-px"}>
                  {(menu === "services" ? serviceCards : locationCards).map((card) => (
                    <Link
                      key={card.label}
                      href={card.href}
                      onClick={() => setMenu(null)}
                      className="group relative aspect-square overflow-hidden bg-primary"
                    >
                      <Image
                        src={card.image}
                        alt=""
                        fill
                        sizes={menu === "services" ? "(max-width: 1024px) 100vw, 20vw" : "(max-width: 1024px) 100vw, 25vw"}
                        className="object-cover opacity-75 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10"
                      />
                      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                        <span className="text-body font-black uppercase leading-none">{card.label}</span>
                        <ArrowUpRight size={20} weight="bold" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {mounted ? createPortal(drawer, document.body) : null}
    </>
  );
}
