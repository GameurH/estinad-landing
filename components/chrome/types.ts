import type { Locale, ProductStatus } from "@/lib/i18n-config";
import type { AppIconSlug } from "@/components/brand/AppIcon";

export type ChromeLink = { label: string; href: string; desc?: string };

export type ChromeProduct = {
  slug: AppIconSlug;
  name: string;
  oneLiner: string;
  status: ProductStatus;
  statusLabel: string;
  href: string;
};

/** Everything the header and drawer need, resolved on the server for one locale. */
export type HeaderData = {
  locale: Locale;
  skip: string;
  menuOpen: string;
  menuClose: string;
  mainNav: string;
  localeLabel: string;
  localeShort: Record<Locale, string>;
  theme: { label: string; system: string; light: string; dark: string };
  nav: { label: string; href: string; kind: string; desc?: string }[];
  products: ChromeProduct[];
  productsLabel: string;
  productsAll: ChromeLink;
  productsIntro: string;
  exploreLabel: string;
  cta: { quote: string; trial: string; demo: string };
  trustLine: string;
};
