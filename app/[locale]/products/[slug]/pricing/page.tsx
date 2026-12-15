import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { StickyCta } from "@/components/chrome/StickyCta";
import { RetailPricingCard } from "@/components/retail/RetailPricingCard";
import { Accordion } from "@/components/sections/Accordion";
import { Section } from "@/components/sections/Section";
import { JsonLd } from "@/components/ui/JsonLd";
import { getDict } from "@/lib/i18n";
import { siteV3 } from "@/lib/dictionaries/site-v3";
import { defaultLocale, isLocale, lp, pricingProductSlugs, type Locale } from "@/lib/i18n-config";
import { hasPricingPage, isProductSlug } from "@/lib/products";
import { RETAIL_TRIAL_HREF } from "@/lib/product-links";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return pricingProductSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const l: Locale = isLocale(locale) ? locale : defaultLocale;
  if (!isProductSlug(slug) || !hasPricingPage(slug)) return {};
  const rp = siteV3[l].retailPricing;
  return pageMeta(l, `/products/${slug}/pricing`, {
    title: rp.eyebrow,
    description: rp.body,
  });
}

export default async function ProductPricing({ params }: Props) {
  const { locale, slug } = await params;
  const l: Locale = isLocale(locale) ? locale : defaultLocale;
  const d = getDict(l);
  if (!isProductSlug(slug) || !hasPricingPage(slug)) notFound();

  const rp = siteV3[l].retailPricing;
  const trialHref = lp(l, RETAIL_TRIAL_HREF);
  const quoteHref = lp(l, "/demo");

  return (
    <div data-force-light className="brand-retail">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: rp.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <section className="border-b border-line">
        <div className="container-x pt-10 pb-14 text-center lg:pt-20">
          <p className="t-eyebrow">
            <Link href={lp(l, "/products/retail")} className="hover:text-ink">
              {d.products.items.retail.name}
            </Link>{" "}
            · {siteV3[l].nav.pricing}
          </p>
          <h1 className="t-display mx-auto mt-4 max-w-4xl">{rp.title}</h1>
          <p className="t-lead mx-auto mt-5 max-w-2xl">{rp.body}</p>
          <div className="mt-10 text-start" data-hero-cta>
            <RetailPricingCard copy={rp} trialHref={trialHref} quoteHref={quoteHref} />
          </div>
        </div>
      </section>

      <Section tone="panel" labelledBy="pfaq-title">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="t-eyebrow">{rp.eyebrow}</p>
            <h2 id="pfaq-title" className="t-h2 mt-3">{rp.faqTitle}</h2>
          </div>
          <Accordion items={rp.faqs} />
        </div>
      </Section>

      <StickyCta label={siteV3[l].nav.startTrial} href={trialHref} />
    </div>
  );
}
