const tones = {
  light: "bg-white text-black",
  dark: "bg-primary text-white",
  primary: "bg-primary text-white",
  secondary: "bg-secondary text-black",
};

export default function Section({
  id,
  tone = "light",
  padded = true,
  full = false,
  className = "",
  children,
}) {
  return (
    <section
      id={id}
      className={`relative flex scroll-mt-28 flex-col justify-center ${
        full ? "min-h-screen" : ""
      } ${padded ? "py-16 sm:py-20 lg:py-24" : ""} ${tones[tone]} ${className}`}
    >
      {children}
    </section>
  );
}
