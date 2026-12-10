import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { RetailTitle } from "@/components/retail/RetailKit";
import type { Locale } from "@/lib/i18n-config";
import { productMedia, productVisualSrc, type ProductVisualAsset } from "@/lib/product-media";
import type { RetailLandingCopy } from "@/lib/dictionaries/retail-landing/en";

type Props = {
  locale: Locale;
  copy: RetailLandingCopy["pillars"];
};

/** The three promises of ESTINAD Retail, each next to the screen or routine that proves it. */
export function RetailPillars({ locale, copy }: Props) {
  const [sell, stock, cash] = copy.items;
  const till = productMedia.retail?.workflow?.sell;
  const levels = productMedia.retail?.operational;

  return (
    <section aria-labelledby="retail-pillars-title" className="shell-wide py-20 md:py-32">
      <Reveal>
        <RetailTitle id="retail-pillars-title" title={copy.title} />
      </Reveal>

      <div className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
        <article className="flex flex-col overflow-hidden rounded-[16px] border border-line bg-card lg:col-span-7 lg:row-span-2">
          <PillarText title={sell.title} body={sell.body} />
          {till ? <Crop asset={till} locale={locale} alt={sell.imageAlt} className="flex-1 pe-6 md:pe-8" fill corner="end-bottom" /> : null}
        </article>

        <article className="flex flex-col overflow-hidden rounded-[16px] border border-line bg-card lg:col-span-5">
          <PillarText title={stock.title} body={stock.body} />
          {levels ? <Crop asset={levels} locale={locale} alt={stock.imageAlt} className="mt-auto ps-6 md:ps-8" short /> : null}
        </article>

        <article className="rounded-[16px] bg-ink p-6 text-bg md:p-8 lg:col-span-5">
          <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{cash.title}</h3>
          <ol className="mt-6 flex flex-col">
            {copy.cashSteps.map((step, i) => (
              <li key={step} className="flex items-baseline gap-4 border-t border-bg/15 py-3.5 text-[0.9375rem]">
                <span className="font-mono text-xs text-bg/60">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm leading-relaxed text-bg/70">{cash.body}</p>
        </article>
      </div>
    </section>
  );
}

function PillarText({ title, body }: { title: string; body: string }) {
  return (
    <div className="p-6 md:p-8">
      <h3 className="text-xl font-semibold tracking-tight text-ink md:text-2xl">{title}</h3>
      <p className="mt-3 max-w-md text-[0.9375rem] leading-relaxed text-ink-secondary">{body}</p>
    </div>
  );
}

/** Shows one corner of a real capture, bleeding off the card edge. */
function Crop({
  asset,
  locale,
  alt,
  className,
  short,
  fill,
  corner = "start-top",
}: {
  asset: ProductVisualAsset;
  locale: Locale;
  alt: string;
  className?: string;
  short?: boolean;
  fill?: boolean;
  corner?: "start-top" | "end-bottom";
}) {
  return (
    <div className={`flex flex-col overflow-hidden ${className ?? ""}`}>
      <div className={`relative overflow-hidden ${fill ? "min-h-72 flex-1" : short ? "h-56 md:h-64" : "h-72 md:h-[26rem]"}`}>
        <Image
          src={productVisualSrc(asset, locale)}
          alt={alt}
          width={asset.width}
          height={asset.height}
          sizes="(max-width: 1024px) 140vw, 900px"
          className={`absolute h-auto w-[150%] max-w-none select-none ${
            corner === "start-top" ? "top-0 ltr:left-0 rtl:right-0" : "bottom-0 ltr:right-0 rtl:left-0"
          }`}
        />
      </div>
    </div>
  );
}
