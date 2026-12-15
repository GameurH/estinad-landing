import Link from "next/link";
import { Arrow } from "@/components/home-v4/Showcase";
import { Reveal } from "@/components/motion/Reveal";
import { ProductBlueprintMark } from "@/components/products/ProductBlueprintMark";
import { StatusPill } from "@/components/ui/StatusPill";
import type { RetailLandingCopy } from "@/lib/dictionaries/retail-landing/en";
import { ProductStage } from "@/components/stage/ProductStage";
import { SectionCrosshairs } from "./DatumCrosshairs";
import { RetailBlueprintBg } from "./RetailBlueprintBg";

/** Retail opening: the promise and two actions, the real till running off the edge, and four plain facts. */
export function RetailHero({
  copy,
  facts,
  stage,
  overlay,
  exploreHref,
  demoHref,
}: {
  copy: RetailLandingCopy["hero"];
  facts: RetailLandingCopy["facts"];
  stage: React.ReactNode;
  overlay?: React.ReactNode;
  exploreHref: string;
  demoHref: string;
}) {
  return (
    <section className="relative overflow-clip">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] lg:h-[640px]">
        <RetailBlueprintBg variant="hero" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-0 w-[62%] bg-gradient-to-r from-canvas via-canvas/90 to-transparent rtl:bg-gradient-to-l"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[18%] bg-gradient-to-b from-canvas/85 to-transparent"
        />
      </div>

      <div className="container-wide relative z-10 pt-12 sm:pt-16 lg:pt-24">
        <Reveal className="max-w-5xl">
          <div className="flex items-center gap-3">
            <ProductBlueprintMark slug="retail" size={32} />
            <StatusPill status="available" label={copy.status} />
          </div>
          <h1 className="t-hero mt-8 max-w-[19ch] text-[clamp(2.5rem,1.2rem+4.6vw,5.25rem)] font-semibold">{copy.title}</h1>
          <p className="mt-6 max-w-[34rem] text-balance text-lg leading-relaxed text-ink-2 sm:mt-8 sm:text-xl">{copy.body}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center" data-hero-cta>
            <Link href={exploreHref} className="btn btn-primary btn-lg rounded-full">
              {copy.primaryCta}
              <Arrow className="size-4" />
            </Link>
            <Link href={demoHref} className="btn btn-secondary btn-lg rounded-full">{copy.secondaryCta}</Link>
          </div>
        </Reveal>
      </div>

      <div className="container-wide relative z-10 mt-14 lg:mt-20">
        {/* The full desktop till at every size: on narrow screens it keeps its width and runs off the far edge. */}
        <Reveal delay={0.08} className="relative -me-[40vw] sm:-me-[30vw] lg:-me-[10vw]">
          <ProductStage depth fade className="w-[760px] max-w-none sm:w-[960px] lg:w-auto">
            {stage}
          </ProductStage>
          {overlay ? (
            <div className="absolute bottom-6 start-3 w-[230px] rounded-2xl border border-line bg-card/95 p-1.5 shadow-[var(--shadow-media)] backdrop-blur-xs sm:start-6 sm:w-[280px] lg:-bottom-12 lg:start-8 lg:w-[300px] xl:w-[340px]">
              {overlay}
            </div>
          ) : null}
        </Reveal>
      </div>

      <div className="container-wide relative z-10">
        <div className="relative mt-20 lg:mt-28">
          <SectionCrosshairs edge />
          <ul className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-10 lg:grid-cols-4">
            {facts.map((f, i) => (
              <li key={f.title}>
                <span className="num text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-2 font-medium text-ink">{f.title}</p>
                <p className="mt-1 text-sm text-ink-3">{f.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
