"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Lockup } from "@/components/brand/Lockup";
import { ProductBlueprintMark } from "@/components/products/ProductBlueprintMark";
import { StatusPill } from "@/components/ui/StatusPill";
import { lp } from "@/lib/i18n-config";
import { RETAIL_TRIAL_HREF } from "@/lib/product-links";
import { LocaleSwitch } from "./LocaleSwitch";
import { MobileDrawer } from "./MobileDrawer";
import type { HeaderData } from "./types";

/** True on the Retail product page and its pricing page. */
export function useIsRetail(locale: string) {
  const pathname = usePathname() ?? "";
  return pathname === `/${locale}/products/retail` || pathname.startsWith(`/${locale}/products/retail/`);
}

/** Sticky glass header with the product popover, switches and the page's main call to action. */
export function Header({ data }: { data: HeaderData }) {
  const { locale } = data;
  const pathname = usePathname() ?? "";
  const isRetail = useIsRetail(locale);
  const [drawer, setDrawer] = useState(false);
  const [popover, setPopover] = useState(false);
  const popRef = useRef<HTMLLIElement>(null);
  const popId = useId();

  const cta = isRetail
    ? { label: data.cta.trial, href: lp(locale, RETAIL_TRIAL_HREF) }
    : { label: data.cta.demo, href: lp(locale, "/demo") };

  useEffect(() => {
    if (!popover) return;
    const onDown = (e: PointerEvent) => {
      if (popRef.current && !popRef.current.contains(e.target as Node)) setPopover(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPopover(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [popover]);

  const active = (href: string) => {
    const full = lp(locale, href);
    return pathname === full || pathname.startsWith(`${full}/`);
  };

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:shadow">
        {data.skip}
      </a>
      <header className={`glass sticky top-0 z-40 border-b border-line pt-[env(safe-area-inset-top)] ${isRetail ? "brand-retail" : ""}`}>
        <div className="container-x relative flex h-14 items-center gap-3 lg:h-16">
          <svg
            aria-hidden="true"
            viewBox="0 0 9 9"
            className="pointer-events-none absolute start-8 bottom-0 hidden size-2.5 -translate-x-1/2 translate-y-1/2 text-line-strong lg:block rtl:translate-x-1/2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <path d="M4.5 0v9M0 4.5h9" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 9 9"
            className="pointer-events-none absolute end-8 bottom-0 hidden size-2.5 translate-x-1/2 translate-y-1/2 text-line-strong lg:block rtl:-translate-x-1/2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <path d="M4.5 0v9M0 4.5h9" />
          </svg>
          <Link href={lp(locale, isRetail ? "/products/retail" : "/")} className="-ms-1 flex min-h-11 items-center rounded-md px-1" aria-label={isRetail ? "ESTINAD Retail" : "ESTINAD"}>
            <span className="lg:hidden"><Lockup product={isRetail ? "retail" : undefined} height={20} /></span>
            <span className="hidden lg:block"><Lockup product={isRetail ? "retail" : undefined} height={22} /></span>
          </Link>

          <nav aria-label={data.mainNav} className="ms-4 hidden h-full lg:block">
            <ul className="flex h-full items-center gap-1">
              {data.nav.map((item) =>
                item.kind === "products" ? (
                  <li key={item.kind} className="relative flex h-full items-center" ref={popRef}>
                    <button
                      type="button"
                      aria-expanded={popover}
                      aria-controls={popId}
                      onClick={() => setPopover((v) => !v)}
                      className={`relative inline-flex h-full items-center gap-1 px-3 text-[0.9375rem] transition-colors hover:text-ink ${active(item.href) ? "text-ink" : "text-ink-2"}`}
                    >
                      {item.label}
                      <svg viewBox="0 0 16 16" className={`size-3.5 transition-transform ${popover ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                        <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {active(item.href) ? (
                        <span aria-hidden="true" className="absolute inset-x-3 bottom-0 h-[1.5px] bg-ink" />
                      ) : null}
                    </button>
                    {popover ? (
                      <div id={popId} className="card absolute start-0 top-full mt-2 w-[min(92vw,560px)] overflow-hidden p-0">
                        <p className="border-b border-line bg-panel/60 px-4 py-2.5 text-xs text-ink-2">{data.productsIntro}</p>
                        <ul className="grid gap-1 p-2 sm:grid-cols-2">
                          {data.products.map((p) => (
                            <li key={p.slug}>
                              <Link
                                href={p.href.startsWith("http") ? p.href : lp(locale, p.href)}
                                onClick={() => setPopover(false)}
                                className="group flex min-h-11 items-start gap-3 rounded-lg p-3 transition-colors hover:bg-panel"
                              >
                                <ProductBlueprintMark slug={p.slug} size={36} />
                                <span className="min-w-0">
                                  <span className="flex flex-wrap items-center gap-2 font-medium text-ink">
                                    {p.name}
                                    <StatusPill status={p.status} label={p.statusLabel} />
                                  </span>
                                  <span className="mt-0.5 line-clamp-2 block text-sm text-ink-2">{p.oneLiner}</span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link href={lp(locale, data.productsAll.href)} onClick={() => setPopover(false)} className="flex min-h-11 items-center border-t border-line px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-panel">
                          {data.productsAll.label}
                        </Link>
                      </div>
                    ) : null}
                  </li>
                ) : (
                  <li key={item.kind} className="flex h-full items-center">
                    <Link
                      href={lp(locale, item.href)}
                      aria-current={active(item.href) ? "page" : undefined}
                      className="relative inline-flex h-full items-center px-3 text-[0.9375rem] text-ink-2 transition-colors hover:text-ink aria-[current=page]:text-ink"
                    >
                      {item.label}
                      {active(item.href) ? (
                        <span aria-hidden="true" className="absolute inset-x-3 bottom-0 h-[1.5px] bg-ink" />
                      ) : null}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="ms-auto flex items-center gap-2">
            <div className="hidden lg:block">
              <LocaleSwitch locale={locale} label={data.localeLabel} short={data.localeShort} />
            </div>
            <Link href={cta.href} className="btn btn-primary min-h-9 rounded-full px-4 text-sm lg:min-h-10">
              {cta.label}
            </Link>
            <button
              type="button"
              onClick={() => setDrawer(true)}
              aria-label={data.menuOpen}
              aria-expanded={drawer}
              aria-haspopup="dialog"
              className="-me-2 inline-flex size-11 items-center justify-center rounded-md text-ink hover:bg-panel lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M4 8h16M4 16h16" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <MobileDrawer open={drawer} onClose={() => setDrawer(false)} data={data} cta={cta} isRetail={isRetail} />
    </>
  );
}
