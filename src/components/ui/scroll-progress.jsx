"use client";

import { motion, useScroll } from "motion/react";

import { cn } from "@/lib/utils";

export function ScrollProgress({ className, ...props }) {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      className={cn("fixed inset-x-0 top-0 z-60 h-[3px] origin-left bg-secondary", className)}
      style={{ scaleX: scrollYProgress }}
      {...props}
    />
  );
}
