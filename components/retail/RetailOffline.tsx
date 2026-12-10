"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { KuficPattern } from "@/components/retail/KuficPattern";
import { RetailTitle } from "@/components/retail/RetailKit";
import type { Locale } from "@/lib/i18n-config";
import type { RetailLandingCopy } from "@/lib/dictionaries/retail-landing/en";

type Props = {
  locale: Locale;
  copy: RetailLandingCopy["offline"];
};

type Sale = { id: number; item: string; price: number };

/** Unit prices of the items shown on the real till capture. */
const PRICES = [130, 640, 450, 45, 40, 110, 180, 85];
const LEDGER_SIZE = 48;

/** One scripted run: three sales online, the line drops, four sales wait, the line comes back. */
const SCRIPT: Array<"sale" | "cut" | "restore"> = [
  "sale", "sale", "sale", "cut", "sale", "sale", "sale", "sale", "restore",
];

function formatDa(locale: Locale, value: number) {
  const n = value.toLocaleString(locale === "fr" ? "fr-FR" : "en-US");
  return locale === "ar" ? `${n} د.ج` : `${n} DA`;
}

/** Interactive diagram showing the till keep selling through the shop's own server while the internet is cut. */
export function RetailOffline({ locale, copy }: Props) {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLElement>(null);
  const inView = useInView(rootRef, { amount: 0.45 });

  const [sales, setSales] = useState<Sale[]>([]);
  const [online, setOnline] = useState(true);
  const [pending, setPending] = useState(0);
  const [pulse, setPulse] = useState(0);
  const [scripted, setScripted] = useState(true);
  const counter = useRef(0);
  const step = useRef(0);

  const ringUp = useCallback(
    (isOnline: boolean) => {
      const n = counter.current++;
      const idx = n % copy.items.length;
      setSales((prev) => [...prev, { id: n, item: copy.items[idx], price: PRICES[idx] }].slice(-LEDGER_SIZE));
      setPulse(n + 1);
      if (!isOnline) setPending((p) => p + 1);
    },
    [copy.items],
  );

  const setConnection = useCallback((next: boolean) => {
    setOnline(next);
    if (next) setPending(0);
  }, []);

  useEffect(() => {
    if (!scripted || reduce || !inView || step.current >= SCRIPT.length) return;
    const timer = window.setTimeout(() => {
      const action = SCRIPT[step.current++];
      if (action === "sale") ringUp(online);
      else setConnection(action === "restore");
      if (step.current >= SCRIPT.length) setScripted(false);
    }, step.current === 0 ? 600 : 1300);
    return () => window.clearTimeout(timer);
  }, [scripted, reduce, inView, online, sales.length, ringUp, setConnection]);

  const onToggle = () => {
    setScripted(false);
    setConnection(!online);
  };

  const onRingUp = () => {
    setScripted(false);
    ringUp(online);
  };

  const recorded = sales.length ? sales[sales.length - 1].id + 1 : 0;
  const total = sales.reduce((sum, s) => sum + s.price, 0);
  const recent = sales.slice(-4).reverse();

  return (
    <section
      ref={rootRef}
      aria-labelledby="retail-offline-title"
      className="relative overflow-hidden bg-inv-bg text-inv-fg"
    >
      <KuficPattern id="kufic-offline" tile={96} className="kufic-fade-center text-white/[0.06]" />

      <div className="relative shell-wide py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <RetailTitle id="retail-offline-title" title={copy.title} intro={copy.body} tone="inverse" />

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={online}
              onClick={onToggle}
              className="inline-flex h-11 items-center gap-3 rounded-full border border-inv-line-strong px-2 pe-4 text-sm text-inv-fg transition-colors hover:border-inv-fg-dim focus-visible:outline-white"
            >
              <span
                aria-hidden
                className={`relative h-6 w-11 rounded-full transition-colors ${online ? "bg-emerald-500" : "bg-white/15"}`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-[inset-inline-start] duration-200 ${
                    online ? "start-6" : "start-1"
                  }`}
                />
              </span>
              <span>
                {copy.switchLabel}:{" "}
                <span className={online ? "text-inv-fg" : "text-amber-400"}>{online ? copy.online : copy.offline}</span>
              </span>
            </button>

            <button
              type="button"
              onClick={onRingUp}
              className="inline-flex h-11 items-center rounded-full bg-brand-on-dark px-5 text-sm font-medium text-[#0a0a0b] transition-opacity hover:opacity-90 focus-visible:outline-white"
            >
              {copy.ringUp}
            </button>
          </div>
        </div>

        <div className="mt-14 grid items-stretch gap-0 lg:grid-cols-[minmax(0,0.9fr)_5rem_minmax(0,1.25fr)_5rem_minmax(0,0.9fr)]">
          {/* Till */}
          <Node title={copy.counter} note={copy.counterNote}>
            <p className="text-xs text-inv-muted">{copy.lastSale}</p>
            <ul className="mt-3 flex min-h-[9.5rem] flex-col gap-2" aria-live="polite">
              {recent.map((sale, i) => (
                <li
                  key={sale.id}
                  className={`flex items-baseline justify-between gap-3 text-sm ${i === 0 ? "text-inv-fg" : "text-inv-fg-dim"}`}
                >
                  <span className="truncate">{sale.item}</span>
                  <span className="font-mono">{formatDa(locale, sale.price)}</span>
                </li>
              ))}
            </ul>
          </Node>

          <Wire label={copy.linkLan} live pulse={pulse} reduce={!!reduce} />

          {/* Shop server */}
          <Node title={copy.server} note={copy.serverNote} emphasis>
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-xs text-inv-muted">{copy.recorded}</p>
              <p className="font-mono text-sm text-inv-fg-dim">{formatDa(locale, total)}</p>
            </div>
            <p className="mt-1 font-mono text-4xl font-medium tracking-tight text-inv-fg">{recorded}</p>
            <div className="mt-4 grid grid-cols-12 gap-1" aria-hidden>
              {Array.from({ length: LEDGER_SIZE }, (_, i) => {
                const sale = sales[i];
                const waiting = sale && i >= sales.length - pending;
                return (
                  <span
                    key={sale ? `s${sale.id}` : `e${i}`}
                    className={`aspect-square ${
                      sale
                        ? `${waiting ? "bg-amber-500/85" : "bg-brand-on-dark"} ${reduce ? "" : "ledger-cell-in"}`
                        : "border border-white/10"
                    }`}
                  />
                );
              })}
            </div>
          </Node>

          <Wire label={copy.linkInternet} live={online} pulse={online ? pulse : 0} reduce={!!reduce} />

          {/* Cloud copy */}
          <Node title={copy.cloud} note={copy.cloudNote} dimmed={!online}>
            <p className="text-xs text-inv-muted">{pending > 0 ? copy.waiting : copy.synced}</p>
            <p
              className={`mt-1 font-mono text-4xl font-medium tracking-tight ${
                pending > 0 ? "text-amber-400" : "text-inv-fg"
              }`}
            >
              {pending > 0 ? pending : "✓"}
            </p>
          </Node>
        </div>

        <p className="mt-8 text-sm text-inv-muted">{copy.caption}</p>
      </div>
    </section>
  );
}

function Node({
  title,
  note,
  emphasis,
  dimmed,
  children,
}: {
  title: string;
  note: string;
  emphasis?: boolean;
  dimmed?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative border p-5 transition-opacity duration-300 md:p-6 ${
        emphasis ? "border-brand-on-dark/60 bg-white/[0.05]" : "border-inv-line bg-white/[0.02]"
      } ${dimmed ? "opacity-60" : "opacity-100"}`}
    >
      <p className="font-medium tracking-tight text-inv-fg">{title}</p>
      <p className="mt-1 text-sm text-inv-muted">{note}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

/** Connection between two nodes: solid when live, broken when cut, with a square travelling on each sale. */
function Wire({ label, live, pulse, reduce }: { label: string; live: boolean; pulse: number; reduce: boolean }) {
  return (
    <div className="relative flex min-h-16 items-center justify-center lg:min-h-0" aria-hidden>
      {/* Vertical on phones, horizontal on wide screens */}
      <span
        className={`absolute inset-y-0 start-1/2 w-px lg:inset-x-0 lg:inset-y-auto lg:top-1/2 lg:h-px lg:w-auto ${
          live ? "bg-white/35" : "bg-transparent border-s border-dashed border-amber-500/70 lg:border-s-0 lg:border-t"
        }`}
      />
      {!live ? (
        <span className="relative bg-inv-bg px-1.5 font-mono text-sm text-amber-400">×</span>
      ) : null}
      {live && pulse > 0 && !reduce ? (
        <span key={pulse} className="absolute inset-0">
          <span className="absolute start-1/2 h-1.5 w-1.5 -translate-x-1/2 rtl:translate-x-1/2 bg-brand-on-dark [animation:ledger-pulse-down_700ms_ease-out_both] lg:hidden" />
          <span className="absolute top-1/2 hidden h-1.5 w-1.5 -translate-y-1/2 bg-brand-on-dark [animation:ledger-pulse_700ms_ease-out_both] lg:block" />
        </span>
      ) : null}
      <span className="relative mt-auto mb-1 text-[0.7rem] text-inv-muted lg:absolute lg:top-[calc(50%+0.5rem)] lg:mb-0 lg:mt-0 text-center">
        {label}
      </span>
    </div>
  );
}
