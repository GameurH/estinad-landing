import { useId } from "react";

export type FloorLink = "till1" | "till2" | "stock" | "phone";
export type Pulse = { link: FloorLink; out?: boolean };
export type FloorLayout = "wide" | "tall";

type Plan = {
  w: number;
  h: number;
  links: Record<FloorLink, string>;
  junctions: Array<[number, number]>;
  Body: () => React.ReactElement;
};

const thin = { vectorEffect: "non-scaling-stroke" as const, fill: "none" };
const device = { stroke: "#71717a", strokeWidth: 1.25, fill: "#ffffff", vectorEffect: "non-scaling-stroke" as const };
const skeleton = "#e4e4e7";

/** A screen outline with a few grey bars, so it reads as a device rather than an app. */
function Screen({ x, y, w, h, r = 8, bars = 3 }: { x: number; y: number; w: number; h: number; r?: number; bars?: number }) {
  const pad = Math.max(6, w * 0.1);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={r} {...device} />
      <rect x={x + pad * 0.6} y={y + pad * 0.6} width={w - pad * 1.2} height={h - pad * 1.2} rx={r * 0.5} fill="#f4f4f5" />
      {Array.from({ length: bars }, (_, i) => (
        <rect
          key={i}
          x={x + pad}
          y={y + pad + i * ((h - pad * 2) / bars)}
          width={(w - pad * 2) * (i === 0 ? 0.55 : i % 2 ? 0.8 : 0.65)}
          height={Math.max(3, h * 0.07)}
          rx={1.5}
          fill={skeleton}
        />
      ))}
    </g>
  );
}

/** A desk monitor with its stand. */
function Monitor({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const s = w / 100;
  return (
    <g>
      <path d={`M ${x + w / 2 - 8 * s} ${y + h} v ${14 * s} M ${x + w / 2 - 26 * s} ${y + h + 16 * s} h ${52 * s}`} stroke="#a1a1aa" strokeWidth="1.25" {...thin} />
      <Screen x={x} y={y} w={w} h={h} />
    </g>
  );
}

/** A desk PC tower with its power light. */
function Tower({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="4" {...device} />
      <path d={`M ${x + w * 0.25} ${y + h * 0.17} H ${x + w * 0.75} M ${x + w * 0.25} ${y + h * 0.28} H ${x + w * 0.75}`} stroke={skeleton} strokeWidth="1.25" {...thin} />
      <circle cx={x + w / 2} cy={y + h * 0.83} r="2.5" fill="#10b981" />
    </g>
  );
}

/** Delivery cartons seen from above. */
function Cartons({ at, size }: { at: Array<[number, number]>; size: number }) {
  return (
    <>
      {at.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width={size} height={size} rx="3" {...device} />
          <path d={`M ${x} ${y + size / 2} H ${x + size}`} stroke={skeleton} strokeWidth="1.25" {...thin} />
        </g>
      ))}
    </>
  );
}

/** Landscape plan for wide screens. */
const WIDE: Plan = {
  w: 1200,
  h: 675,
  links: {
    till1: "M 200 376 V 300 H 990 V 214",
    till2: "M 400 376 V 300 H 990 V 214",
    stock: "M 300 150 H 940",
    phone: "M 1060 214 V 418",
  },
  junctions: [
    [200, 300],
    [400, 300],
    [990, 300],
  ],
  Body: () => (
    <>
      <g data-layer="structure" stroke="#d4d4d8" strokeWidth="1" {...thin}>
        {/* Outer wall as a double line, with the front door on the right and the delivery door on top. */}
        <path d="M 1160 470 V 40 H 220 M 140 40 H 40 V 635 H 1160 V 590" {...thin} />
        <path d="M 1152 470 V 48 H 220 M 140 48 H 48 V 627 H 1152 V 590" {...thin} />
        <path d="M 140 40 V 56 M 220 40 V 56 M 1152 470 H 1168 M 1152 590 H 1168" stroke="#a1a1aa" {...thin} />
        {/* Stockroom behind the delivery door, and the back office for the store server. */}
        <path d="M 48 270 H 300 M 380 48 V 120 M 380 180 V 270 H 360" {...thin} />
        <path d="M 840 48 V 120 M 840 180 V 240 H 960 M 1100 240 H 1152" {...thin} />
        {[340, 420, 500].map((y) => (
          <path key={y} d={`M 520 ${y} H 860 V ${y + 18} H 520 Z`} stroke="#e4e4e7" fill="#fafafa" />
        ))}
        <path d="M 120 420 H 520 V 470 H 170 V 600 H 120 Z" stroke="#d4d4d8" fill="#fafafa" />
      </g>
      <g data-layer="devices">
        <Cartons size={40} at={[[80, 80], [128, 80], [80, 128]]} />
        <Screen x={210} y={120} w={90} h={64} r={10} bars={3} />
        {[150, 350].map((x) => (
          <g key={x}>
            <Monitor x={x} y={376} w={100} h={62} />
            <rect x={x + 112} y={432} width="30" height="18" rx="6" {...device} />
            <path d={`M ${x + 117} 441 H ${x + 137}`} stroke="#4353b8" strokeOpacity="0.5" strokeWidth="1.5" {...thin} />
            <rect x={x - 6} y={444} width="30" height="20" rx="3" {...device} />
          </g>
        ))}
        <Screen x={1036} y={418} w={48} h={92} r={10} bars={4} />
        <Monitor x={940} y={110} w={100} h={64} />
        <Tower x={1060} y={104} w={40} h={92} />
      </g>
    </>
  ),
};

