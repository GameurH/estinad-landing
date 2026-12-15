import type { Metadata } from "next";
import {
  ProductCategoryCatalog,
  type CatalogProductDetail,
} from "@/components/products/ProductCategoryCatalog";
import { PageHero } from "@/components/sections/PageHero";
import { pageContext } from "@/components/sections/page-utils";
import { productsCatalog } from "@/lib/dictionaries/products-catalog";
import { productStatus, type ProductSlug } from "@/lib/i18n-config";
import { resolveProductStatusLabel } from "@/lib/product-status";
import { listedProductSlugs } from "@/lib/products";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { l, d } = await pageContext(params);
  return pageMeta(l, "/products", { title: d.products.index.title, description: d.products.index.description });
}

export default async function ProductsPage({ params }: Props) {
  const { l, d, L } = await pageContext(params);
  const idx = d.products.index;
  const catalog = productsCatalog[l];

  const productsBySlug = Object.fromEntries(
    listedProductSlugs().map((slug) => {
      const status = productStatus[slug];
      const detail: CatalogProductDetail = {
        slug,
        name: d.products.items[slug].name,
        body: idx.cardDescriptions[slug],
        status,
        statusLabel: resolveProductStatusLabel(d, status),
        href: L(`/products/${slug}`),
        cta: idx.viewProduct,
      };
      return [slug, detail];
    }),
  ) as Record<ProductSlug, CatalogProductDetail>;

  return (
    <>
      <PageHero eyebrow={idx.eyebrow} title={idx.title} lead={idx.description}>
        <nav aria-label={catalog.navLabel} className="mt-8 flex flex-wrap gap-2">
          {catalog.categories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-card/80 px-3.5 py-2 text-xs font-medium text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
            >
              <span className="num text-ink-3">{cat.code}</span>
              <span>{cat.title}</span>
            </a>
          ))}
        </nav>
      </PageHero>

      <ProductCategoryCatalog
        catalog={catalog}
        productsBySlug={productsBySlug}
        demoHref={L("/demo")}
        architectureHref={L("/architecture")}
      />
    </>
  );
}
