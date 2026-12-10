import type { ProductSlug } from "@/lib/i18n-config";

/**
 * Products that run as standalone web apps. Linked from the product page hero
 * so a visitor can open the live product, not just read about it.
 */
export const productAppUrls: Partial<Record<ProductSlug, string>> = {
  menu: "https://menu.estinad.com",
};

export function productAppUrl(slug: ProductSlug): string | undefined {
  return productAppUrls[slug];
}

/** Where every Retail trial button leads until a dedicated trial page exists. */
export const RETAIL_TRIAL_HREF = "/demo?product=retail";
