import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import type { RetailLandingCopy } from "@/lib/dictionaries/retail-landing/en";
import { SectionCrosshairs } from "./DatumCrosshairs";
import { START_ART } from "./StartArt";
import { TwoTone } from "./TwoTone";

/** A faint drafting grid behind each drawing. */
const GRID = {
  backgroundImage:
    "linear-gradient(rgb(8 9 10 / 0.045) 1px, transparent 1px), linear-gradient(90deg, rgb(8 9 10 / 0.045) 1px, transparent 1px)",
  backgroundSize: "16px 16px",
};

/** The five setup steps as one track that ends at the first sale, with the trial button right after it. */
export function RetailStart({
  copy,
  cta,
}: {
  copy: RetailLandingCopy["start"];
  cta: { label: string; href: string; note: string };
}) {
  return (
    <section className="home-gap relative border-t border-line" aria-labelledby="start-title">
      <SectionCrosshairs />
      <div className="container-wide">
        <TwoTone id="start-title" strong={copy.title} rest={copy.intro} />

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-4 lg:mt-16 lg:grid-cols-5 lg:gap-4">
          {copy.steps.map((s, i) => {
            const Art = START_ART[i];
            const last = i === copy.steps.length - 1;
            return (
              <Reveal as="li" key={s} delay={i * 0.05} className="group flex flex-col">
                {/* The setup rail: one stop per step, joined across the gaps on wide screens. */}
                <div className="mb-2.5 flex items-center sm:mb-4" aria-hidden="true">
                  <span
                    className={`num grid h-7 min-w-7 place-items-center rounded-full border px-2 text-xs font-medium ${
                      last ? "border-[#4353b8] bg-[#4353b8] text-white" : "border-[#4353b8]/40 bg-white text-[#4353b8]"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {!last ? <span className="cash-rail ms-2 hidden h-px flex-1 lg:-me-4 lg:block" /> : null}
                </div>

                <div
                  className={`card flex flex-1 overflow-hidden sm:flex-col transition-colors ${
                    last ? "border-[#4353b8]/40 shadow-[0_10px_30px_-14px_rgb(67_83_184/0.45)]" : "group-hover:border-[#4353b8]/35"
                  }`}
                >
                  <div className="w-28 shrink-0 border-e border-line bg-canvas/60 px-2 py-3 sm:aspect-[200/120] sm:w-auto sm:border-e-0 sm:border-b sm:px-4" style={GRID}>
                    <Art />
                  </div>
                  <div className="min-w-0 p-4 sm:p-5">
                    <p className={`text-[0.9375rem] font-semibold tracking-tight ${last ? "text-[#4353b8]" : "text-ink"}`}>{copy.labels[i]}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-3">{s}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>

        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5 lg:mt-10">
          <Link href={cta.href} className="btn btn-primary btn-lg rounded-full">
            {cta.label}
          </Link>
          <p className="text-sm text-ink-3">{cta.note}</p>
        </div>
      </div>
    </section>
  );
}
