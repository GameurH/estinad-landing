"use client";

import { useEffect, useState } from "react";
import type { HomeV4Copy } from "@/lib/dictionaries/home-v4";

type Copy = HomeV4Copy["relay"];

/** A line between two nodes, with packets moving one way while it is live. */
function Wire({ live }: { live: boolean }) {
  return (
    <div aria-hidden className="relative hidden h-px flex-1 md:block">
      <div className={`absolute inset-0 ${live ? "bg-[#3a3a40]" : "border-t border-dashed border-[#3a3a40]"}`} />
      {live
        ? [0, 1, 2].map((i) => (
            <span
              key={i}
              className="absolute top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-ink shadow-[0_0_10px_rgb(255_255_255/0.6)]"
              style={{ animation: `travel 1.8s linear ${i * 0.6}s infinite` }}
            />
          ))
        : null}
    </div>
  );
}

function Node({ title, note, count, countLabel, dim = false, strong = false }: { title: string; note: string; count: number; countLabel: string; dim?: boolean; strong?: boolean }) {
  return (
    <div className={`w-full rounded-xl border bg-card p-5 transition-opacity md:w-[260px] ${strong ? "border-[#3a3a40]" : "border-line"} ${dim ? "opacity-45" : ""}`}>
      <p className="font-medium text-ink">{title}</p>
      <p className="mt-1 min-h-10 text-sm text-ink-3">{note}</p>
      <p className="num mt-5 text-3xl font-medium text-ink">{count}</p>
      <p className="mt-1 text-xs text-ink-3">{countLabel}</p>
    </div>
  );
}

/** Interactive proof: cut the internet, keep selling, and watch the queue catch up when it returns. */
export function RelayDemo({ copy }: { copy: Copy }) {
  const [online, setOnline] = useState(true);
  const [saved, setSaved] = useState(1284);
  const [waiting, setWaiting] = useState(0);
  const [synced, setSynced] = useState(1284);

  useEffect(() => {
    if (!online || waiting === 0) return;
    const t = setTimeout(() => {
      setWaiting((w) => w - 1);
      setSynced((s) => s + 1);
    }, 180);
    return () => clearTimeout(t);
  }, [online, waiting]);

  const ring = () => {
    setSaved((n) => n + 1);
    if (online && waiting === 0) setSynced((n) => n + 1);
    else setWaiting((n) => n + 1);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          role="switch"
          aria-checked={online}
          onClick={() => setOnline((v) => !v)}
          className="inline-flex min-h-11 items-center gap-3 rounded-full border border-line bg-card ps-2 pe-4 text-sm"
        >
          <span aria-hidden className={`relative h-6 w-10 rounded-full transition-colors ${online ? "bg-emerald-500" : "bg-[#3a3a40]"}`}>
            <span className={`absolute start-0.5 top-0.5 size-5 rounded-full bg-white transition-transform ${online ? "translate-x-4 rtl:-translate-x-4" : ""}`} />
          </span>
          <span className="font-medium text-ink">{copy.switchLabel}</span>
          <span className={online ? "text-emerald-400" : "text-red-400"}>{online ? copy.online : copy.offline}</span>
        </button>
        <button type="button" onClick={ring} className="btn btn-primary">
          {copy.ring}
        </button>
      </div>

      <div className="mt-8 flex flex-col items-stretch gap-3 md:flex-row md:items-center md:gap-0">
        <Node title={copy.counter} note={copy.counterNote} count={saved} countLabel={copy.saved} />
        <Wire live />
        <Node title={copy.server} note={copy.serverNote} count={waiting} countLabel={copy.waiting} strong />
        <Wire live={online} />
        <Node title={copy.central} note={copy.centralNote} count={synced} countLabel={copy.synced} dim={!online} />
      </div>
    </div>
  );
}
