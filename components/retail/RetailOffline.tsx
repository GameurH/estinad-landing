"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { RetailLandingCopy } from "@/lib/dictionaries/retail-landing/en";
import { SectionCrosshairs } from "./DatumCrosshairs";
import { ShopFloorPlan, type FloorLayout, type Pulse } from "./ShopFloorPlan";
import { Presence, ServerTag, type ChipKey, type Who } from "./ShopFloorPeople";
import { TwoTone } from "./TwoTone";

type Copy = RetailLandingCopy["offline"];

type Beat = {
  ms: number;
  pulses?: Pulse[];
  active?: Who[];
  chips?: Partial<Record<Who | "server", ChipKey>>;
  steps?: number[];
};

/** Two tills selling at once, then a delivery at the stockroom, each reaching the store server and the people who need it. */
const BEATS: Beat[] = [
  { ms: 1400 },
  { ms: 1500, pulses: [{ link: "till1" }, { link: "till2" }], active: ["cashier", "cashier2"], chips: { cashier: "salePaid", cashier2: "salePaid" }, steps: [0] },
  { ms: 1400, pulses: [{ link: "stock", out: true }, { link: "phone", out: true }], chips: { cashier: "salePaid", cashier2: "salePaid", server: "saleRecorded" }, steps: [3] },
  { ms: 2800, active: ["stock", "manager"], chips: { server: "saleRecorded", stock: "stockDown", manager: "revenue" }, steps: [1, 2] },
  { ms: 900 },
  { ms: 1500, pulses: [{ link: "stock" }], active: ["stock"], chips: { stock: "received" }, steps: [1] },
  { ms: 1400, pulses: [{ link: "till1", out: true }, { link: "till2", out: true }], chips: { stock: "received", server: "stockRecorded" }, steps: [3] },
  { ms: 2800, active: ["cashier", "cashier2"], chips: { server: "stockRecorded", cashier: "readyToSell", cashier2: "readyToSell" }, steps: [0] },
];

/** The frame shown when motion is reduced: the sale has reached everyone. */
const STILL = 3;

const MOTION = "(prefers-reduced-motion: reduce)";
function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia(MOTION);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function prefersReduced() {
  return window.matchMedia(MOTION).matches;
}

