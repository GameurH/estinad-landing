import type { ProductSlug } from "@/lib/i18n-config";

/** 3D product visuals — keep filenames stable; swap files to refresh art. */
export const productMedia: Partial<Record<ProductSlug, { icon: string; featured?: string }>> = {
  retail: {
    featured: "/images/products/retail-image.png",
    icon: "/images/products/retail-image.png",
  },
  distribution: {
    icon: "/images/products/distribution-icon.png",
  },
  restaurant: {
    icon: "/images/products/restaurant-icon.png",
  },
  menu: {
    icon: "/images/products/menu-icon.png",
  },
  inventory: {
    icon: "/images/products/inventory-icon.png",
  },
  invoices: {
    icon: "/images/products/invoices-icon.png",
  },
  workforce: {
    icon: "/images/products/workforce-icon.png",
  },
  clinic: {
    icon: "/images/products/clinic-icon.png",
  },
  central: {
    icon: "/images/products/central-icon.png",
  },
};
// ESTINAD Menu has no 3D art yet; its card renders with the line icon only.

/** Showcase grid order under the featured Retail card. */
export const portfolioGridOrder: ProductSlug[] = [
  "distribution",
  "restaurant",
  "menu",
  "inventory",
  "central",
  "invoices",
];