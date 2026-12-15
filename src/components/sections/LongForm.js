import Image from "next/image";
import Link from "next/link";

import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import { business } from "@/lib/business";

function Segments({ segments }) {
  return segments.map((segment, index) =>
    typeof segment === "string" ? (
      <span key={index}>{segment}</span>
    ) : (
      <Link
        key={index}
        href={segment.href}
        className="text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
      >
        {segment.text}
      </Link>
    )
  );
}

function FigureRow({ figure, paragraph, side }) {
  const image = (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden rounded-panel ${
        paragraph && side === "right" ? "md:order-2" : ""
      }`}
    >
      <Image
        src={figure.src}
        alt={figure.alt}
        fill
        sizes="(max-width: 768px) 100vw, 45vw"
        className="object-cover"
      />
    </div>
  );

  if (!paragraph) {
    return <div className="mt-12">{image}</div>;
  }

  return (
    <div className="mt-12 grid items-center gap-8 md:grid-cols-2 md:gap-14">
      {image}
      <div className={`text-left ${side === "right" ? "md:order-1" : ""}`}>
        <p className="text-body text-black/80">
          <Segments segments={paragraph.segments} />
        </p>
        {figure.label && figure.href ? (
          <Link
            href={figure.href}
            className="mt-4 inline-block text-body-sm font-bold uppercase tracking-wide text-primary underline underline-offset-4"
          >
            {figure.label}
          </Link>
        ) : null}
      </div>
    </div>
  );
}

function pairFigures(blocks) {
  const rows = [];
  blocks.forEach((block, index) => {
    if (block.type !== "figure") {
      rows.push({ kind: "block", block });
      return;
    }

    const previous = blocks[index - 1];
    const last = rows[rows.length - 1];
    const canUsePrevious =
      previous &&
      previous.type === "p" &&
      last &&
      last.kind === "block" &&
      last.block === previous;

    if (canUsePrevious) {
      rows.pop();
      rows.push({ kind: "figure", figure: block, paragraph: previous, blockIndex: index });
      return;
    }

    rows.push({ kind: "figure", figure: block, paragraph: null, blockIndex: index });
  });
  return rows;
}

export default function LongForm({ article, seed = 0 }) {
  const rows = pairFigures(article.blocks);
  const figureSides = new Map();
  article.blocks.forEach((block, index) => {
    if (block.type === "figure") {
      figureSides.set(index, (seed + figureSides.size) % 2 === 0 ? "left" : "right");
    }
  });

  return (
    <Section tone="light">
      <Container>
        <article className="mx-auto max-w-3xl text-left">
          {article.intro.map((block, index) => (
            <p key={index} className="text-justify text-body text-black/80 [&+&]:mt-5">
              {block.segments ? <Segments segments={block.segments} /> : block.text}
            </p>
          ))}
        </article>

        <div className="mx-auto mt-14 max-w-3xl">
          {rows.map((row, index) => {
            if (row.kind === "figure") {
              const side = figureSides.get(row.blockIndex) ?? "left";
              return (
                <FigureRow
                  key={index}
                  figure={row.figure}
                  paragraph={row.paragraph}
                  side={side}
                />
              );
            }

            const block = row.block;

            if (block.type === "h2") {
              return (
                <h2
                  key={index}
                  className="mx-auto mt-16 max-w-[26ch] text-center text-[clamp(1.5rem,1.2rem+1.5vw,2.5rem)] font-black uppercase leading-[0.95] first:mt-0"
                >
                  {block.text}
                </h2>
              );
            }

            if (block.type === "h3") {
              return (
                <h3
                  key={index}
                  className="mt-10 text-left text-body font-bold uppercase tracking-wide"
                >
                  {block.text}
                </h3>
              );
            }

            if (block.type === "p") {
              return (
                <p key={index} className="mt-5 text-justify text-body text-black/80">
                  <Segments segments={block.segments} />
                </p>
              );
            }

            if (block.type === "steps") {
              return (
                <ul
                  key={index}
                  className="mt-10 flex max-w-2xl list-none flex-col gap-8 border-t border-black/15 pt-8 pl-0"
                >
                  {block.items.map((item) => (
                    <li key={item.title} className="text-left">
                      <span className="block text-body font-bold">{item.title}</span>
                      <span className="mt-1 block text-body-sm text-black/60">{item.text}</span>
                    </li>
                  ))}
                </ul>
              );
            }

            if (block.type === "faq") {
              return (
                <div key={index} className="mx-auto mt-10 max-w-xl border-t border-black/15">
                  {block.items.map((item) => (
                    <details key={item.q} className="group border-b border-black/15 py-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-left text-body font-bold marker:content-none">
                        {item.q}
                        <span
                          aria-hidden="true"
                          className="text-secondary transition-transform duration-200 group-open:rotate-45"
                        >
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-justify text-body-sm text-black/70">{item.a}</p>
                    </details>
                  ))}
                </div>
              );
            }

            return null;
          })}
        </div>

        <div className="mx-auto mt-16 max-w-xl border-t border-black/15 pt-8 text-center">
          <p className="text-body-sm font-bold uppercase tracking-wide text-black/60">
            {business.hours}
          </p>
          <a
            href={business.phoneHref}
            className="mt-2 inline-block text-[clamp(1.75rem,1.2rem+2.4vw,3rem)] font-black uppercase leading-none text-black transition-colors hover:text-primary"
          >
            {business.phoneDisplay}
          </a>
        </div>
      </Container>
    </Section>
  );
}
