import Link from "next/link";
import { Monogram } from "@/components/Monogram";
import { KuficPattern } from "@/components/retail/KuficPattern";
import type { RetailLandingCopy } from "@/lib/dictionaries/retail-landing/en";

type Props = {
  copy: RetailLandingCopy["final"];
  trialHref: string;
  contactHref: string;
  compatibilityHref: string;
  kitHref: string;
};

/** Closing invitation to start the trial, with a path for shops that still need equipment. */
export function RetailFinalCta({ copy, trialHref, contactHref, compatibilityHref, kitHref }: Props) {
  return (
    <section aria-labelledby="retail-final-title" className="relative overflow-hidden bg-inv-bg text-inv-fg">
      <KuficPattern id="kufic-final" tile={144} variant="fill" className="kufic-fade-end text-white/[0.035]" />

      <div className="relative shell-wide py-20 md:py-32">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-[14px] bg-[#4353b8] text-white">
          <Monogram className="h-8 w-8" />
        </span>
        <h2
          id="retail-final-title"
          className="mt-8 max-w-[44rem] text-[clamp(2.4rem,5.6vw,4.75rem)] font-semibold leading-[1] tracking-[-0.045em] [text-wrap:balance]"
        >
          {copy.title}
        </h2>
        <p className="mt-6 text-lg text-inv-fg-dim">{copy.body}</p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center [&_a]:w-full sm:[&_a]:w-auto">
          <Link
            href={trialHref}
            className="inline-flex h-12 items-center justify-center rounded-full bg-brand-on-dark px-7 text-[0.9375rem] font-medium text-[#0a0a0b] transition-opacity hover:opacity-90 focus-visible:outline-white"
          >
            {copy.primaryCta}
          </Link>
          <Link
            href={contactHref}
            className="inline-flex h-12 items-center justify-center rounded-full border border-inv-line-strong px-7 text-[0.9375rem] font-medium text-inv-fg transition-colors hover:border-inv-fg-dim focus-visible:outline-white"
          >
            {copy.secondaryCta}
          </Link>
        </div>

        <div className="mt-20 grid gap-4 border-t border-inv-line pt-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <p className="font-medium text-inv-fg">{copy.equipmentTitle}</p>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-inv-fg-dim">{copy.equipmentBody}</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            <Link href={compatibilityHref} className="underline decoration-inv-line-strong underline-offset-4 hover:decoration-inv-fg">
              {copy.equipmentCta}
            </Link>
            <Link href={kitHref} className="underline decoration-inv-line-strong underline-offset-4 hover:decoration-inv-fg">
              {copy.kitCta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
