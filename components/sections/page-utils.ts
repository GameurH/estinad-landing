import { getDict } from "@/lib/i18n";
import { defaultLocale, isLocale, lp, type Locale } from "@/lib/i18n-config";

/** Resolves the locale, its dictionary and a locale-prefixed link helper for a page. */
export async function pageContext(params: Promise<{ locale: string }>) {
  const { locale } = await params;
  const l: Locale = isLocale(locale) ? locale : defaultLocale;
  return { l, d: getDict(l), L: (h: string) => lp(l, h) };
}