/** Portrait plan for phones: store server at the top, tills at the bottom. */
const TALL: Plan = {
  w: 400,
  h: 540,
  links: {
    till1: "M 75 380 V 200 H 276 V 96",
    till2: "M 205 380 V 200 H 276 V 96",
    stock: "M 154 70 H 246",
    phone: "M 329 92 V 250",
  },
  junctions: [
    [75, 200],
    [205, 200],
    [276, 200],
  ],
  Body: () => (
    <>
      <g data-layer="structure" stroke="#d4d4d8" strokeWidth="1" {...thin}>
        {/* Outer wall with the delivery door on top and the front door on the right. */}
        <path d="M 90 16 H 384 V 380 M 384 440 V 524 H 16 V 16 H 40" {...thin} />
        <path d="M 90 22 H 378 V 380 M 378 440 V 518 H 22 V 22 H 40" {...thin} />
        <path d="M 40 16 V 28 M 90 16 V 28 M 372 380 H 390 M 372 440 H 390" stroke="#a1a1aa" {...thin} />
        {/* Stockroom on the left, back office on the right. */}
        <path d="M 22 150 H 120 M 180 22 V 50 M 180 90 V 150 H 160" {...thin} />
        <path d="M 226 22 V 50 M 226 90 V 130 H 260 M 350 130 H 378" {...thin} />
        {[236, 272, 308].map((y) => (
          <path key={y} d={`M 232 ${y} H 300 V ${y + 10} H 232 Z`} stroke="#e4e4e7" fill="#fafafa" />
        ))}
        <path d="M 30 440 H 262 V 464 H 54 V 508 H 30 Z" stroke="#d4d4d8" fill="#fafafa" />
      </g>
      <g data-layer="devices">
        <Cartons size={24} at={[[34, 40], [62, 40], [34, 68]]} />
        <Screen x={96} y={50} w={58} h={40} r={7} bars={3} />
        {[40, 170].map((x) => (
          <g key={x}>
            <Monitor x={x} y={380} w={70} h={44} />
            <rect x={x + 74} y={446} width="18" height="11" rx="4" {...device} />
          </g>
        ))}
        <Screen x={310} y={250} w={38} h={70} r={8} bars={4} />
        <Monitor x={246} y={40} w={60} h={40} />
        <Tower x={318} y={36} w={22} h={56} />
      </g>
    </>
  ),
};

const PLANS: Record<FloorLayout, Plan> = { wide: WIDE, tall: TALL };

/** The plan's drawing space, for placing people over it. */
export function floorSize(layout: FloorLayout) {
  return { w: PLANS[layout].w, h: PLANS[layout].h };
}

/** Top-down outline of a small store: two counter tills, stockroom, aisles, the manager's spot and the store server. */
export function ShopFloorPlan({ pulses, layout = "wide" }: { pulses: Pulse[]; layout?: FloorLayout }) {
  const uid = useId().replace(/:/g, "");
  const gridId = `sf-grid-${uid}`;
  const plan = PLANS[layout];
  const cell = layout === "wide" ? 24 : 16;

  return (
    <svg viewBox={`0 0 ${plan.w} ${plan.h}`} className="absolute inset-0 size-full rtl:-scale-x-100" aria-hidden="true">
      <defs>
        <pattern id={gridId} width={cell} height={cell} patternUnits="userSpaceOnUse">
          <path d={`M ${cell} 0 H 0 V ${cell}`} stroke="rgb(8 9 10 / 0.045)" strokeWidth="1" fill="none" />
        </pattern>
      </defs>

      <g data-layer="grid">
        <rect width={plan.w} height={plan.h} fill={`url(#${gridId})`} />
      </g>

      <plan.Body />

      <g data-layer="signal" stroke="#4353b8" strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="4 5" {...thin}>
        {Object.entries(plan.links).map(([k, d]) => (
          <path key={k} d={d} {...thin} />
        ))}
      </g>

      <g data-layer="pulse" stroke="#4353b8" strokeWidth="2.5" strokeLinecap="round" {...thin}>
        {pulses.map((p) => (
          <path
            key={`${p.link}-${p.out ? "out" : "in"}`}
            d={plan.links[p.link]}
            pathLength={1}
            strokeDasharray="0.22 2"
            className={p.out ? "sf-pulse sf-pulse-out" : "sf-pulse"}
            {...thin}
          />
        ))}
      </g>

      <g data-layer="focus" fill="#4353b8">
        {plan.junctions.map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r={layout === "wide" ? 6 : 4.5} fill="rgb(67 83 184 / 0.12)" />
            <circle cx={cx} cy={cy} r="2.5" />
          </g>
        ))}
      </g>
    </svg>
  );
}
