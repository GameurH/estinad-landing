import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata, Viewport } from "next";
import { StickyCta } from "@/components/chrome/StickyCta";
import { SectionCrosshairs } from "@/components/retail/DatumCrosshairs";
import { RetailBlueprintBg } from "@/components/retail/RetailBlueprintBg";
import { RetailDay } from "@/components/retail/RetailDay";
import { RetailHero } from "@/components/retail/RetailHero";
import { FeaturePair } from "@/components/retail/FeaturePair";
import { RetailCash } from "@/components/retail/RetailCash";
import { RetailFrag } from "@/components/retail/RetailFrag";
import { RetailVisual } from "@/components/retail/RetailVisual";
import { RetailOffline } from "@/components/retail/RetailOffline";
import { RetailPricingCard } from "@/components/retail/RetailPricingCard";
import { RetailStart } from "@/components/retail/RetailStart";
import { RetailWorkflow } from "@/components/retail/RetailWorkflow";
import { Accordion } from "@/components/sections/Accordion";
import { ProductGeneric } from "@/components/sections/ProductGeneric";
import { JsonLd } from "@/components/ui/JsonLd";
import { getDict } from "@/lib/i18n";
import { retailLinear } from "@/lib/dictionaries/retail-linear";
import { siteV3 } from "@/lib/dictionaries/site-v3";
import { defaultLocale, isLocale, isProductListed, lp, productStatus, type Locale } from "@/lib/i18n-config";
import { isProductSlug, listedProductSlugs } from "@/lib/products";
import { productAppUrl, RETAIL_TRIAL_HREF } from "@/lib/product-links";
import { absoluteUrl, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return listedProductSlugs().map((slug) => ({ slug }));
}

export const viewport: Viewport = {
  themeColor: "#f9f9fa",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const l: Locale = isLocale(locale) ? locale : defaultLocale;
  const d = getDict(l);
  if (!isProductSlug(slug) || !isProductListed(slug)) return {};
  const p = d.products.items[slug];
  const statusLabel = d.products.index.statuses[productStatus[slug]];
  return pageMeta(l, `/products/${slug}`, {
    title: `${p.name} · ${statusLabel}`,
    description: p.oneLiner,
  });
}

