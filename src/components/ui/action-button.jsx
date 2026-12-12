import Link from "next/link";
import { cn } from "@/lib/utils";

const sizes = {
  sm: { root: "gap-2 py-1.5 pl-4 pr-1.5", label: "text-body-sm", box: "size-9 rounded-lg", icon: 16 },
  md: { root: "gap-3 py-1.5 pl-4 pr-2", label: "text-body", box: "size-9 rounded-lg", icon: 20 },
  lg: { root: "gap-4 py-1.5 pl-4 pr-2.5", label: "text-body", box: "size-10 rounded-lg", icon: 24 },
  xl: { root: "gap-5 py-2 pl-4 pr-2", label: "text-body", box: "size-12 rounded-lg", icon: 28 },
};

export function ActionButton({ href, icon: Icon, size = "md", className, tileClassName, children, ...props }) {
  const scale = sizes[size] ?? sizes.md;

  const classes = cn(
    "group inline-flex w-fit items-center rounded-xl bg-black text-white transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-px",
    scale.root,
    className,
  );

  const body = (
    <>
      <span className={cn("font-bold", scale.label)}>{children}</span>
      <span
        className={cn(
          "grid place-items-center bg-secondary text-black transition-transform duration-200 ",
          scale.box,
          tileClassName,
        )}
      >
        <Icon size={scale.icon} weight="fill" aria-hidden="true" />
      </span>
    </>
  );

  if (!href) {
    return (
      <button type="button" className={classes} {...props}>
        {body}
      </button>
    );
  }

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes} {...props}>
        {body}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} {...props}>
      {body}
    </a>
  );
}
