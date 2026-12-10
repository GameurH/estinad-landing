import Image from "next/image";
import { Button } from "@/components/ui";
import { Monogram } from "@/components/Monogram";
import { Reveal } from "@/components/motion/Reveal";
import { KuficPattern } from "@/components/retail/KuficPattern";
import { Cell } from "@/components/retail/RetailKit";
import type { Locale } from "@/lib/i18n-config";
import { productMedia, productVisualSrc } from "@/lib/product-media";
import type { RetailLandingCopy } from "@/lib/dictionaries/retail-landing/en";

type Props = {
  locale: Locale;
  name: string;
  copy: RetailLandingCopy["hero"];
  facts: RetailLandingCopy["facts"];
  trialHref: string;
  pricingHref: string;
};

/** Where each numbered note points on the till capture, measured from the reading start. */
const NOTE_POINTS = [
  { start: "87%", top: "81%" },
  { start: "51%", top: "40%" },
];

/** Opening of the Retail page: the promise, one action and the real till in front of the dashboard. */
export function RetailHero({ locale, name, copy, facts, trialHref, pricingHref }: Props) {
  const dashboard = productMedia.retail?.hero;
  const till = productMedia.retail?.workflow?.sell;

  return (
    <section className="relative overflow-hidden" aria-labelledby="retail-hero-title">
      <KuficPattern id="kufic-hero" tile={176} className="kufic-fade-end text-ink/[0.07] dark:text-ink/[0.045]" />

      <div className="relative shell-wide pt-28 md:pt-36 lg:pt-40">
        <div className="max-w-[54rem]">
          <Reveal>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-ink-secondary">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-[7px] bg-brand text-white">
                <Monogram className="h-4 w-4" />
              </span>
              <span className="font-medium text-ink">{name}</span>
              <span aria-hidden className="h-4 w-px bg-line-strong" />
              <span className="inline-flex items-center gap-2">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {copy.status}
              </span>
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <h1
              id="retail-hero-title"
              className="mt-7 text-[clamp(2.6rem,6.4vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-ink [text-wrap:balance]"
            >
              {copy.title}
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-7 max-w-[38rem] text-[1.0625rem] leading-relaxed text-ink-secondary md:text-[1.1875rem] [text-wrap:pretty]">
              {copy.body}
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center [&_a]:w-full sm:[&_a]:w-auto">
              <Button href={trialHref} variant="brand">
                {copy.primaryCta}
              </Button>
              <Button href={pricingHref} variant="secondary">
                {copy.secondaryCta}
              </Button>
            </div>
            <p className="mt-5 text-sm text-muted">{copy.requirements}</p>
          </Reveal>
        </div>

        {dashboard && till ? (
          <Reveal delay={0.24}>
            <figure className="relative mt-14 md:mt-20">
              <div className="relative max-md:hidden ms-auto w-[80%]">
                <Image
                  src={productVisualSrc(dashboard, locale)}
                  alt={copy.dashboardAlt}
                  width={dashboard.width}
                  height={dashboard.height}
                  priority
                  sizes="(max-width: 1400px) 75vw, 1080px"
                  className="h-auto w-full select-none"
                />
              </div>

              <div className="relative md:absolute md:start-0 md:top-[30%] md:w-[60%]">
                <Image
                  src={productVisualSrc(till, locale)}
                  alt={copy.tillAlt}
                  width={till.width}
                  height={till.height}
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1400px) 58vw, 820px"
                  className="h-auto w-full select-none drop-shadow-[0_24px_48px_rgb(0_0_0/0.18)]"
                />
                {NOTE_POINTS.map((point, i) => (
                  <span
                    key={i}
                    aria-hidden
                    style={{ insetInlineStart: point.start, top: point.top }}
                    className="absolute flex h-6 w-6 -translate-y-1/2 items-center justify-center bg-brand font-mono text-[0.7rem] font-medium text-on-brand ring-4 ring-brand-soft ltr:-translate-x-1/2 rtl:translate-x-1/2"
                  >
                    {i + 1}
                  </span>
                ))}
              </div>

              <figcaption className="relative mt-6 flex flex-col gap-3 text-sm text-ink-secondary sm:flex-row sm:gap-8 md:mt-0 md:pt-[12%]">
                {copy.notes.map((note, i) => (
                  <span key={note} className="inline-flex items-center gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-brand font-mono text-[0.65rem] text-on-brand">
                      {i + 1}
                    </span>
                    {note}
                  </span>
                ))}
              </figcaption>
            </figure>
          </Reveal>
        ) : null}

        <ul className="mt-16 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4 md:mt-20">
          {facts.map((fact) => (
            <li
              key={fact.title}
              className="border-b border-line py-7 sm:px-6 sm:first:ps-0 sm:[&:nth-child(2n)]:border-s lg:border-b-0 lg:[&:not(:first-child)]:border-s"
            >
              <p className="flex items-center gap-3 font-medium tracking-tight text-ink">
                <Cell />
                {fact.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{fact.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
