import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ProductBlueprintMark } from "@/components/products/ProductBlueprintMark";
import { ProductCardBg } from "@/components/products/ProductCardBg";
import { StatusPill } from "@/components/ui/StatusPill";
import type { ProductSlug, ProductStatus } from "@/lib/i18n-config";

export type ProductLineItem = {
  slug: ProductSlug;
  name: string;
  body: string;
  status: ProductStatus;
  statusLabel: string;
  href: string;
  cta: string;
};

function ProductCard({ p, feature = false }: { p: ProductLineItem; feature?: boolean }) {
  return (
    <Link
      href={p.href}
      className={`card group relative flex h-full flex-col overflow-hidden p-5 transition-colors hover:border-line-strong ${
        feature ? `brand-${p.slug} min-h-[260px] lg:min-h-[420px] lg:p-8` : "min-h-[290px]"
      }`}
    >
      <ProductCardBg slug={p.slug} layout={feature ? "horizontal" : "top"} />
      <div
        aria-hidden="true"
        className={
          feature
            ? "pointer-events-none absolute inset-y-0 start-0 w-[68%] bg-gradient-to-r from-card via-card/85 to-transparent rtl:bg-gradient-to-l"
            : "pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-card via-card/95 to-transparent"
        }
      />
      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-start justify-between gap-3">
          <ProductBlueprintMark slug={p.slug} size={feature ? 56 : 44} />
          <StatusPill status={p.status} label={p.statusLabel} />
        </div>
        <h3 className={`${feature ? "t-h2 mt-5" : "t-h3 mt-20"}`}>{p.name}</h3>
        <p className={`mt-2 text-ink-2 ${feature ? "t-lead max-w-md" : "text-[0.9375rem]"}`}>
          {p.body}
        </p>
        <span className={`mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium ${feature ? "text-accent" : "text-ink"}`}>
          {p.cta}
          <svg viewBox="0 0 16 16" className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

/** The five products: a swipe row on phones and a bento with Retail first on desktop. */
export function ProductLine({ items, hint }: { items: ProductLineItem[]; hint: string }) {
  const [flagship, ...rest] = items;
  return (
    <>
      <div className="-mx-4 mt-8 sm:-mx-6 lg:hidden">
        <ul className="snap-track pb-2" aria-label={hint}>
          {items.map((p) => (
            <li key={p.slug} className="flex">
              <ProductCard p={p} />
            </li>
          ))}
        </ul>
        <p className="mt-2 px-4 text-xs text-ink-3 sm:px-6" aria-hidden>{hint}</p>
      </div>
      <div className="mt-12 hidden gap-3 lg:grid lg:grid-cols-4 lg:grid-rows-2">
        <Reveal className="col-span-2 row-span-2">
          <ProductCard p={flagship} feature />
        </Reveal>
        {rest.map((p, i) => (
          <Reveal key={p.slug} delay={0.04 * (i + 1)}>
            <ProductCard p={p} />
          </Reveal>
        ))}
      </div>
    </>
  );
}
