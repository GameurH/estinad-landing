"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui";
import { Cell, RetailTitle } from "@/components/retail/RetailKit";
import type { RetailLandingCopy } from "@/lib/dictionaries/retail-landing/en";

type Props = {
  copy: RetailLandingCopy["pricing"];
  ctaLabel: string;
  trialHref: string;
  pricingHref: string;
};

/** One price card for the shop subscription, switchable between yearly and monthly billing. */
export function RetailPricing({ copy, ctaLabel, trialHref, pricingHref }: Props) {
  const [period, setPeriod] = useState<"annual" | "monthly">("annual");
  const annual = period === "annual";

  return (
    <section aria-labelledby="retail-pricing-title" className="border-t border-line bg-surface">
      <div className="shell-wide grid gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <RetailTitle id="retail-pricing-title" title={copy.title} intro={copy.body} />
          <p className="mt-8 max-w-md text-sm leading-relaxed text-muted">{copy.payment}</p>
          <Link
            href={pricingHref}
            className="mt-4 inline-block text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
          >
            {copy.details}
          </Link>
        </div>

        <div className="rounded-[20px] border border-line bg-card p-6 shadow-card md:p-10">
          <div
            role="radiogroup"
            aria-label={copy.billingLabel}
            className="inline-flex rounded-full border border-line bg-surface-2 p-1 text-sm"
          >
            {(["annual", "monthly"] as const).map((key) => {
              const selected = period === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setPeriod(key)}
                  className={`h-9 rounded-full px-5 font-medium transition-colors ${
                    selected ? "bg-card text-ink shadow-card" : "text-muted hover:text-ink"
                  }`}
                >
                  {key === "annual" ? copy.annual : copy.monthly}
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1" aria-live="polite">
            <p className="font-mono text-[clamp(2.75rem,6vw,4rem)] font-medium leading-none tracking-[-0.04em] text-ink">
              {annual ? copy.annualPrice : copy.monthlyPrice}
            </p>
            <p className="text-ink-secondary">{annual ? copy.annualCadence : copy.monthlyCadence}</p>
          </div>
          <p className="mt-3 text-sm text-brand">{annual ? copy.annualNote : copy.monthlyNote}</p>

          <div className="mt-8 [&_a]:w-full sm:[&_a]:w-auto">
            <Button href={trialHref} variant="brand">
              {ctaLabel}
            </Button>
          </div>

          <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <div>
              <p className="text-sm font-medium text-ink">{copy.includedTitle}</p>
              <ul className="mt-4 flex flex-col gap-3 text-[0.9375rem] text-ink-secondary">
                {copy.included.map((item) => (
                  <li key={item} className="flex items-baseline gap-3">
                    <Cell className="translate-y-[-1px]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <dl className="flex flex-col gap-4 text-[0.9375rem]">
              {copy.extras.map((extra) => (
                <div key={extra.label}>
                  <dt className="text-sm text-muted">{extra.label}</dt>
                  <dd className="mt-1 text-ink">{annual ? extra.annual : extra.monthly}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