/** Plays the loop while the section is on screen, or holds one frame when motion is reduced. */
function useBeat(ref: React.RefObject<HTMLElement | null>) {
  const [beat, setBeat] = useState(0);
  const [running, setRunning] = useState(false);
  const reduced = useSyncExternalStore(subscribeMotion, prefersReduced, () => false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const io = new IntersectionObserver(([e]) => setRunning(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, reduced]);

  useEffect(() => {
    if (!running || reduced) return;
    const t = window.setTimeout(() => setBeat((b) => (b + 1) % BEATS.length), BEATS[beat].ms);
    return () => window.clearTimeout(t);
  }, [running, reduced, beat]);

  return reduced ? STILL : beat;
}

type Spots = Record<Who | "server", { start: string; top: string }>;

/** Where each person and the store server stand on each plan, as a share of its width and height. */
const SPOTS: Record<FloorLayout, Spots> = {
  wide: {
    stock: { start: "17%", top: "30%" },
    cashier: { start: "10.5%", top: "71%" },
    cashier2: { start: "27.5%", top: "71%" },
    manager: { start: "80%", top: "78.5%" },
    server: { start: "77%", top: "31.5%" },
  },
  tall: {
    stock: { start: "4%", top: "19%" },
    server: { start: "57%", top: "19.5%" },
    manager: { start: "47%", top: "61.5%" },
    cashier: { start: "3%", top: "86%" },
    cashier2: { start: "41%", top: "86%" },
  },
};

const PEOPLE: Who[] = ["cashier", "cashier2", "stock", "manager"];

/** The store plan with each person and the store server placed over it. */
function Stage({ copy, b, layout }: { copy: Copy; b: Beat; layout: FloorLayout }) {
  const spots = SPOTS[layout];
  const narrow = layout === "tall";
  return (
    <>
      <ShopFloorPlan pulses={b.pulses ?? []} layout={layout} />
      <div className={`absolute inset-0 leading-[1.3] ${narrow ? "text-[clamp(10px,2.9cqw,12px)]" : "text-[clamp(10px,1.25cqw,15px)]"}`}>
        {PEOPLE.map((w) => (
          <div key={w} className="absolute" style={{ insetInlineStart: spots[w].start, top: spots[w].top }}>
            <Presence copy={copy} who={w} active={b.active?.includes(w) ?? false} chip={b.chips?.[w]} narrow={narrow} />
          </div>
        ))}
        <div className="absolute" style={{ insetInlineStart: spots.server.start, top: spots.server.top }}>
          <ServerTag copy={copy} chip={b.chips?.server} narrow={narrow} />
        </div>
      </div>
    </>
  );
}

/** The two stories of the loop as a compact switch, each part filling as it plays. */
function Chapters({ copy, beat, stretch = false }: { copy: Copy; beat: number; stretch?: boolean }) {
  const per = BEATS.length / copy.chapters.length;
  return (
    <div className={`gap-1 rounded-full border border-line bg-white p-1 ${stretch ? "flex" : "inline-flex"}`} aria-hidden="true">
      {copy.chapters.map((label, i) => {
        const done = Math.min(Math.max((beat - i * per + 1) / per, 0), 1);
        const current = beat >= i * per && beat < (i + 1) * per;
        return (
          <div key={label} className={`relative overflow-hidden rounded-full px-3.5 py-1.5 ${stretch ? "min-w-0 flex-1 text-center" : ""}`}>
            <span
              className="absolute inset-y-0 start-0 rounded-full bg-[#4353b8]/10 transition-[width] duration-700 ease-out"
              style={{ width: `${(current ? done : 0) * 100}%` }}
            />
            <span className={`relative flex items-center justify-center gap-2 text-xs font-medium transition-colors duration-300 ${current ? "text-[#4353b8]" : "text-ink-3"}`}>
              <span className="tabular-nums opacity-70">{String(i + 1).padStart(2, "0")}</span>
              <span className="truncate">{label}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** Who each step is about, matching the people on the floor. */
const STEP_WHO: (Who[] | "server")[] = [["cashier", "cashier2"], ["stock"], ["manager"], "server"];

/** The initial badges for a step, ringed in cobalt while that step plays. */
function StepBadges({ copy, i, on }: { copy: Copy; i: number; on: boolean }) {
  const ring = on ? "border-[#4353b8] text-[#4353b8] shadow-[0_0_0_3px_rgb(67_83_184/0.14)]" : "border-[#d4d4d8] text-[#3f3f46]";
  const base = `grid size-8 place-items-center rounded-full border bg-white text-xs font-semibold transition-all duration-300 ${ring}`;
  const who = STEP_WHO[i];
  if (who === "server") {
    return (
      <span className={base}>
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="2" width="10" height="12" rx="1.5" />
          <path d="M5.5 5.5h5M5.5 8h5" />
          <circle cx="8" cy="11.2" r="0.6" fill="#10b981" stroke="none" />
        </svg>
      </span>
    );
  }
  return (
    <span className="flex -space-x-2 rtl:space-x-reverse">
      {who.map((w) => (
        <span key={w} className={base}>
          {copy.people[w].initial}
        </span>
      ))}
    </span>
  );
}

/** One role under the plan: who it is, what they do, and whether it is playing now. */
function StepCard({ copy, i, on }: { copy: Copy; i: number; on: boolean }) {
  const st = copy.steps[i];
  return (
    <div
      className={`h-full rounded-2xl border p-4 transition-all duration-500 lg:p-5 ${
        on ? "border-[#4353b8]/30 bg-white shadow-[0_8px_24px_-12px_rgb(67_83_184/0.35)]" : "border-transparent bg-transparent"
      }`}
    >
      <StepBadges copy={copy} i={i} on={on} />
      <p className={`mt-3 text-sm font-semibold transition-colors duration-300 ${on ? "text-ink" : "text-ink-2"}`}>{st.who}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-3">{st.body}</p>
    </div>
  );
}

/** Several tills, the stock tablet and the manager's phone working through one store server. */
export function RetailOffline({ copy }: { copy: Copy }) {
  const ref = useRef<HTMLElement>(null);
  const beat = useBeat(ref);
  const b = BEATS[beat];

  return (
    <section ref={ref} className="home-gap relative border-t border-line" aria-labelledby="offline-title">
      <SectionCrosshairs />
      <div className="container-wide">
        <div className="max-w-3xl">
          <TwoTone id="offline-title" strong={copy.title} rest={copy.titleRest} />
          <p className="t-lead mt-5">{copy.body}</p>
        </div>

        <figure className="mt-8 md:mt-10">
          <div className="overflow-hidden rounded-[20px] border border-line bg-card shadow-[var(--shadow-card)]" aria-hidden="true">
            {/* Wide screens: the landscape store. */}
            <div className="relative hidden aspect-[16/9] [container-type:inline-size] md:block">
              <Stage copy={copy} b={b} layout="wide" />
            </div>

            {/* Phones: a portrait store sized for one hand, then the same four roles as on wide screens. */}
            <div className="md:hidden">
              <div className="relative mx-auto aspect-[400/540] w-full max-w-[460px] [container-type:inline-size]">
                <Stage copy={copy} b={b} layout="tall" />
              </div>
              <div className="border-t border-line bg-canvas/60 px-3 pb-3 pt-3">
                <Chapters copy={copy} beat={beat} stretch />
                <div className="mt-3 grid gap-2">
                  {copy.steps.map((st, i) => (
                    <StepCard key={st.who} copy={copy} i={i} on={b.steps?.includes(i) ?? false} />
                  ))}
                </div>
              </div>
            </div>

            {/* Wide screens: the story switch and the four roles, lit in step with the plan. */}
            <div className="hidden border-t border-line bg-canvas/60 px-5 pb-5 pt-4 md:block lg:px-6">
              <Chapters copy={copy} beat={beat} />
              <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
                {copy.steps.map((st, i) => (
                  <StepCard key={st.who} copy={copy} i={i} on={b.steps?.includes(i) ?? false} />
                ))}
              </div>
            </div>
          </div>

          <ol className="sr-only">
            {copy.steps.map((st) => (
              <li key={st.who}>
                {st.who}: {st.body}
              </li>
            ))}
          </ol>
          <figcaption className="mt-4 flex max-w-4xl gap-2 text-xs leading-relaxed text-ink-3">
            <svg viewBox="0 0 16 16" className="mt-px size-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <circle cx="8" cy="8" r="6.3" />
              <path d="M8 7.2v3.6M8 5.1v.1" strokeLinecap="round" />
            </svg>
            <span>{copy.caption}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
