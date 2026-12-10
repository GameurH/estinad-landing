import type { Locale, ProductSlug } from "@/lib/i18n-config";

export type ProductVisualAsset = {
  src: string;
  width: number;
  height: number;
  byLocale?: Partial<Record<Locale, string>>;
};

export function productVisualSrc(
  asset: ProductVisualAsset,
  locale: Locale,
): string {
  return asset.byLocale?.[locale] ?? asset.src;
}

/** Public ESTINAD product visuals — real captures where available, keyed per locale. */
export const productMedia: Partial<
  Record<
    ProductSlug,
    {
      icon: string;
      featured?: string;
      hero?: ProductVisualAsset;
      operational?: ProductVisualAsset;
      workflow?: Partial<Record<string, ProductVisualAsset>>;
    }
  >
> = {
  retail: {
    featured: "/images/retail/ui-en.png",
    icon: "/images/products/retail-image.png",
    hero: {
      src: "/images/retail/ui-en.png",
      width: 1497,
      height: 988,
      byLocale: {
        en: "/images/retail/ui-en.png",
        fr: "/images/retail/ui-fr.png",
        ar: "/images/retail/ui-ar.png",
      },
    },
    operational: {
      src: "/images/retail/stock-en.png",
      width: 1514,
      height: 999,
      byLocale: {
        en: "/images/retail/stock-en.png",
        fr: "/images/retail/stock-fr.png",
        ar: "/images/retail/stock-ar.png",
      },
    },
    workflow: Object.fromEntries(
      ["purchase", "receive", "stock", "sell", "understand"].map((stage) => [
        stage,
        {
          src: `/images/retail/steps/${stage}-en.png`,
          width: 1497,
          height: 988,
          byLocale: {
            en: `/images/retail/steps/${stage}-en.png`,
            fr: `/images/retail/steps/${stage}-fr.png`,
            ar: `/images/retail/steps/${stage}-ar.png`,
          },
        },
      ]),
    ),
  },
  restaurant: {
    icon: "/images/products/restaurant-icon.png",
  },
  distribution: {
    icon: "/images/products/distribution-icon.png",
    hero: {
      src: "/images/distribution/hero-en.png",
      width: 948,
      height: 574,
      byLocale: {
        en: "/images/distribution/hero-en.png",
        fr: "/images/distribution/hero-fr.png",
        ar: "/images/distribution/hero-ar.png",
      },
    },
    operational: {
      src: "/images/distribution/operational.png",
      width: 1344,
      height: 756,
    },
  },
  central: {
    icon: "/images/products/central-icon.png",
  },
  menu: {
    icon: "/images/products/menu-icon.png",
  },
};

/** Public portfolio grid order under the flagship ESTINAD Retail card (Brand Guide §1). */
export const portfolioGridOrder: ProductSlug[] = [
  "restaurant",
  "distribution",
  "central",
  "menu",
];
