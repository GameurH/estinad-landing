"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n-config";
import { money, type HomeV4Copy } from "@/lib/dictionaries/home-v4";
import { Chip, WindowFrame } from "./WindowFrame";

type Ui = HomeV4Copy["retail"]["ui"];

/** A working miniature of the Retail till: tap a product to add it to the order. */
export function RetailPanel({ ui, locale, currency }: { ui: Ui; locale: Locale; currency: string }) {
  const [order, setOrder] = useState<Record<number, number>>({ 0: 1, 1: 1, 2: 1, 3: 3, 4: 2 });
  const add = (i: number) => setOrder((o) => ({ ...o, [i]: (o[i] ?? 0) + 1 }));
  const lines = Object.entries(order).map(([i, qty]) => ({ item: ui.items[Number(i)], qty }));
  const total = lines.reduce((sum, l) => sum + l.item.price * l.qty, 0);

  return (
    <WindowFrame
      app="retail"
      title="ESTINAD Retail"
      status={
        <>
          <Chip tone="success">
            <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
            {ui.online}
          </Chip>
          <span className="hidden text-xs text-ink-3 sm:inline">{ui.cashier}</span>
        </>
      }
    >
      <div className="grid sm:grid-cols-[1fr_230px] lg:grid-cols-[1fr_260px]">
        <div className="min-w-0 p-3 sm:p-4">
          <div className="flex h-9 items-center gap-2 rounded-lg border border-line bg-[#141416] px-3 text-xs text-ink-3">
            <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <circle cx="7" cy="7" r="4.5" />
              <path d="m10.5 10.5 3 3" strokeLinecap="round" />
            </svg>
            {ui.search}
          </div>
          <div className="mt-3 flex gap-1.5 overflow-hidden">
            {ui.chips.map((c, i) => (
              <span key={c} className={`shrink-0 rounded-md px-2.5 py-1 text-xs ${i === 0 ? "bg-[#4353b8] text-white" : "bg-[#161618] text-ink-2"}`}>
                {c}
              </span>
            ))}
          </div>
          <ul className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-4">
            {ui.items.map((item, i) => {
              const out = item.flag === "out";
              return (
                <li key={item.name} className={i >= 6 ? "hidden md:block" : ""}>
                  <button
                    type="button"
                    disabled={out}
                    onClick={() => add(i)}
                    className={`flex h-[92px] w-full flex-col justify-between rounded-lg border p-2.5 text-start transition-colors ${
                      out
                        ? "cursor-not-allowed border-red-500/30 bg-red-500/[0.04] opacity-70"
                        : item.flag === "low"
                          ? "border-amber-400/30 bg-[#161618] hover:border-amber-400/60"
                          : "border-[#26262a] bg-[#161618] hover:border-[#3a3a40]"
                    }`}
                  >
                    <span className="flex flex-col items-start gap-1">
                      {item.flag ? <Chip tone={out ? "error" : "warning"}>{out ? ui.out : ui.low}</Chip> : null}
                      <span className="line-clamp-2 text-xs font-medium text-ink">{item.name}</span>
                    </span>
                    <span className="flex w-full items-center justify-between">
                      <span className="num text-xs text-ink-2">{money(locale, item.price, currency)}</span>
                      {!out ? (
                        <span aria-hidden className="grid size-5 place-items-center rounded bg-[#4353b8] text-xs leading-none text-white">+</span>
                      ) : null}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <aside className="flex flex-col border-t border-line p-3 sm:border-s sm:border-t-0 sm:p-4">
          <p className="text-xs font-medium text-ink">{ui.order}</p>
          <ul className="mt-3 grid gap-2.5">
            {lines.map((l) => (
              <li key={l.item.name} className="flex items-start justify-between gap-2 text-xs">
                <span className="min-w-0">
                  <span className="line-clamp-1 text-ink">{l.item.name}</span>
                  <span className="num text-ink-3">× {l.qty}</span>
                </span>
                <span className="num shrink-0 text-ink-2">{money(locale, l.item.price * l.qty, currency)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-5">
            <div className="flex items-baseline justify-between border-t border-line pt-3">
              <span className="text-xs text-ink-2">{ui.total}</span>
              <span className="num text-lg font-medium text-ink" aria-live="polite">{money(locale, total, currency)}</span>
            </div>
            <div className="mt-3 grid grid-cols-[auto_1fr] gap-2">
              <span className="rounded-md border border-line px-3 py-2 text-xs text-ink-2">{ui.hold}</span>
              <span className="num rounded-md bg-[#4353b8] px-3 py-2 text-center text-xs font-medium text-white">
                {ui.pay} {money(locale, total, currency)}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </WindowFrame>
  );
}
