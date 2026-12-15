"use client";

import { usePathname } from "next/navigation";
import { locales, localeMeta, type Locale } from "@/lib/i18n-config";

/** Swaps the locale segment of a path. */
function swap(pathname: string, to: Locale) {
  const parts = pathname.split("/");
  if (parts[1] && (locales as readonly string[]).includes(parts[1])) parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join("/") || `/${to}`;
}

/** Language switch that keeps the current page, query string and anchor. */
export function LocaleSwitch({
  locale,
  label,
  short,
  full = false,
}: {
  locale: Locale;
  label: string;
  short: Record<Locale, string>;
  full?: boolean;
}) {
  const pathname = usePathname() ?? `/${locale}`;
  return (
    <nav aria-label={label} className="inline-flex items-center rounded-full border border-line bg-canvas/80 p-0.5">
      {locales.map((l) => {
        const href = swap(pathname, l);
        const current = l === locale;
        return (
          <a
            key={l}
            href={href}
            hrefLang={l}
            lang={localeMeta[l].htmlLang}
            aria-current={current ? "true" : undefined}
            aria-label={localeMeta[l].label}
            onClick={(e) => {
              if (current) return;
              e.preventDefault();
              document.cookie = `estinad_locale=${l}; Path=/; Max-Age=31536000; SameSite=Lax`;
              window.location.assign(href + window.location.search + window.location.hash);
            }}
            className={`inline-flex items-center justify-center rounded-full font-medium text-ink-2 transition-colors hover:text-ink aria-[current=true]:bg-card aria-[current=true]:text-ink aria-[current=true]:shadow-xs ${
              full ? "min-h-11 flex-1 px-3 text-sm" : "h-8 min-w-8 px-2.5 text-xs"
            } ${l === "ar" ? "font-ar" : "num"}`}
          >
            {full ? localeMeta[l].label : short[l]}
          </a>
        );
      })}
    </nav>
  );
}
