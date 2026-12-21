import Image from "next/image";
import { ArrowUpRight, FacebookLogo, InstagramLogo } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/utils";
import { business } from "@/lib/business";

const cardClass =
  "group flex flex-col overflow-hidden rounded-panel border border-black/10 bg-paper transition duration-300 hover:-translate-y-1 hover:border-black/20 hover:shadow-pill";

const chinClass =
  "flex items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-4 sm:py-3";

const chinLabelClass =
  "text-[0.8rem] font-black uppercase leading-tight sm:text-body-sm";

const arrowClass =
  "size-4 shrink-0 text-secondary transition-transform duration-200 group-hover:translate-x-1 sm:size-[22px]";

export default function SocialCards({ className }) {
  return (
    <div className={cn("grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3", className)}>
      <a
        href={business.social.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClass}
      >
        <span className="grid h-[110px] place-items-center bg-primary sm:h-[150px]">
          <FacebookLogo
            size={64}
            weight="fill"
            className="h-12 w-12 text-white sm:h-16 sm:w-16"
            aria-hidden="true"
          />
        </span>
        <span className={chinClass}>
          <span className={chinLabelClass}>Facebook</span>
          <ArrowUpRight size={18} weight="bold" className={arrowClass} aria-hidden="true" />
        </span>
      </a>

      <a
        href={business.social.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClass}
      >
        <span className="grid h-[110px] place-items-center bg-primary sm:h-[150px]">
          <InstagramLogo
            size={64}
            weight="fill"
            className="h-12 w-12 text-white sm:h-16 sm:w-16"
            aria-hidden="true"
          />
        </span>
        <span className={chinClass}>
          <span className={chinLabelClass}>Instagram</span>
          <ArrowUpRight size={18} weight="bold" className={arrowClass} aria-hidden="true" />
        </span>
      </a>

      <a
        href={business.google.profile}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClass}
      >
        <span className="grid h-[110px] place-items-center bg-paper sm:h-[150px]">
          <Image
            src={business.google.qr}
            alt="QR code that opens the Service Towing Utah Google Business profile"
            width={3000}
            height={3000}
            sizes="(max-width: 640px) 80px, 112px"
            className="size-20 rounded-lg bg-paper object-contain p-1 sm:size-28 sm:p-1.5"
          />
        </span>
        <span className={chinClass}>
          <span className={chinLabelClass}>Google business profile</span>
          <ArrowUpRight size={18} weight="bold" className={arrowClass} aria-hidden="true" />
        </span>
      </a>
    </div>
  );
}
