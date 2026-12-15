import { Reveal } from "@/components/motion/Reveal";

/** Numbered cards for principles, pillars and steps. */
export function NumberedGrid({ items, cols = 3 }: { items: { t: string; d: string }[]; cols?: 2 | 3 | 4 | 5 }) {
  const grid = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4", 5: "md:grid-cols-2 lg:grid-cols-5" }[cols];
  return (
    <ol className={`mt-10 grid gap-3 ${grid}`}>
      {items.map((it, i) => (
        <Reveal as="li" key={it.t} delay={Math.min(i, 5) * 0.03} className="card p-6">
          <span className="num text-xs text-ink-3">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="t-h3 mt-2">{it.t}</h3>
          <p className="mt-2 text-[0.9375rem] text-ink-2">{it.d}</p>
        </Reveal>
      ))}
    </ol>
  );
}
