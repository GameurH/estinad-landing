import Link from "next/link";
import { Lockup } from "@/components/brand/Lockup";
import { StatusPill } from "@/components/ui/StatusPill";
import type { Dictionary } from "@/lib/dictionaries/types";
import { siteV3 } from "@/lib/dictionaries/site-v3";
import { lp, type Locale } from "@/lib/i18n-config";
import { footerProductsNav, legalNav } from "@/lib/nav";
import { FooterBlueprintBg } from "./FooterBlueprintBg";
import { LocaleSwitch } from "./LocaleSwitch";
import { ThemeSwitch } from "./ThemeSwitch";

function href(locale: Locale, h: string) {
  return h.startsWith("http") || h.startsWith("mailto:") ? h : lp(locale, h);
}

/** Site footer: lean 3-column sitemap, product status, legal links, and language switch. */
export function Footer({ locale, d }: { locale: Locale; d: Dictionary }) {
  const f = siteV3[locale].footer;
  const cols: { title: string; links: { label: string; href: string }[] }[] = [
    { title: f.cols.platform, links: f.platformLinks },
    { title: f.cols.company, links: f.companyLinks },
  ];
  const year = new Date().getFullYear();

  return (
    <footer id="site-footer" className="relative overflow-hidden border-t border-line bg-panel pb-[env(safe-area-inset-bottom)]">
      <FooterBlueprintBg />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 start-0 w-[68%] bg-gradient-to-r from-panel via-panel/92 to-transparent rtl:bg-gradient-to-l"
      />
      <div className="container-x relative z-10 py-14 lg:py-20">
        <svg
          aria-hidden="true"
          viewBox="0 0 9 9"
          className="pointer-events-none absolute start-8 top-2 hidden size-2.5 -translate-x-1/2 text-line-strong lg:block rtl:translate-x-1/2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path d="M4.5 0v9M0 4.5h9" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 9 9"
          className="pointer-events-none absolute end-8 top-2 hidden size-2.5 translate-x-1/2 text-line-strong lg:block rtl:-translate-x-1/2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path d="M4.5 0v9M0 4.5h9" />
        </svg>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1.8fr]">
          <div className="max-w-sm">
            <Lockup height={22} />
            <p className="mt-4 text-sm text-ink-2">{f.tagline}</p>
            <p className="mt-3 text-sm text-ink-3">{f.builtLine}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <LocaleSwitch locale={locale} label={d.ui.locale.label} short={d.ui.locale.short} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-3">
            <div>
              <h2 className="t-eyebrow">{f.cols.products}</h2>
              <ul className="mt-3 grid gap-1">
                {footerProductsNav(d).map((p) => (
                  <li key={p.label}>
                    <Link href={href(locale, p.href)} className="flex min-h-11 flex-wrap items-center gap-x-2 text-sm text-ink-2 transition-colors hover:text-ink">
                      {p.label}
                      {p.status !== "available" ? <StatusPill status={p.status} label={p.statusLabel} className="text-[0.6875rem]" /> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {cols.map((c) => (
              <div key={c.title}>
                <h2 className="t-eyebrow">{c.title}</h2>
                <ul className="mt-3 grid gap-1">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={href(locale, l.href)} className="flex min-h-11 items-center text-sm text-ink-2 transition-colors hover:text-ink">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-sm text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5">
            {legalNav(d).map((l) => (
              <Link key={l.href} href={lp(locale, l.href)} className="inline-flex min-h-11 items-center hover:text-ink">
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex min-h-11 items-center">
              © <span className="num mx-1">{year}</span> ESTINAD. {f.rights}
            </span>
            <ThemeSwitch labels={d.ui.theme} />
          </div>
        </div>
      </div>
    </footer>
  );
}
