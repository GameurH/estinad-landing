import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

export type CardItem = { title: string; body?: string; href?: string; meta?: React.ReactNode; eyebrow?: string; cta?: string };

/** Responsive grid of simple cards, linked when an address is given. */
export function CardGrid({ items, cols = 3 }: { items: CardItem[]; cols?: 2 | 3 | 4 }) {
  const grid = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[cols];
  return (
    <ul className={`grid gap-3 ${grid}`}>
      {items.map((it, i) => (
        <Reveal as="li" key={`${it.title}-${i}`} delay={Math.min(i, 6) * 0.03} className="h-full">
          {it.href ? (
            <Link href={it.href} className="card group flex h-full flex-col p-5 transition-colors hover:border-line-strong">
              <CardBody it={it} />
            </Link>
          ) : (
            <div className="card flex h-full flex-col p-5">
              <CardBody it={it} />
            </div>
          )}
        </Reveal>
      ))}
    </ul>
  );
}

function CardBody({ it }: { it: CardItem }) {
  return (
    <>
      {it.eyebrow ? <p className="t-eyebrow mb-2">{it.eyebrow}</p> : null}
      {it.title ? <h3 className="t-h3">{it.title}</h3> : null}
      {it.body ? <p className="mt-2 text-[0.9375rem] text-ink-2">{it.body}</p> : null}
      {it.meta ? <div className="mt-3">{it.meta}</div> : null}
      {it.cta ? <span className="mt-auto pt-4 text-sm font-medium text-ink">{it.cta}</span> : null}
    </>
  );
}

/** Plain list with a check mark per line. */
export function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`grid gap-2.5 ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-[0.9375rem] text-ink-2">
          <svg viewBox="0 0 20 20" className="mt-1 size-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="m4.5 10.5 3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}
