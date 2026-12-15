import Link from "next/link";
import type { SiteV3Copy } from "@/lib/dictionaries/site-v3";

/** Commercial model card: one-off local licence + mandatory yearly maintenance & cloud plan. */
export function RetailPricingCard({
  copy,
  trialHref,
  quoteHref,
  detailsHref,
}: {
  copy: SiteV3Copy["retailPricing"];
  trialHref: string;
  quoteHref: string;
  detailsHref?: string;
}) {
  return (
    <div className="mx-auto grid w-full max-w-4xl gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="card flex flex-col p-6 transition-colors hover:border-line-strong sm:p-8">
          <p className="t-eyebrow">{copy.licenceLabel}</p>
          <h3 className="t-h3 mt-3">{copy.licenceTitle}</h3>
          <p className="mt-1 text-sm text-accent">{copy.licenceSub}</p>
          <ul className="mt-6 grid gap-2.5">
            {copy.licencePoints.map((t) => (
              <li key={t} className="flex gap-3 text-[0.9375rem] text-ink-2">
                <svg viewBox="0 0 20 20" className="mt-1 size-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="m4.5 10.5 3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card flex flex-col p-6 transition-colors hover:border-line-strong sm:p-8">
          <p className="t-eyebrow">{copy.planLabel}</p>
          <h3 className="t-h3 mt-3">{copy.planTitle}</h3>
          <p className="mt-1 text-sm text-accent">{copy.planSub}</p>
          <ul className="mt-6 grid gap-2.5">
            {copy.planPoints.map((t) => (
              <li key={t} className="flex gap-3 text-[0.9375rem] text-ink-2">
                <svg viewBox="0 0 20 20" className="mt-1 size-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="m4.5 10.5 3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card grid gap-6 p-6 transition-colors hover:border-line-strong sm:p-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <span className="pill">{copy.pilotBadge}</span>
          <h3 className="t-h3 mt-3">{copy.lapseTitle}</h3>
          <p className="mt-2 text-sm text-ink-2">{copy.lapseBody}</p>
          <p className="mt-3 text-xs text-ink-3">{copy.pilotNote}</p>
        </div>
        <div className="grid gap-3">
          <Link href={trialHref} className="btn btn-primary btn-lg w-full rounded-full">
            {copy.ctaTrial}
          </Link>
          <Link href={quoteHref} className="btn btn-secondary w-full rounded-full">
            {copy.ctaQuote}
          </Link>
          {detailsHref ? (
            <Link
              href={detailsHref}
              className="inline-flex min-h-11 items-center justify-center text-sm font-medium text-ink underline-offset-4 hover:underline"
            >
              {copy.detailsLink}
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
