"use client";

import { ArrowUp } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export function BackToTop({ className, children = "Go to top" }) {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "group inline-flex h-12 w-fit items-center gap-3 rounded-xl border-2 border-black/50 px-5 font-bold text-black transition-colors duration-200 hover:border-black hover:bg-black hover:text-white",
        className,
      )}
    >
      {children}
      <ArrowUp size={20} weight="bold" aria-hidden="true" />
    </button>
  );
}
