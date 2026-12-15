import type { RetailLandingCopy } from "@/lib/dictionaries/retail-landing/en";
import { DAY_ART } from "./DayArt";
import { SectionCrosshairs } from "./DatumCrosshairs";
import { TwoTone } from "./TwoTone";

/** A faint drafting grid behind each drawing. */
const GRID = {
  backgroundImage:
    "linear-gradient(rgb(8 9 10 / 0.045) 1px, transparent 1px), linear-gradient(90deg, rgb(8 9 10 / 0.045) 1px, transparent 1px)",
  backgroundSize: "12px 12px",
};

/** Four moments of a shop's day, each shown before and with ESTINAD Retail side by side. */
export function RetailDay({ copy }: { copy: RetailLandingCopy["day"] }) {
  return (
    <section className="home-gap relative border-t border-line" aria-labelledby="day-title">
      <SectionCrosshairs />
      <div className="container-wide">
        <TwoTone id="day-title" strong={copy.title} rest={copy.intro} />

        {/* Column labels, lined up with the two sides of each row. */}
        <div className="mt-10 hidden grid-cols-[minmax(0,15rem)_1fr_1fr] gap-4 px-1 lg:mt-14 lg:grid" aria-hidden="true">
          <span />
          <span className="t-eyebrow ps-5">{copy.withoutLabel}</span>
          <span className="t-eyebrow ps-5 !text-[#4353b8]">{copy.withLabel}</span>
        </div>

        <ol className="mt-8 grid gap-4 lg:mt-3">
          {copy.rows.map((r, i) => {
            const Art = DAY_ART[i];
            return (
              <li
                key={r.moment}
                className="card group grid overflow-hidden transition-colors hover:border-[#4353b8]/30 lg:grid-cols-[minmax(0,15rem)_1fr_1fr]"
              >
                <div className="flex items-center gap-4 border-b border-line p-4 lg:border-b-0 lg:border-e lg:p-5">
                  <div className="h-14 w-20 shrink-0 rounded-md border border-line bg-canvas/60 p-1.5" style={GRID}>
                    <Art />
                  </div>
                  <div className="min-w-0">
                    <span className="num text-xs text-[#4353b8]">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-0.5 font-semibold tracking-tight text-ink">{r.moment}</h3>
                  </div>
                </div>

                <div className="relative bg-canvas/50 p-4 lg:p-5">
                  <p className="t-eyebrow mb-1.5 lg:sr-only">{copy.withoutLabel}</p>
                  <p className="flex gap-2.5 text-sm leading-relaxed text-ink-3 sm:text-[0.9375rem]">
                    <span className="mt-2 h-px w-3 shrink-0 bg-[#a1a1aa]" aria-hidden="true" />
                    {r.without}
                  </p>
                </div>

                <div className="relative border-t border-[#4353b8]/15 bg-[#4353b8]/[0.035] p-4 lg:border-s lg:border-t-0 lg:p-5">
                  <span className="absolute inset-y-0 start-0 w-0.5 bg-[#4353b8] opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  <p className="t-eyebrow mb-1.5 !text-[#4353b8] lg:sr-only">{copy.withLabel}</p>
                  <p className="flex gap-2.5 text-sm leading-relaxed text-ink sm:text-[0.9375rem]">
                    <svg viewBox="0 0 12 12" className="mt-1.5 h-3 w-3 shrink-0" aria-hidden="true">
                      <path d="M2 6.5l2.5 2.5L10 3.5" fill="none" stroke="#4353b8" strokeWidth="1.75" />
                    </svg>
                    {r.with}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="mt-4 text-xs text-ink-3">{copy.footnote}</p>
      </div>
    </section>
  );
}
