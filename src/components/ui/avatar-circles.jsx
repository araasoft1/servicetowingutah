import Image from "next/image";
import { cn } from "@/lib/utils";

export const AvatarCircles = ({ numPeople, className, avatarUrls }) => {
  return (
    <div className={cn("z-10 flex -space-x-3 rtl:space-x-reverse", className)}>
      {avatarUrls.map((avatar, index) => {
        const picture = (
          <Image
            src={avatar.imageUrl}
            width={44}
            height={44}
            sizes="44px"
            alt={avatar.alt ?? ""}
            className="size-11 rounded-full border-2 border-white object-cover"
          />
        );

        return avatar.profileUrl ? (
          <a
            key={avatar.imageUrl}
            href={avatar.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-opacity hover:opacity-80"
          >
            {picture}
          </a>
        ) : (
          <span key={avatar.imageUrl}>{picture}</span>
        );
      })}

      {(numPeople ?? 0) > 0 && (
        <span className="flex size-11 items-center justify-center rounded-full border-2 border-white bg-primary text-body-sm font-bold text-white">
          +{numPeople}
        </span>
      )}
    </div>
  );
};
