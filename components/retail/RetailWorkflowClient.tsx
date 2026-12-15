"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { StageCrosshairs } from "./DatumCrosshairs";

export type WorkflowStage = { id: string; navLabel: string; title: string; body: string };

/** Five workflow steps: swipe cards with following pills on phones, a numbered strip over one screen on desktop. */
export function RetailWorkflowClient({
  stages,
  mobileVisuals,
  desktopVisuals,
  navLabel,
  stepLabel,
  ofLabel,
}: {
  stages: WorkflowStage[];
  mobileVisuals: React.ReactNode[];
  desktopVisuals: React.ReactNode[];
  navLabel: string;
  stepLabel: string;
  ofLabel: string;
}) {
  const [active, setActive] = useState(0);
  const [tab, setTab] = useState(0);
  const trackRef = useRef<HTMLOListElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(cards.indexOf(e.target as HTMLElement));
        }
      },
      { root: track, threshold: 0.6 },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const pill = pillsRef.current?.children[active] as HTMLElement | undefined;
    pill?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "auto" });
  }, [active]);

  useEffect(() => {
    const hash = window.location.hash.replace("#step-", "");
    const i = stages.findIndex((s) => s.id === hash);
    if (i < 0) return;
    const t = window.setTimeout(() => {
      setTab(i);
      if (window.matchMedia("(min-width: 1024px)").matches) {
        document.getElementById("workflow")?.scrollIntoView();
      }
    }, 0);
    return () => window.clearTimeout(t);
  }, [stages]);

  const goTo = useCallback((i: number) => {
    const card = trackRef.current?.children[i] as HTMLElement | undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    card?.scrollIntoView({ block: "nearest", inline: "start", behavior: reduce ? "auto" : "smooth" });
  }, []);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % stages.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + stages.length) % stages.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = stages.length - 1;
    else return;
    e.preventDefault();
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <div className="lg:hidden">
        <div className="glass sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-20 -mx-4 border-b border-line px-4 py-2 sm:-mx-6 sm:px-6">
          <div ref={pillsRef} role="group" aria-label={navLabel} className="flex gap-1.5 overflow-x-auto [scrollbar-width:none]">
            {stages.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-current={active === i ? "step" : undefined}
                aria-controls={`step-${s.id}`}
                onClick={() => goTo(i)}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-card px-3.5 text-sm text-ink-2 transition-colors aria-[current=step]:border-transparent aria-[current=step]:bg-accent aria-[current=step]:text-on-accent"
              >
                <span className="num text-xs opacity-70">{String(i + 1).padStart(2, "0")}</span>
                {s.navLabel}
              </button>
            ))}
          </div>
        </div>
        <ol ref={trackRef} className="snap-track -mx-4 mt-5 pb-2 sm:-mx-6" style={{ gridAutoColumns: "min(88%, 380px)" }}>
          {stages.map((s, i) => (
            <li key={s.id} id={`step-${s.id}`} aria-labelledby={`step-${s.id}-title`} className="flex flex-col">
              {mobileVisuals[i]}
              <p className="num mt-4 text-xs text-ink-3">
                {stepLabel} {i + 1} {ofLabel} {stages.length}
              </p>
              <h3 id={`step-${s.id}-title`} className="t-h3 mt-1">{s.title}</h3>
              <p className="mt-2 text-[0.9375rem] text-ink-2">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="hidden lg:block">
        <div role="tablist" aria-orientation="horizontal" aria-label={navLabel} className="grid grid-cols-5 border-y border-line">
          {stages.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${s.id}`}
              aria-selected={tab === i}
              aria-controls={`panel-${s.id}`}
              tabIndex={tab === i ? 0 : -1}
              onClick={() => setTab(i)}
              onKeyDown={(e) => onTabKey(e, i)}
              className="group relative flex items-center gap-3 border-s border-line px-5 py-5 text-start transition-colors first:border-s-0 hover:bg-panel aria-selected:bg-panel"
            >
              <span aria-hidden className="absolute inset-x-0 -bottom-px h-[1.5px] bg-accent opacity-0 transition-opacity group-aria-selected:opacity-100" />
              <span className="num text-xs text-ink-3 group-aria-selected:text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-sm font-medium text-ink-2 group-aria-selected:text-ink">{s.navLabel}</span>
              {i < stages.length - 1 ? <span aria-hidden className="ms-auto text-ink-3 rtl:-scale-x-100">→</span> : null}
            </button>
          ))}
        </div>
        <div className="stage relative mt-6 grid rounded-[22px] border border-line p-6 xl:p-10">
          <StageCrosshairs />
          {stages.map((s, i) => (
            <div
              key={s.id}
              role="tabpanel"
              id={`panel-${s.id}`}
              aria-labelledby={`tab-${s.id}`}
              hidden={false}
              inert={tab !== i}
              aria-hidden={tab !== i}
              className={`[grid-area:1/1] transition-opacity duration-200 ease-[cubic-bezier(.2,.8,.2,1)] ${tab === i ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <div className="mx-auto max-w-5xl">{desktopVisuals[i]}</div>
              <p className="mx-auto mt-6 max-w-2xl text-center text-[0.9375rem] text-ink-3">
                <span className="font-medium text-ink">{s.title}.</span> {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
