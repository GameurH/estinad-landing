import type { Metadata } from "next";
import Link from "next/link";
import { FoundationCardBg, type FoundationPillar } from "@/components/home-v4/FoundationCardBg";
import { HeroBlueprintBg } from "@/components/home-v4/HeroBlueprintBg";
import { Arrow } from "@/components/home-v4/Showcase";
import { VisionBlueprintBg } from "@/components/home-v4/VisionBlueprintBg";
import { Reveal } from "@/components/motion/Reveal";
import { ProductBlueprintMark } from "@/components/products/ProductBlueprintMark";
import { ProductCardBg } from "@/components/products/ProductCardBg";
import { JsonLd } from "@/components/ui/JsonLd";
import { StatusPill } from "@/components/ui/StatusPill";
import { brandHome } from "@/lib/dictionaries/brand-home";
import { siteV3 } from "@/lib/dictionaries/site-v3";
import { getDict } from "@/lib/i18n";
import { defaultLocale, isLocale, lp, type Locale } from "@/lib/i18n-config";
import { getProductStatus, resolveProductStatusLabel } from "@/lib/product-status";
import { availableProductSlugs } from "@/lib/products";
import { absoluteUrl, pageMeta } from "@/lib/seo";

const FOUNDATION_PILLARS: FoundationPillar[] = ["value", "capacity", "quality"];

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const l: Locale = isLocale(locale) ? locale : defaultLocale;
  const m = siteV3[l].meta;
  return pageMeta(l, "", {
    title: m.title,
    description: m.description,
    openGraph: { title: m.ogTitle, description: m.ogDescription },
  });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  const l: Locale = isLocale(locale) ? locale : defaultLocale;
  const d = getDict(l);
  const s = siteV3[l];
  const c = brandHome[l];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://estinad.com/#org",
        name: "ESTINAD",
        url: "https://estinad.com",
        logo: "https://estinad.com/brand/estinad-wordmark-light.svg",
        description: s.meta.description,
      },
      {
        "@type": "WebSite",
        "@id": "https://estinad.com/#site",
        url: absoluteUrl(l, ""),
        name: "ESTINAD",
        publisher: { "@id": "https://estinad.com/#org" },
        inLanguage: l,
      },
      ...availableProductSlugs().map((slug) => ({
        "@type": "SoftwareApplication",
        name: d.products.items[slug].name,
        applicationCategory: "BusinessApplication",
        description: d.products.items[slug].oneLiner,
        url: absoluteUrl(l, `/products/${slug}`),
        brand: { "@type": "Organization", name: "ESTINAD" },
      })),
    ],
  };

  const onsiteItems = c.products.items.filter((item) => item.tier === "onsite");
  const connectedItems = c.products.items.filter((item) => item.tier === "connected");

  return (
    <div className="overflow-x-clip">
      <JsonLd data={jsonLd} />

      {/* 1. Hero — Editorial copy over integrated ESTINAD mark blueprint */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden">
        <HeroBlueprintBg dir={l === "ar" ? "rtl" : "ltr"} />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 start-0 w-[56%] bg-gradient-to-r from-canvas via-canvas/88 to-transparent rtl:bg-gradient-to-l"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[15%] bg-gradient-to-b from-canvas/85 to-transparent"
        />
        <div
          aria-hidden
          className="on-dark pointer-events-none absolute inset-x-0 top-0 h-[34rem]"
          style={{
            background: "radial-gradient(55% 65% at 50% 0%, rgb(255 255 255 / 0.055), transparent)",
          }}
        />
        <div className="container-x relative z-10 flex min-h-[calc(100svh-4rem)] flex-col justify-between pt-14 pb-10 lg:pt-20">
          <div className="my-auto py-8 lg:py-12">
            <Reveal>
              <Link
                href={lp(l, "/company#manifesto")}
                className="inline-flex items-center gap-2 text-xs text-ink-3 transition-colors hover:text-ink sm:text-sm"
              >
                <span className="size-1.5 rounded-full bg-ink/70" aria-hidden />
                <span>{c.hero.eyebrow}</span>
                <Arrow className="size-3.5" />
              </Link>

              <h1
                id="hero-title"
                className="t-hero mt-7 max-w-[14ch] text-[clamp(2rem,1.2rem+3.5vw,4.5rem)]"
              >
                {c.hero.title}
              </h1>

              <p className="mt-8 max-w-xl text-base leading-relaxed text-ink-2 sm:text-lg">
                {c.hero.subtitle}
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="#products" className="btn btn-primary btn-lg rounded-full">
                  {c.hero.primary}
                </a>
                <Link href={lp(l, "/company#manifesto")} className="btn btn-secondary btn-lg rounded-full">
                  {c.hero.secondary}
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="border-t border-line pt-6">
            <p className="text-xs text-ink-3 sm:text-sm">{c.hero.signoff}</p>
          </div>
        </div>
      </section>

      {/* 2. Value · Capacity · Quality */}
      <section id="foundation" aria-labelledby="foundation-title" className="scroll-mt-20 border-t border-line py-24 lg:py-32">
        <div className="container-x">
          <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="t-eyebrow">{c.foundation.eyebrow}</p>
              <h2 id="foundation-title" className="t-statement mt-4">
                {c.foundation.title}
              </h2>
            </div>
            <Link
              href={lp(l, "/architecture")}
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink-2 transition-colors hover:text-ink"
            >
              {c.foundation.architectureLink}
              <Arrow className="size-3.5" />
            </Link>
          </Reveal>

          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {c.foundation.pillars.map((pillar, i) => (
              <Reveal
                as="li"
                key={pillar.code}
                delay={i * 0.05}
                className="card group relative flex min-h-[280px] flex-col overflow-hidden p-6 transition-colors hover:border-line-strong sm:p-7"
              >
                <FoundationCardBg pillar={FOUNDATION_PILLARS[i] ?? "value"} />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-card via-card/95 to-transparent"
                />
                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-center gap-2.5 text-xs text-ink-3">
                    <span className="num">{pillar.code}</span>
                    <span aria-hidden>·</span>
                    <span className="uppercase tracking-[0.08em]">{pillar.label}</span>
                  </div>
                  <h3 className="mt-24 text-lg font-medium tracking-[-0.015em] text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2">
                    {pillar.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.08} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2">
            {c.foundation.links.map((item) => (
              <Link
                key={item.href}
                href={lp(l, item.href)}
                className="inline-flex min-h-11 items-center gap-1.5 text-sm text-ink-2 transition-colors hover:text-ink"
              >
                <span>{item.label}</span>
                <Arrow className="size-3.5" />
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 3. Vision */}
      <section id="vision" aria-labelledby="vision-title" className="relative scroll-mt-20 overflow-hidden border-t border-line py-24 lg:py-36">
        <VisionBlueprintBg />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 start-0 w-[62%] bg-gradient-to-r from-canvas via-canvas/90 to-transparent rtl:bg-gradient-to-l"
        />
        <div
          aria-hidden
          className="on-dark pointer-events-none absolute inset-x-0 top-0 h-full"
          style={{
            background: "radial-gradient(50% 60% at 50% 0%, rgb(255 255 255 / 0.045), transparent)",
          }}
        />
        <div className="container-x relative z-10">
          <Reveal className="max-w-3xl">
            <p className="t-eyebrow">{c.vision.eyebrow}</p>
            <h2 id="vision-title" className="t-statement mt-4">
              {c.vision.title}
            </h2>
            <p className="mt-7 max-w-2xl whitespace-pre-line text-base leading-relaxed text-ink-2 sm:text-lg">
              {c.vision.body}
            </p>
            <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-medium text-ink">{c.vision.closing}</p>
              <Link
                href={lp(l, "/company#manifesto")}
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-ink-2"
              >
                {c.vision.manifestoCta}
                <Arrow className="size-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Final Section — Our Products (2 architectural tiers with business-category tags) */}
      <section id="products" aria-labelledby="products-title" className="scroll-mt-20 border-t border-line py-24 lg:py-32">
        <div className="container-x">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="t-eyebrow">{c.products.eyebrow}</p>
              <h2 id="products-title" className="t-statement mt-4">
                {c.products.title}
              </h2>
            </div>
            <Link
              href={lp(l, "/products")}
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink-2 transition-colors hover:text-ink"
            >
              {c.products.allCta}
              <Arrow className="size-3.5" />
            </Link>
          </Reveal>

          {/* Tier 01 — On-Site Operations (3-column grid) */}
          <div className="mt-12 border-t border-line pt-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div className="flex items-center gap-2">
                <span className="num text-xs text-ink-3">{c.products.tiers.onsite.code}</span>
                <span aria-hidden className="text-ink-3">·</span>
                <h3 className="t-eyebrow !text-ink">{c.products.tiers.onsite.title}</h3>
              </div>
              <p className="text-xs text-ink-3 sm:text-sm">{c.products.tiers.onsite.subtitle}</p>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {onsiteItems.map((item, i) => {
                const status = getProductStatus(item.slug);
                const statusLabel = resolveProductStatusLabel(d, status);
                return (
                  <Reveal key={item.slug} delay={i * 0.04}>
                    <Link
                      href={lp(l, `/products/${item.slug}`)}
                      className={`pcb-${item.slug} card group relative flex h-full min-h-[290px] flex-col overflow-hidden p-6 transition-colors hover:border-line-strong sm:p-7`}
                    >
                      <ProductCardBg slug={item.slug} layout="top" />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-card via-card/95 to-transparent"
                      />
                      <div className="relative z-10 flex h-full flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <ProductBlueprintMark slug={item.slug} size={44} />
                          <StatusPill status={status} label={statusLabel} />
                        </div>
                        <p className="t-eyebrow mt-20">{item.category}</p>
                        <h4 className="mt-1.5 text-lg font-medium tracking-[-0.01em] text-ink">
                          {item.name}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-ink-2">
                          {item.summary}
                        </p>
                        <div className="mt-auto flex items-center justify-between pt-6">
                          <span
                            aria-hidden="true"
                            className="h-0.5 w-7 rounded-full opacity-75 transition-all duration-300 group-hover:w-12 group-hover:opacity-100"
                            style={{ backgroundColor: "var(--pcb-accent)" }}
                          />
                          <Arrow className="size-4 text-ink-3 transition-all group-hover:translate-x-1 group-hover:text-ink rtl:group-hover:-translate-x-1" />
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Tier 02 — Connected Cloud & Customer Surfaces (2-column grid) */}
          <div className="mt-10 border-t border-line pt-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div className="flex items-center gap-2">
                <span className="num text-xs text-ink-3">{c.products.tiers.connected.code}</span>
                <span aria-hidden className="text-ink-3">·</span>
                <h3 className="t-eyebrow !text-ink">{c.products.tiers.connected.title}</h3>
              </div>
              <p className="text-xs text-ink-3 sm:text-sm">{c.products.tiers.connected.subtitle}</p>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {connectedItems.map((item, i) => {
                const status = getProductStatus(item.slug);
                const statusLabel = resolveProductStatusLabel(d, status);
                return (
                  <Reveal key={item.slug} delay={(onsiteItems.length + i) * 0.04}>
                    <Link
                      href={lp(l, `/products/${item.slug}`)}
                      className={`pcb-${item.slug} card group relative flex h-full min-h-[235px] flex-col overflow-hidden p-6 transition-colors hover:border-line-strong sm:p-7`}
                    >
                      <ProductCardBg slug={item.slug} layout="horizontal" />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 start-0 w-[68%] bg-gradient-to-r from-card via-card/88 to-transparent rtl:bg-gradient-to-l"
                      />
                      <div className="relative z-10 flex h-full flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <ProductBlueprintMark slug={item.slug} size={44} />
                          <StatusPill status={status} label={statusLabel} />
                        </div>
                        <p className="t-eyebrow mt-5">{item.category}</p>
                        <h4 className="mt-1.5 text-lg font-medium tracking-[-0.01em] text-ink">
                          {item.name}
                        </h4>
                        <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-ink-2">
                          {item.summary}
                        </p>
                        <div className="mt-auto flex items-center justify-between pt-6">
                          <span
                            aria-hidden="true"
                            className="h-0.5 w-7 rounded-full opacity-75 transition-all duration-300 group-hover:w-12 group-hover:opacity-100"
                            style={{ backgroundColor: "var(--pcb-accent)" }}
                          />
                          <Arrow className="size-4 text-ink-3 transition-all group-hover:translate-x-1 group-hover:text-ink rtl:group-hover:-translate-x-1" />
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal delay={0.08} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href={lp(l, "/products")} className="btn btn-primary btn-lg rounded-full">
              {c.products.allCta}
            </Link>
            <Link href={lp(l, "/demo")} className="btn btn-secondary btn-lg rounded-full">
              {c.products.demoCta}
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
