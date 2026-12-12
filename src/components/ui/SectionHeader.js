export default function SectionHeader({ title, description, onDark = false }) {
  return (
    <div
      className={`grid gap-6 border-t pt-8 md:grid-cols-12 md:gap-10 ${
        onDark ? "border-white/20" : "border-black/15"
      }`}
    >
      <h2 className="text-heading font-black uppercase md:col-span-7">{title}</h2>
      {description ? (
        <p className="max-w-md text-body md:col-span-5 md:pt-2">{description}</p>
      ) : null}
    </div>
  );
}
