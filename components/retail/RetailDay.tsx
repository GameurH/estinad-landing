import { Reveal } from "@/components/motion/Reveal";
import { Cell, RetailTitle } from "@/components/retail/RetailKit";
import type { RetailLandingCopy } from "@/lib/dictionaries/retail-landing/en";

/** Four everyday shop moments, before and after ESTINAD Retail. */
export function RetailDay({ copy }: { copy: RetailLandingCopy["day"] }) {
  return (
    <section aria-labelledby="retail-day-title" className="shell-wide py-20 md:py-32">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal>
          <RetailTitle id="retail-day-title" title={copy.title} intro={copy.intro} className="lg:sticky lg:top-32" />
        </Reveal>

        <div>
          <div className="hidden grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1.1fr)] gap-6 border-b border-line pb-4 text-sm text-muted md:grid">
            <span aria-hidden />
            <span>{copy.withoutLabel}</span>
            <span className="flex items-center gap-2 font-medium text-ink">
              <Cell />
              {copy.withLabel}
            </span>
          </div>

          <dl>
            {copy.rows.map((row) => (
              <div
                key={row.moment}
                className="grid gap-3 border-b border-line py-7 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1.1fr)] md:gap-6"
              >
                <dt className="font-medium tracking-tight text-ink">{row.moment}</dt>
                <dd className="text-[0.9375rem] leading-relaxed text-muted">
                  <span className="me-1 md:hidden">{copy.withoutLabel}:</span>
                  {row.without}
                </dd>
                <dd className="text-[0.9375rem] leading-relaxed text-ink">
                  <span className="me-1 font-medium md:hidden">{copy.withLabel}:</span>
                  {row.with}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-xs text-muted">{copy.footnote}</p>
        </div>
      </div>
    </section>
  );
}
