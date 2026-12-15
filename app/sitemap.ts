import type { MetadataRoute } from "next";
import { locales, defaultLocale, pricingProductSlugs } from "@/lib/i18n-config";
import { listedProductSlugs } from "@/lib/products";

const base = "https://estinad.com";

const staticRoutes: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "", priority: 1.0, freq: "weekly" },
  { path: "/products", priority: 0.9, freq: "weekly" },
  { path: "/products/retail/trial", priority: 0.95, freq: "weekly" },
  { path: "/architecture", priority: 0.85, freq: "monthly" },
  { path: "/hardware", priority: 0.75, freq: "monthly" },
  { path: "/hardware/quote", priority: 0.65, freq: "monthly" },
  { path: "/hardware/compatibility", priority: 0.65, freq: "monthly" },
  { path: "/partners", priority: 0.8, freq: "monthly" },
  { path: "/enterprise", priority: 0.75, freq: "monthly" },
  { path: "/demo", priority: 0.8, freq: "monthly" },
  { path: "/company", priority: 0.65, freq: "monthly" },
  { path: "/legal/privacy", priority: 0.3, freq: "yearly" },
  { path: "/legal/terms", priority: 0.3, freq: "yearly" },
];

type Entry = MetadataRoute.Sitemap[number];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: Entry[] = [];

  const add = (path: string, priority: number, changeFrequency: Entry["changeFrequency"]) => {
    for (const locale of locales) {
      const isDefault = locale === defaultLocale;
      const languages: Record<string, string> = Object.fromEntries(
        locales.map((l) => [l, `${base}/${l}${path === "" ? "" : path}`]),
      );
      languages["x-default"] = `${base}/${defaultLocale}${path === "" ? "" : path}`;

      entries.push({
        url: `${base}/${locale}${path === "" ? "" : path}`,
        lastModified: now,
        changeFrequency,
        priority: path === "" ? (isDefault ? 1 : 0.9) : priority,
        alternates: { languages },
      });
    }
  };

  for (const r of staticRoutes) {
    add(r.path, r.priority, r.freq);
  }

  listedProductSlugs().forEach((s) => {
    const priority = s === "retail" ? 0.95 : 0.75;
    add(`/products/${s}`, priority, "weekly");
  });

  pricingProductSlugs.forEach((s) => add(`/products/${s}/pricing`, 0.85, "monthly"));

  return entries;
}
