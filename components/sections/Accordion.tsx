/** Native disclosure list for questions and answers. */
export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((it) => (
        <details key={it.q} className="group">
          <summary className="flex min-h-14 items-center justify-between gap-4 py-4 text-start font-medium text-ink">
            <span>{it.q}</span>
            <svg viewBox="0 0 20 20" className="size-5 shrink-0 text-ink-3 transition-transform group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M10 4v12M4 10h12" strokeLinecap="round" />
            </svg>
          </summary>
          <p className="pb-5 text-[0.9375rem] text-ink-2">{it.a}</p>
        </details>
      ))}
    </div>
  );
}
