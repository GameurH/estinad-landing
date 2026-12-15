import Link from "next/link";
import { Arrow } from "@/components/home-v4/Showcase";
import { Reveal } from "@/components/motion/Reveal";
import { ProductBlueprintMark } from "@/components/products/ProductBlueprintMark";
import { ProductCardBg } from "@/components/products/ProductCardBg";
import { StatusPill } from "@/components/ui/StatusPill";
import type { ProductsCatalogCopy } from "@/lib/dictionaries/products-catalog";
import type { ProductSlug, ProductStatus } from "@/lib/i18n-config";

export type CatalogProductDetail = {
  slug: ProductSlug;
  name: string;
  body: string;
  status: ProductStatus;
  statusLabel: string;
  href: string;
  cta: string;
};

function DatumCrosshairs() {
  return (
    <div aria-hidden="true" className="container-x pointer-events-none absolute inset-x-0 top-0">
      <div className="relative">
        <svg
          viewBox="0 0 9 9"
          className="pointer-events-none absolute start-8 top-0 hidden size-2.5 -translate-x-1/2 -translate-y-1/2 text-line-strong lg:block rtl:translate-x-1/2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path d="M4.5 0v9M0 4.5h9" />
        </svg>
        <svg
          viewBox="0 0 9 9"
          className="pointer-events-none absolute end-8 top-0 hidden size-2.5 translate-x-1/2 -translate-y-1/2 text-line-strong lg:block rtl:-translate-x-1/2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path d="M4.5 0v9M0 4.5h9" />
        </svg>
      </div>
    </div>
  );
}

/**
 * Full-page Business Category directory for `/products`.
 * Groups ESTINAD products by the real-world merchant sector they serve.
 */
export function ProductCategoryCatalog({
  catalog,
  productsBySlug,
  demoHref,
  architectureHref,
}: {
  catalog: ProductsCatalogCopy;
  productsBySlug: Record<ProductSlug, CatalogProductDetail>;
  demoHref: string;
  architectureHref: string;
}) {
  return (
    <>
      {catalog.categories.map((cat) => {
        const single = cat.products.length === 1;
        return (
          <section
            key={cat.id}
            id={cat.id}
            aria-labelledby={`${cat.id}-title`}
            className="relative scroll-mt-20 border-t border-line py-16 lg:py-24"
          >
            <DatumCrosshairs />
            <div className="container-x">
              <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className="num text-xs text-ink-3">{cat.code}</span>
                    <span aria-hidden className="text-ink-3">·</span>
                    <p className="t-eyebrow !text-ink-2">{cat.sectors}</p>
                  </div>
                  <h2 id={`${cat.id}-title`} className="t-h2 mt-3">
                    {cat.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-2 sm:text-base">
                    {cat.description}
                  </p>
                </div>
              </Reveal>

              <div className={`mt-8 grid gap-4 ${single ? "grid-cols-1" : "md:grid-cols-2"}`}>
                {cat.products.map((slug, idx) => {
                  const p = productsBySlug[slug];
                  return (
                    <Reveal key={slug} delay={idx * 0.05}>
                      <Link
                        href={p.href}
                        className={`pcb-${slug} card group relative flex h-full flex-col overflow-hidden p-6 transition-colors hover:border-line-strong sm:p-7 ${
                          single ? "min-h-[250px] lg:min-h-[270px]" : "min-h-[250px]"
                        }`}
                      >
                        <ProductCardBg slug={slug} layout="horizontal" />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 start-0 w-[68%] bg-gradient-to-r from-card via-card/88 to-transparent rtl:bg-gradient-to-l"
                        />
                        <div className="relative z-10 flex h-full flex-col">
                          <div className="flex items-start justify-between gap-3">
                            <ProductBlueprintMark slug={slug} size={single ? 52 : 44} />
                            <StatusPill status={p.status} label={p.statusLabel} />
                          </div>

                          <h3 className={`t-h3 ${single ? "mt-6" : "mt-5"}`}>{p.name}</h3>
                          <p className={`mt-2 text-sm leading-relaxed text-ink-2 ${single ? "max-w-xl sm:text-[0.9375rem]" : "max-w-[36ch]"}`}>
                            {p.body}
                          </p>

                          {(cat.companionBadge || cat.pairsWith) && single ? (
                            <div className="mt-4 flex flex-wrap items-center gap-2">
                              {cat.companionBadge ? (
                                <span className="pill bg-canvas/80 text-xs text-ink-2">
                                  {cat.companionBadge}
                                </span>
                              ) : null}
                              {cat.pairsWith ? (
                                <span className="text-xs text-ink-3">
                                  {cat.pairsWith.label}:{" "}
                                  <span className="font-medium text-ink-2">
                                    {cat.pairsWith.items.map((it) => it.name).join(" · ")}
                                  </span>
                                </span>
                              ) : null}
                            </div>
                          ) : null}

                          <div className="mt-auto flex items-center justify-between pt-6">
                            <span className="inline-flex items-center gap-2.5 text-sm font-medium text-ink">
                              <span
                                aria-hidden="true"
                                className="h-0.5 w-6 rounded-full opacity-80 transition-all duration-300 group-hover:w-10 group-hover:opacity-100"
                                style={{ backgroundColor: "var(--pcb-accent)" }}
                              />
                              <span>{p.cta}</span>
                            </span>
                            <Arrow className="size-4 text-ink-3 transition-all group-hover:translate-x-1 group-hover:text-ink rtl:group-hover:-translate-x-1" />
                          </div>
                        </div>
                      </Link>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      {/* Closing CTA */}
      <section className="relative border-t border-line py-16 lg:py-24">
        <DatumCrosshairs />
        <div className="container-x flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="t-eyebrow">{catalog.closing.eyebrow}</p>
            <h2 className="t-h2 mt-3">{catalog.closing.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-2 sm:text-base">{catalog.closing.body}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href={demoHref} className="btn btn-primary btn-lg rounded-full">
              {catalog.closing.demoCta}
            </Link>
            <Link href={architectureHref} className="btn btn-secondary btn-lg rounded-full">
              {catalog.closing.architectureCta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
