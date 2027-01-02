import Link from "next/link";
import Image from "next/image";
import { ChatCircleDots, Phone } from "@phosphor-icons/react/dist/ssr";
import { business } from "@/lib/business";
import { ActionButton } from "@/components/ui/action-button";
import { BackToTop } from "@/components/ui/back-to-top";

const serviceLinks = business.services.map((service) => ({
  href: `/services/${service.slug}`,
  label: service.name,
}));

export default function Footer() {
  return (
    <footer className="bg-secondary py-14 text-black">
      <div className="mx-auto grid w-full max-w-[1400px] gap-12 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_auto] lg:px-12">
        <div>
          <Image
            src={business.logo.src}
            alt={business.name}
            width={business.logo.width}
            height={business.logo.height}
            className="mb-6 h-14 w-auto"
            sizes="160px"
          />
          <address className="text-body not-italic">
             {business.address.city}{" "}Draper, Utah
            
          </address>
          <a
            href={business.phoneHref}
            className="mt-1 block text-body font-bold hover:underline"
          >
            {business.phoneDisplay}
          </a>
        </div>

        <div>
          <h2 className="mb-4 text-body-sm font-bold uppercase tracking-wide">Services</h2>
          <ul className="flex flex-col gap-2 text-body-sm">
            <li>
              <Link href="/services" className="hover:underline">
                All services
              </Link>
            </li>
            {serviceLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-body-sm font-bold uppercase tracking-wide">Service areas</h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-body-sm">
            {business.cities.map((city) => (
              <li key={city.name}>
                {city.slug ? (
                  <Link href={`/service-areas/${city.slug}`} className="hover:underline">
                    {city.name}
                  </Link>
                ) : (
                  city.name
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-start gap-4">
          <BackToTop />
          <ActionButton href={business.phoneHref} icon={Phone} size="md" tileClassName="bg-paper">
            Call
          </ActionButton>
          <ActionButton href="/contact" icon={ChatCircleDots} size="md" tileClassName="bg-paper">
            Contact us
          </ActionButton>
        </div>
      </div>

      <div className="mx-auto mt-10 flex w-full max-w-[1400px] flex-col gap-4 border-t border-black/25 px-5 pt-6 text-body-sm sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p>
          © 2012–{new Date().getFullYear()} {business.legalName}
        </p>
        <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href="/terms-of-service" className="hover:underline">
            Terms of Service
          </Link>
          <Link href="/privacy-policy" className="hover:underline">
            Privacy Policy
          </Link>
        </nav>
        <a
          href={business.credit.href}
          target="_blank"
          className="flex hidden hover:-translate-y-1 duration-150 p-2 hover:scale-[1.05] rounded-lg bg-black text-white items-center text-xl font-semibold gap-3 self-start hover:underline sm:self-auto"
        >
          <span>{business.credit.label}</span>
          <Image
            src={business.credit.logo.src}
            alt="Araasoft"
            width={business.credit.logo.width}
            height={business.credit.logo.height}
            className="h-9 w-auto"
            sizes="120px"
          />
        </a>
      </div>
    </footer>
  );
}
