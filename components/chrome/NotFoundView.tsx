"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mark } from "@/components/brand/Mark";
import { defaultLocale, isLocale, lp, type Locale } from "@/lib/i18n-config";

type Copy = { code: string; title: string; body: string; cta1: string; cta2: string };

/** Not-found message in the language of the address the visitor tried. */
export function NotFoundView({ copy }: { copy: Record<Locale, Copy> }) {
  const seg = (usePathname() ?? "").split("/")[1] ?? "";
  const l: Locale = isLocale(seg) ? seg : defaultLocale;
  const n = copy[l];
  return (
    <section className="container-x flex min-h-[60dvh] flex-col items-center justify-center py-24 text-center">
      <Mark className="size-12 text-ink" />
      <p className="num mt-8 text-sm text-ink-3">{n.code}</p>
      <h1 className="t-h2 mt-3 max-w-xl">{n.title}</h1>
      <p className="t-lead mt-4 max-w-md">{n.body}</p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link href={lp(l, "/")} className="btn btn-primary btn-lg">{n.cta1}</Link>
        <Link href={lp(l, "/products")} className="btn btn-secondary btn-lg">{n.cta2}</Link>
      </div>
    </section>
  );
}
