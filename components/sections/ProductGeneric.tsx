import Image from "next/image";
import Link from "next/link";
import { AppIcon, type AppIconSlug } from "@/components/brand/AppIcon";
import { Reveal } from "@/components/motion/Reveal";
import { StatusPill } from "@/components/ui/StatusPill";
import type { Dictionary } from "@/lib/dictionaries/types";
import { lp, type Locale, type ProductSlug, type ProductStatus } from "@/lib/i18n-config";
import { productMedia, productVisualSrc } from "@/lib/product-media";
import { Accordion } from "./Accordion";
import { CheckList } from "./Cards";
import { Section, SectionHeader } from "./Section";

type Item = Dictionary["products"]["items"][Exclude<ProductSlug, "retail">];
type RestaurantLanding = Dictionary["products"]["items"]["restaurant"]["landing"];

/** Framed product screenshot that keeps its own proportions. */
function Shot({ src, width, height, alt, eager = false }: { src: string; width: number; height: number; alt: string; eager?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[16px] bg-card shadow-[var(--shadow-media)] ring-1 ring-line">
      <Image src={src} alt={alt} width={width} height={height} loading={eager ? "eager" : "lazy"} sizes="(max-width: 1023px) 92vw, 1136px" className="h-auto w-full" />
    </div>
  );
}