export default async function ProductRoute({ params }: Props) {
  const { locale, slug } = await params;
  const l: Locale = isLocale(locale) ? locale : defaultLocale;
  const d = getDict(l);
  if (!isProductSlug(slug) || !isProductListed(slug)) notFound();

  const p = d.products.items[slug];
  const status = productStatus[slug];
  const statusLabel = d.products.index.statuses[status];
  const app = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: p.name,
    applicationCategory: "BusinessApplication",
    operatingSystem:
      slug === "retail" || slug === "restaurant"
        ? "Windows 10, Windows 11"
        : slug === "distribution"
          ? "Windows 10, Windows 11, Android"
          : "Web",
    description: p.oneLiner,
    url: absoluteUrl(l, `/products/${slug}`),
    brand: { "@type": "Organization", name: "ESTINAD" },
    ...(status !== "available" ? { releaseNotes: `${statusLabel} — not available for purchase or deployment yet.` } : {}),
  };

  if (slug !== "retail") {
    return (
      <>
        <JsonLd data={app} />
        <ProductGeneric
          locale={l}
          slug={slug}
          p={d.products.items[slug]}
          d={d}
          status={status}
          statusLabel={statusLabel}
          appUrl={productAppUrl(slug)}
          restaurant={slug === "restaurant" ? d.products.items.restaurant.landing : undefined}
        />
      </>
    );
  }

  const r = d.products.items.retail.landing;
  const rp = siteV3[l].retailPricing;
  const trialHref = lp(l, RETAIL_TRIAL_HREF);
  const pricingHref = lp(l, "/products/retail/pricing");
  const x = retailLinear[l];
  const half = "(min-width: 1024px) 640px, 92vw";
  const faqItems = [...r.faq.items.filter((_, idx) => idx !== 4), rp.faqs[0], rp.faqs[1]];
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div data-force-light className="brand-retail overflow-x-clip">
      <JsonLd data={app} />
      <JsonLd data={faqLd} />
      <RetailHero
        copy={r.hero}
        facts={r.facts}
        stage={<RetailVisual asset="till" locale={l} alt={r.hero.tillAlt} format="desktop" eager bare hint={{ desktopPx: 1400 }} />}
        overlay={<RetailFrag name="attention" locale={l} alt={x.attentionAlt} sizes="340px" eager />}
        exploreHref="#workflow"
        demoHref={lp(l, "/demo")}
      />
      <RetailWorkflow locale={l} copy={r.features} alts={d.ui.workflow.alts} stepLabel={d.ui.workflow.step} ofLabel={d.ui.workflow.of} />
      <RetailOffline copy={r.offline} />
      <FeaturePair
        id="stock-title"
        strong={x.stock.strong}
        rest={x.stock.rest}
        panels={[
          { ...x.stock.levels, visual: <RetailFrag name="levels" locale={l} alt={x.stock.levels.alt} sizes={half} fallback={<RetailVisual asset="stock" locale={l} alt={x.stock.levels.alt} format="desktop" hint={{ desktopPx: 640 }} />} /> },
          { ...x.stock.receive, visual: <RetailFrag name="receive" locale={l} alt={x.stock.receive.alt} sizes={half} fallback={<RetailVisual asset="receive" locale={l} alt={x.stock.receive.alt} format="desktop" hint={{ desktopPx: 640 }} />} /> },
        ]}
      />
      <FeaturePair
        id="today-title"
        strong={x.day.strong}
        rest={x.day.rest}
        panels={[
          { ...x.day.kpis, visual: <RetailFrag name="kpis" locale={l} alt={x.day.kpis.alt} sizes={half} fallback={<RetailVisual asset="understand" locale={l} alt={x.day.kpis.alt} format="desktop" hint={{ desktopPx: 640 }} />} /> },
          { ...x.day.chart, visual: <RetailFrag name="chart" locale={l} alt={x.day.chart.alt} sizes={half} fallback={<RetailVisual asset="understand" locale={l} alt={x.day.chart.alt} format="desktop" hint={{ desktopPx: 640 }} />} /> },
        ]}
      />
      <RetailCash copy={r.pillars} locale={l} />
      <RetailDay copy={r.day} />
      <RetailStart copy={r.start} cta={{ label: siteV3[l].nav.startTrial, href: trialHref, note: r.hero.requirements }} />
      <section className="home-gap relative border-t border-line" aria-labelledby="pricing-title">
        <SectionCrosshairs />
        <div className="container-wide">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="pricing-title" className="t-split mx-auto">{rp.title}</h2>
            <p className="t-lead mx-auto mt-5 max-w-2xl">{rp.body}</p>
          </div>
          <div className="mt-12">
            <RetailPricingCard copy={rp} trialHref={trialHref} quoteHref={lp(l, "/demo")} detailsHref={pricingHref} />
          </div>
        </div>
      </section>
      <section id="faq" className="home-gap relative border-t border-line" aria-labelledby="faq-title">
        <SectionCrosshairs />
        <div className="container-wide grid gap-10 lg:grid-cols-12">
          <h2 id="faq-title" className="t-split lg:col-span-5">{r.faq.title}</h2>
          <div className="lg:col-span-7">
            <Accordion items={faqItems} />
          </div>
        </div>
      </section>
      <section className="relative border-t border-line py-14" aria-labelledby="equipment-title">
        <SectionCrosshairs />
        <div className="container-wide grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <h2 id="equipment-title" className="t-h3">{r.final.equipmentTitle}</h2>
            <p className="mt-2 text-ink-3">{r.final.equipmentBody}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <a href={lp(l, "/hardware/compatibility")} className="btn btn-secondary rounded-full">{r.final.equipmentCta}</a>
            <a href={lp(l, "/hardware/quote")} className="btn btn-secondary rounded-full">{r.final.kitCta}</a>
          </div>
        </div>
      </section>
      <section aria-labelledby="retail-final-title" className="home-gap relative overflow-hidden border-t border-line">
        <SectionCrosshairs />
        <RetailBlueprintBg variant="closing" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(62%_75%_at_50%_50%,var(--canvas)_35%,transparent_100%)] opacity-90"
        />
        <div className="container-wide relative z-10 text-center">
          <h2 id="retail-final-title" className="t-hero mx-auto max-w-4xl">{r.final.title}</h2>
          <p className="t-lead mx-auto mt-5 max-w-xl">{r.final.body}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={trialHref} className="btn btn-primary btn-lg rounded-full">{r.final.primaryCta}</Link>
            <Link href={lp(l, "/demo")} className="btn btn-secondary btn-lg rounded-full">{r.final.secondaryCta}</Link>
          </div>
        </div>
      </section>
      <StickyCta label={siteV3[l].nav.startTrial} href={trialHref} secondary={{ label: siteV3[l].nav.pricing, href: pricingHref }} />
    </div>
  );
}
