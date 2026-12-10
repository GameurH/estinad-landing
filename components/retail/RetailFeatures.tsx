"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { RetailTitle } from "@/components/retail/RetailKit";
import { RetailWorkflowCapture } from "@/components/retail/RetailWorkflowCapture";
import type { Locale } from "@/lib/i18n-config";
import { productMedia } from "@/lib/product-media";
import type { RetailLandingCopy } from "@/lib/dictionaries/retail-landing/en";

type Props = {
  locale: Locale;
  copy: RetailLandingCopy["features"];
};

/** The five real app screens in the order stock moves through the shop, one step at a time. */
export function RetailFeatures({ locale, copy }: Props) {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const stages = copy.stages;
  const assets = productMedia.retail?.workflow ?? {};
  const current = stages[active];

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let next = active;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (active + 1) % stages.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (active - 1 + stages.length) % stages.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = stages.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`${baseId}-tab-${stages[next].id}`)?.focus();
  };

  return (
    <section aria-labelledby="retail-flow-title" className="border-y border-line bg-surface">
      <div className="shell-wide py-20 md:py-28">
        <Reveal>
          <RetailTitle id="retail-flow-title" title={copy.title} intro={copy.intro} />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-12">
          <div
            role="tablist"
            aria-label={copy.stagesNavLabel}
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="flex flex-col"
          >
            {stages.map((stage, i) => {
              const selected = i === active;
              return (
                <button
                  key={stage.id}
                  id={`${baseId}-tab-${stage.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`group relative border-t border-line py-5 ps-6 text-start transition-colors last:border-b focus-visible:outline-offset-[-2px] focus-visible:outline-brand ${
                    selected ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute inset-y-0 start-0 w-[3px] transition-colors ${selected ? "bg-brand" : "bg-transparent"}`}
                  />
                  <span className="flex items-baseline gap-3">
                    <span className={`font-mono text-xs ${selected ? "text-brand" : "text-muted"}`}>{i + 1}</span>
                    <span className="text-[1.0625rem] font-medium tracking-tight">{stage.title}</span>
                  </span>
                  <span
                    className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${
                      selected ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <span className="overflow-hidden">
                      <span className="block ps-6 pt-2 text-[0.9375rem] leading-relaxed text-ink-secondary">
                        {stage.body}
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${current.id}`}
            className="lg:-me-6"
          >
            <RetailWorkflowCapture locale={locale} stages={stages} assets={assets} activeId={current.id} />
          </div>
        </div>
      </div>
    </section>
  );
}