/** Product page for every product except Retail, built from its dictionary entry. */
export function ProductGeneric({
  locale,
  slug,
  p,
  d,
  status,
  statusLabel,
  appUrl,
  restaurant,
}: {
  locale: Locale;
  slug: Exclude<ProductSlug, "retail">;
  p: Item;
  d: Dictionary;
  status: ProductStatus;
  statusLabel: string;
  appUrl?: string;
  restaurant?: RestaurantLanding;
}) {
  const c = d.common;
  const L = (h: string) => lp(locale, h);
  const media = productMedia[slug];
  const available = status === "available";
  const primary = appUrl
    ? { label: c.openMenuApp, href: appUrl, external: true }
    : available
      ? { label: c.requestDemoArrow, href: L("/demo"), external: false }
      : { label: c.requestDemoArrow, href: L("/demo"), external: false };
  const secondary = available ? { label: c.viewPricing, href: L(`/products/${slug}/pricing`) } : { label: c.exploreProductsArrow, href: L("/products") };

  return (
    <div data-force-light className={`brand-${slug}`}>
      <section className="border-b border-line">
        <div className="container-x pt-10 pb-14 lg:pt-20 lg:pb-20">
          <Reveal className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <AppIcon slug={slug as AppIconSlug} size={44} />
              <StatusPill status={status} label={restaurant?.badge ?? statusLabel} />
            </div>
            <h1 className="t-display mt-6">{p.byline}</h1>
            <p className="t-lead mt-5 max-w-2xl">{p.oneLiner}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row" data-hero-cta>
              {primary.external ? (
                <a href={primary.href} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg">{primary.label}</a>
              ) : (
                <Link href={primary.href} className="btn btn-primary btn-lg">{primary.label}</Link>
              )}
              <Link href={secondary.href} className="btn btn-secondary btn-lg">{secondary.label}</Link>
            </div>
            <p className="mt-8 max-w-2xl text-ink-2">{p.positioning}</p>
          </Reveal>
          {restaurant ? (
            <ul className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {restaurant.callouts.map((k) => (
                <li key={k.label} className="card p-4">
                  <p className="text-xs text-ink-3">{k.label}</p>
                  <p className="mt-1 font-medium text-ink">{k.value}</p>
                </li>
              ))}
            </ul>
          ) : null}
          {slug === "restaurant" ? (
            <Reveal delay={0.06} className="mt-10">
              <Shot src="/images/restaurant/hero.png" width={1536} height={1024} alt={`${p.name} — ${p.visualTitle}`} eager />
            </Reveal>
          ) : media?.hero ? (
            <Reveal delay={0.06} className="mt-10">
              <Shot src={productVisualSrc(media.hero, locale)} width={media.hero.width} height={media.hero.height} alt={`${p.name} — ${p.visualTitle}`} eager />
            </Reveal>
          ) : null}
        </div>
      </section>

      {restaurant ? (
        <Section labelledBy="built-title">
          <ul className="grid gap-3 md:grid-cols-3">
            {restaurant.pillars.map((pl) => (
              <li key={pl.title} className="card p-6">
                <h3 className="t-h3">{pl.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-ink-2">{pl.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            <div>
              <h2 id="built-title" className="t-h2">{restaurant.builtTitle}</h2>
              <p className="t-lead mt-4">{restaurant.builtBody}</p>
            </div>
            <CheckList items={restaurant.builtPoints} />
          </div>
          <div className="mt-16">
            <SectionHeader eyebrow={restaurant.expectEyebrow} title={restaurant.expectTitle} />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {restaurant.expectCards.map((x) => (
                <li key={x.title} className="card p-5">
                  <h3 className="font-medium text-ink">{x.title}</h3>
                  <p className="mt-2 text-sm text-ink-2">{x.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ) : null}

      <Section tone="panel" labelledBy="problem-title">
        <SectionHeader id="problem-title" eyebrow={p.problem.eyebrow} title={p.problem.title} intro={p.problem.body} />
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div>
            <p className="t-eyebrow">{p.icpTitle}</p>
            <h3 className="t-h3 mt-2">{p.icpHeader}</h3>
            <CheckList items={p.icp} className="mt-5" />
          </div>
          <div>
            <p className="t-eyebrow">{p.useCasesTitle}</p>
            <h3 className="t-h3 mt-2">{p.useCasesHeader}</h3>
            <CheckList items={p.useCases} className="mt-5" />
          </div>
        </div>
      </Section>

      <Section labelledBy="workflows-title">
        <SectionHeader id="workflows-title" eyebrow={p.workflowsEyebrow} title={p.workflowsTitle} intro={p.workflowsIntro} />
        <ul className="mt-10 grid gap-3 md:grid-cols-3">
          {p.workflows.map((w, i) => (
            <li key={w.title} className="card p-6">
              <span className="num text-xs text-accent">0{i + 1}</span>
              <h3 className="t-h3 mt-2">{w.title}</h3>
              <ol className="mt-4 grid gap-2">
                {w.steps.map((s, j) => (
                  <li key={j} className="flex gap-3 text-sm text-ink-2">
                    <span className="num text-xs text-ink-3">{String(j + 1).padStart(2, "0")}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ul>
      </Section>

      {!restaurant && media?.operational ? (
        <Section tone="panel" labelledBy="visual-title">
          <SectionHeader id="visual-title" eyebrow={p.visualEyebrow} title={p.visualTitle} />
          <figure className="mt-10">
            <Shot src={productVisualSrc(media.operational, locale)} width={media.operational.width} height={media.operational.height} alt={`${p.name} — ${p.localFirst.title}`} />
            <figcaption className="mt-3 text-xs text-ink-3">{p.visualCaption}</figcaption>
          </figure>
        </Section>
      ) : null}

      <Section labelledBy="local-title">
        <SectionHeader id="local-title" eyebrow={p.localFirst.eyebrow} title={p.localFirst.title} intro={p.localFirst.body} />
        <ul className="mt-8 grid gap-3 md:grid-cols-3">
          {p.localFirst.points.map((pt) => (
            <li key={pt} className="card p-5 text-[0.9375rem] text-ink-2">{pt}</li>
          ))}
        </ul>
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div>
            <p className="t-eyebrow">{p.deployEyebrow}</p>
            <h3 className="t-h3 mt-2">{p.deployTitle}</h3>
            <CheckList items={p.deployment} className="mt-5" />
          </div>
          <div>
            <p className="t-eyebrow">{p.integEyebrow}</p>
            <h3 className="t-h3 mt-2">{p.integTitle}</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {p.integrations.map((it) => (
                <li key={it} className="pill text-sm">{it}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {!restaurant ? (
        <Section tone="panel" labelledBy="features-title">
          <SectionHeader id="features-title" eyebrow={p.featuresEyebrow} title={p.featuresTitle} />
          <ul className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {p.featureClusters.map((cl) => (
              <li key={cl.title} className="card p-6">
                <h3 className="font-semibold text-ink">{cl.title}</h3>
                <p className="mt-2 text-sm text-ink-2">{cl.description}</p>
                <CheckList items={cl.points} className="mt-4" />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section labelledBy="works-title">
        <SectionHeader id="works-title" eyebrow={p.worksWith.eyebrow} title={p.worksWith.title} />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {p.worksWith.items.map((it) => {
            const normalizedHref = it.href
              .replace(/^\/platform(?:\/.*)?$/, "/architecture")
              .replace(/^\/products\/components(?:\/.*)?$/, "/architecture")
              .replace(/^\/hardware\/catalog$/, "/hardware")
              .replace(/^\/services(?:\/.*)?$/, "/enterprise")
              .replace(/^\/company\/contact$/, "/company");
            return (
              <li key={it.href}>
                <Link href={L(normalizedHref)} className="card flex h-full flex-col p-5 transition-colors hover:border-line-strong">
                  <span className="font-medium text-ink">{it.name}</span>
                  <span className="mt-1 text-sm text-ink-2">{it.role}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="panel">
        <SectionHeader eyebrow={p.multiLocation.eyebrow} title={p.multiLocation.title} intro={p.multiLocation.body} />
      </Section>

      <Section labelledBy="impl-title">
        <SectionHeader id="impl-title" eyebrow={p.implementation.eyebrow} title={p.implementation.title} />
        <ol className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-5">
          {p.implementation.steps.map((s, i) => (
            <li key={s.t} className="card p-5">
              <span className="num text-xs text-ink-3">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-medium text-ink">{s.t}</h3>
              <p className="mt-1 text-sm text-ink-2">{s.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="panel">
        <span className="pill">{p.proof.label}</span>
        <div className="mt-4">
          <SectionHeader eyebrow={p.proof.eyebrow} title={p.proof.title} intro={p.proof.body} />
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeader id="faq-title" eyebrow={p.faqEyebrow} title={p.faqTitle} />
          <Accordion items={p.faq} />
        </div>
      </Section>

      <section className="section-y border-t border-line">
        <div className="container-x flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="t-h2 max-w-2xl">{restaurant?.interestTitle ?? p.ctaTitle}</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            {primary.external ? (
              <a href={primary.href} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg">{primary.label}</a>
            ) : (
              <Link href={primary.href} className="btn btn-primary btn-lg">{primary.label}</Link>
            )}
            <Link href={L("/products")} className="btn btn-secondary btn-lg">{c.exploreProductsArrow}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
