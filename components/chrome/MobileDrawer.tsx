"use client";

import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef } from "react";
import { Lockup } from "@/components/brand/Lockup";
import { ProductBlueprintMark } from "@/components/products/ProductBlueprintMark";
import { StatusPill } from "@/components/ui/StatusPill";
import { lp, localeMeta } from "@/lib/i18n-config";
import { RETAIL_TRIAL_HREF } from "@/lib/product-links";
import { LocaleSwitch } from "./LocaleSwitch";
import { ThemeSwitch } from "./ThemeSwitch";
import type { HeaderData } from "./types";

const FOCUSABLE = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';

/** Full-height glass menu for phones, with language, theme and the main actions in thumb reach. */
export function MobileDrawer({
  open,
  onClose,
  data,
  cta,
  isRetail,
}: {
  open: boolean;
  onClose: () => void;
  data: HeaderData;
  cta: { label: string; href: string };
  isRetail: boolean;
}) {
  const { locale } = data;
  const panelRef = useRef<HTMLDivElement>(null);
  const rtl = localeMeta[locale].dir === "rtl";

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const behind = ["main", "site-footer"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    behind.forEach((el) => el.setAttribute("inert", ""));
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      behind.forEach((el) => el.removeAttribute("inert"));
      root.style.overflow = prevOverflow;
      opener?.focus?.();
    };
  }, [open, onClose]);

  const explore = data.nav.filter((n) => n.kind !== "products");

  return (
    <AnimatePresence>
      {open ? (
        <m.div
          key="drawer"
          className="fixed inset-0 z-50 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <button type="button" tabIndex={-1} aria-hidden className="absolute inset-0 bg-black/30" onClick={onClose} />
          <m.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={data.mainNav}
            className={`glass absolute inset-y-0 end-0 flex h-dvh w-full max-w-[420px] flex-col border-s border-line shadow-2xl ${isRetail ? "brand-retail" : ""}`}
            initial={{ x: rtl ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: rtl ? "-100%" : "100%" }}
            transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="flex h-14 shrink-0 items-center justify-between px-4 pt-[env(safe-area-inset-top)] box-content">
              <Lockup product={isRetail ? "retail" : undefined} height={20} />
              <button
                type="button"
                data-autofocus
                onClick={onClose}
                aria-label={data.menuClose}
                className="-me-2 inline-flex size-11 items-center justify-center rounded-md text-ink hover:bg-panel"
              >
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-4 pb-6">
              <div className="flex items-center justify-between gap-2 py-2">
                <LocaleSwitch locale={locale} label={data.localeLabel} short={data.localeShort} full />
                <ThemeSwitch labels={data.theme} />
              </div>

              <p className="t-eyebrow mt-6 px-1">{data.productsLabel}</p>
              <ul className="mt-2 grid gap-1">
                {data.products.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={p.href.startsWith("http") ? p.href : lp(locale, p.href)}
                      onClick={onClose}
                      className="group flex min-h-14 items-center gap-3 rounded-xl px-2 py-2 transition-colors active:bg-panel"
                    >
                      <ProductBlueprintMark slug={p.slug} size={36} />
                      <span className="min-w-0 flex-1 font-medium text-ink">{p.name}</span>
                      <StatusPill status={p.status} label={p.statusLabel} />
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="t-eyebrow mt-6 px-1">{data.exploreLabel}</p>
              <ul className="mt-2 grid gap-1">
                {explore.map((n) => (
                  <li key={n.kind}>
                    <Link href={lp(locale, n.href)} onClick={onClose} className="flex min-h-14 flex-col justify-center rounded-xl px-2 py-2 transition-colors active:bg-panel">
                      <span className="font-medium text-ink">{n.label}</span>
                      {n.desc ? <span className="text-sm text-ink-2">{n.desc}</span> : null}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-6 px-1 text-xs text-ink-3">{data.trustLine}</p>
            </div>

            <div className="grid shrink-0 gap-2 border-t border-line px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <Link href={cta.href} onClick={onClose} className="btn btn-primary btn-lg w-full rounded-full">
                {cta.label}
              </Link>
              <Link
                href={lp(locale, isRetail ? "/demo" : RETAIL_TRIAL_HREF)}
                onClick={onClose}
                className="btn btn-secondary btn-lg w-full rounded-full"
              >
                {isRetail ? data.cta.demo : data.cta.trial}
              </Link>
            </div>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
