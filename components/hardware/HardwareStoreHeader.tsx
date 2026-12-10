"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Dictionary } from "@/lib/dictionaries/types";
import type { Locale } from "@/lib/i18n-config";
import { lp } from "@/lib/i18n-config";

/**
 * Fixed secondary chrome under the site header for Equipment & Setup pages.
 * Quote-only flow (no cart/checkout): directs buyers to compatibility check or kit quote.
 */
export function HardwareStoreHeader({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary;
}) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const L = (h: string) => lp(locale, h);
  const h = dictionary.hardware.storeChrome;

  useEffect(() => {
    setMounted(true);
  }, []);

  const links = [
    { href: "/hardware", label: h.overview },
    { href: "/hardware/catalog", label: h.catalog },
    { href: "/hardware/compatibility", label: dictionary.hardware.compatibility.cta },
  ] as const;

  const bar = (
    <div className="hardware-store-bar fixed start-0 end-0 h-12 border-b border-line bg-bg/95 backdrop-blur-md supports-[backdrop-filter]:bg-bg/85">
      <div className="shell flex h-full items-center justify-between gap-2 sm:gap-3">
        <div className="relative min-w-0 flex-1">
          <div className="flex items-center gap-0.5 min-w-0 overflow-x-auto pe-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <span className="hidden sm:inline font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted pe-3 border-e border-line me-1.5 shrink-0">
              {h.eyebrow}
            </span>
            {links.map((link) => {
              const full = L(link.href);
              const active =
                pathname === full ||
                (link.href !== "/hardware" &&
                  pathname.startsWith(`${full}/`)) ||
                (link.href === "/hardware" && pathname === full);
              return (
                <Link
                  key={link.href}
                  href={full}
                  className={`shrink-0 inline-flex items-center min-h-9 h-9 px-3 rounded-full text-sm transition-colors ${
                    active
                      ? "bg-ink text-bg"
                      : "text-ink-secondary hover:text-ink hover:bg-surface"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <div
            className="pointer-events-none absolute inset-y-0 end-0 w-8 bg-gradient-to-l from-bg to-transparent"
            aria-hidden
          />
        </div>

        <Link
          href={L("/hardware/quote")}
          className="relative shrink-0 inline-flex items-center gap-2 min-h-9 h-9 px-3.5 rounded-full bg-ink text-bg text-sm font-medium hover:bg-ink/85 transition-colors"
        >
          <span>{h.quote}</span>
        </Link>
      </div>
    </div>
  );

  return (
    <>
      <div className="hardware-store-spacer" aria-hidden />
      {mounted ? createPortal(bar, document.body) : bar}
    </>
  );
}
