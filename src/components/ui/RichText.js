import Link from "next/link";

// Renders plain copy while turning `[label](/internal-path)` into an in-text link.
// External URLs open in a new tab. Anything that does not match the pattern is
// rendered as-is, so normal text is unaffected.
const DEFAULT_LINK_CLASS =
  "font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-2 transition-colors hover:text-secondary";

export default function RichText({ text, linkClassName = DEFAULT_LINK_CLASS }) {
  if (!text) return null;

  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  const nodes = [];
  let lastIndex = 0;

  for (const match of text.matchAll(pattern)) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));
    const [, label, href] = match;
    const key = `${match.index}-${href}`;

    if (href.startsWith("/")) {
      nodes.push(
        <Link key={key} href={href} className={linkClassName}>
          {label}
        </Link>,
      );
    } else {
      nodes.push(
        <a key={key} href={href} className={linkClassName} target="_blank" rel="noopener noreferrer">
          {label}
        </a>,
      );
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));

  return <>{nodes}</>;
}
