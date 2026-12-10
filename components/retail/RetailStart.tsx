import { Reveal } from "@/components/motion/Reveal";
import { RetailTitle } from "@/components/retail/RetailKit";
import type { RetailLandingCopy } from "@/lib/dictionaries/retail-landing/en";

/** The five steps from requesting the trial to the first closed shift. */
export function RetailStart({ copy }: { copy: RetailLandingCopy["start"] }) {
  return (
    <section aria-labelledby="retail-start-title" className="border-t border-line">
      <div className="shell-wide py-20 md:py-28">
        <Reveal>
          <RetailTitle id="retail-start-title" title={copy.title} intro={copy.intro} />
        </Reveal>

        <ol className="relative mt-14 grid gap-10 lg:grid-cols-5 lg:gap-8">
          {/* The path that joins the steps */}
          <span aria-hidden className="absolute start-[11px] top-3 bottom-3 w-px bg-line-strong lg:inset-x-0 lg:start-0 lg:top-[11px] lg:bottom-auto lg:h-px lg:w-auto" />
          {copy.steps.map((step, i) => {
            const last = i === copy.steps.length - 1;
            return (
              <li key={step} className="relative flex gap-5 lg:flex-col lg:gap-6">
                <span
                  className={`relative flex h-6 w-6 shrink-0 items-center justify-center font-mono text-xs ${
                    last ? "bg-brand text-on-brand" : "border border-line-strong bg-bg text-ink"
                  }`}
                >
                  {i + 1}
                </span>
                <p className="text-[0.9375rem] leading-relaxed text-ink-secondary lg:pe-4">{step}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
