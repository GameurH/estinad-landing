"use client";

import { useId } from "react";

export type FoundationPillar = "value" | "capacity" | "quality";

const GRID_XS = Array.from({ length: 24 }, (_, i) => 180 + i * 20);
const GRID_YS = Array.from({ length: 19 }, (_, i) => i * 20);
const REGISTRATION_TICKS: Array<[number, number]> = [
  [320, 60],
  [440, 60],
  [560, 60],
  [320, 300],
  [440, 300],
  [560, 300],
];

function FoundationGrid() {
  return (
    <g data-layer="grid" className="pcb-grid">
      {GRID_XS.map((x) => (
        <line
          key={`vx-${x}`}
          x1={x}
          y1={0}
          x2={x}
          y2={360}
          stroke="var(--pcb-grid)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {GRID_YS.map((y) => (
        <line
          key={`hy-${y}`}
          x1={180}
          y1={y}
          x2={640}
          y2={y}
          stroke="var(--pcb-grid)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {REGISTRATION_TICKS.map(([cx, cy]) => (
        <path
          key={`tick-${cx}-${cy}`}
          d={`M ${cx - 4} ${cy} h 8 M ${cx} ${cy - 4} v 8`}
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </g>
  );
}

function ValueArtwork({ glowId }: { glowId: string }) {
  const nodes = [
    { x: 552, cls: "pcb-node" },
    { x: 576, cls: "pcb-node pcb-node-delay-1" },
    { x: 600, cls: "pcb-node pcb-node-delay-2" },
  ];

  return (
    <>
      <FoundationGrid />

      <g data-layer="structure" className="pcb-structure">
        {/* Outer baseline datum & horizontal rails */}
        <path
          d="M 560 92 H 352 V 268 H 560"
          stroke="var(--pcb-struct)"
          strokeOpacity={0.65}
          strokeWidth={1}
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1={480}
          y1={148}
          x2={640}
          y2={148}
          stroke="var(--pcb-grid)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1={480}
          y1={212}
          x2={640}
          y2={212}
          stroke="var(--pcb-grid)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />

        {/* Anchored square plinth block */}
        <rect
          x={392}
          y={136}
          width={88}
          height={88}
          fill="var(--pcb-struct-fill-strong)"
          stroke="var(--pcb-struct)"
          strokeWidth={1.1}
          vectorEffect="non-scaling-stroke"
        />

        {/* 4 L-shaped datum corner brackets */}
        <path
          d="M 384 146 V 128 H 402"
          className="pcb-bracket pcb-bracket-tl"
          stroke="var(--pcb-struct)"
          strokeWidth={1.1}
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 470 128 H 488 V 146"
          className="pcb-bracket pcb-bracket-tr"
          stroke="var(--pcb-struct)"
          strokeWidth={1.1}
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 384 214 V 232 H 402"
          className="pcb-bracket pcb-bracket-bl"
          stroke="var(--pcb-struct)"
          strokeWidth={1.1}
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 470 232 H 488 V 214"
          className="pcb-bracket pcb-bracket-br"
          stroke="var(--pcb-struct)"
          strokeWidth={1.1}
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
      </g>

      <g data-layer="signal" className="pcb-signal">
        <path
          d="M 640 144 H 520 V 104 H 364 V 256 H 520 V 180 H 640"
          stroke="var(--pcb-accent)"
          strokeOpacity={0.75}
          strokeWidth={1.25}
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 640 144 H 520 V 104 H 364 V 256 H 520 V 180 H 640"
          className="pcb-pulse"
          pathLength={1}
          stroke="var(--pcb-focus)"
          strokeWidth={1.35}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 480 180 H 640"
          stroke="var(--pcb-accent)"
          strokeOpacity={0.6}
          strokeWidth={1.1}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 480 180 H 640"
          className="pcb-pulse pcb-pulse-slow"
          pathLength={1}
          stroke="var(--pcb-focus)"
          strokeWidth={1.35}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </g>

      <g data-layer="focus" className="pcb-focus">
        {nodes.map((n) => (
          <g key={`val-node-${n.x}`} className={n.cls}>
            <circle cx={n.x} cy={180} r={10} fill={`url(#${glowId})`} />
            <circle
              cx={n.x}
              cy={180}
              r={5.5}
              stroke="var(--pcb-struct)"
              strokeOpacity={0.75}
              strokeWidth={0.85}
              vectorEffect="non-scaling-stroke"
            />
            <circle cx={n.x} cy={180} r={2.3} fill="var(--pcb-focus)" />
          </g>
        ))}
      </g>
    </>
  );
}

function CapacityArtwork({ glowId }: { glowId: string }) {
  const satellites = [
    { x: 484, y: 44 },
    { x: 552, y: 156 },
    { x: 484, y: 268 },
  ];
  const junctions = [
    { x: 508, y: 120, cls: "pcb-node" },
    { x: 576, y: 120, cls: "pcb-node pcb-node-delay-1" },
    { x: 508, y: 240, cls: "pcb-node pcb-node-delay-2" },
    { x: 576, y: 240, cls: "pcb-node pcb-node-delay-1" },
  ];

  return (
    <>
      <FoundationGrid />

      <g data-layer="structure" className="pcb-structure">
        {/* Left inflow bus lines */}
        {[168, 174, 180, 186, 192].map((y) => (
          <line
            key={`in-${y}`}
            x1={260}
            y1={y}
            x2={368}
            y2={y}
            stroke="var(--pcb-struct)"
            strokeOpacity={0.55}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        ))}

        {/* Parallel 90-degree bus conduits connecting core to satellites */}
        <path
          d="M 400 138 V 62 H 484 M 408 138 V 70 H 484 M 416 138 V 78 H 484"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 400 222 V 298 H 484 M 408 222 V 290 H 484 M 416 222 V 282 H 484"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 452 172 H 552 M 452 180 H 552 M 452 188 H 552"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 532 68 H 584 V 156 M 532 292 H 584 V 204 M 500 92 V 148 H 552 M 500 268 V 212 H 552"
          stroke="var(--pcb-struct)"
          strokeOpacity={0.75}
          strokeWidth={1}
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />

        {/* Central double-framed modular core */}
        <rect
          x={368}
          y={138}
          width={84}
          height={84}
          fill="var(--pcb-struct-fill)"
          stroke="var(--pcb-struct)"
          strokeWidth={1.1}
          vectorEffect="non-scaling-stroke"
        />
        <rect
          x={380}
          y={150}
          width={60}
          height={60}
          fill="var(--pcb-struct-fill-strong)"
          stroke="var(--pcb-struct)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />

        {/* 3 smaller double-framed satellite blocks */}
        {satellites.map((s) => (
          <g key={`sat-${s.x}-${s.y}`}>
            <rect
              x={s.x}
              y={s.y}
              width={48}
              height={48}
              fill="var(--pcb-struct-fill)"
              stroke="var(--pcb-struct)"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
            <rect
              x={s.x + 6}
              y={s.y + 6}
              width={36}
              height={36}
              fill="var(--pcb-struct-fill-strong)"
              stroke="var(--pcb-grid)"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ))}
      </g>

      <g data-layer="signal" className="pcb-signal">
        <path
          d="M 432 138 V 120 H 576 V 156 M 508 92 V 120"
          stroke="var(--pcb-accent)"
          strokeOpacity={0.8}
          strokeWidth={1.25}
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 432 138 V 120 H 576 V 156"
          className="pcb-pulse"
          pathLength={1}
          stroke="var(--pcb-focus)"
          strokeWidth={1.35}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 432 222 V 240 H 576 V 204 M 508 268 V 240"
          stroke="var(--pcb-accent)"
          strokeOpacity={0.8}
          strokeWidth={1.25}
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 432 222 V 240 H 576 V 204"
          className="pcb-pulse pcb-pulse-slow"
          pathLength={1}
          stroke="var(--pcb-focus)"
          strokeWidth={1.35}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </g>

      <g data-layer="focus" className="pcb-focus">
        {junctions.map((j) => (
          <g key={`cap-node-${j.x}-${j.y}`} className={j.cls}>
            <circle cx={j.x} cy={j.y} r={10} fill={`url(#${glowId})`} />
            <circle
              cx={j.x}
              cy={j.y}
              r={5}
              stroke="var(--pcb-struct)"
              strokeOpacity={0.75}
              strokeWidth={0.85}
              vectorEffect="non-scaling-stroke"
            />
            <circle cx={j.x} cy={j.y} r={2.3} fill="var(--pcb-focus)" />
          </g>
        ))}
      </g>
    </>
  );
}

function QualityArtwork({ glowId }: { glowId: string }) {
  const bandYs = [84, 158, 232];
  const vernierXs = [434, 446, 458, 470, 482];
  const nodes = [
    { y: 106, cls: "pcb-node" },
    { y: 180, cls: "pcb-node pcb-node-delay-1" },
    { y: 254, cls: "pcb-node pcb-node-delay-2" },
  ];

  return (
    <>
      <FoundationGrid />

      <g data-layer="structure" className="pcb-structure">
        {bandYs.map((y) => (
          <g key={`band-${y}`}>
            <rect
              x={324}
              y={y}
              width={268}
              height={44}
              fill="var(--pcb-struct-fill-strong)"
              stroke="var(--pcb-struct)"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={324}
              y1={y + 5}
              x2={592}
              y2={y + 5}
              stroke="var(--pcb-grid)"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={324}
              y1={y + 39}
              x2={592}
              y2={y + 39}
              stroke="var(--pcb-grid)"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
            {/* Corner L-brackets framing each band */}
            <path
              d={`M 316 ${y + 6} V ${y - 6} H 328 M 588 ${y - 6} H 600 V ${y + 6} M 316 ${y + 38} V ${y + 50} H 328 M 588 ${y + 50} H 600 V ${y + 38}`}
              stroke="var(--pcb-struct)"
              strokeOpacity={0.8}
              strokeWidth={1}
              strokeLinejoin="miter"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ))}

        {/* Opposing vernier calibration tick marks */}
        {vernierXs.map((vx) => (
          <g key={`vernier-${vx}`}>
            <line
              x1={vx}
              y1={72}
              x2={vx}
              y2={76}
              stroke="var(--pcb-struct)"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={vx}
              y1={284}
              x2={vx}
              y2={288}
              stroke="var(--pcb-struct)"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ))}
      </g>

      <g data-layer="signal" className="pcb-signal">
        {[106, 180, 254].map((y) => (
          <line
            key={`align-${y}`}
            x1={458}
            y1={y}
            x2={620}
            y2={y}
            stroke="var(--pcb-struct)"
            strokeOpacity={0.8}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <path
          d="M 458 32 V 328"
          stroke="var(--pcb-accent)"
          strokeOpacity={0.85}
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 458 32 V 328"
          className="pcb-pulse"
          pathLength={1}
          stroke="var(--pcb-focus)"
          strokeWidth={1.4}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </g>

      <g data-layer="focus" className="pcb-focus">
        {nodes.map((n) => (
          <g key={`qual-node-${n.y}`} className={n.cls}>
            <circle cx={458} cy={n.y} r={10} fill={`url(#${glowId})`} />
            <circle
              cx={458}
              cy={n.y}
              r={5.5}
              stroke="var(--pcb-struct)"
              strokeOpacity={0.75}
              strokeWidth={0.85}
              vectorEffect="non-scaling-stroke"
            />
            <circle cx={458} cy={n.y} r={2.3} fill="var(--pcb-focus)" />
          </g>
        ))}
      </g>
    </>
  );
}

/**
 * Animated 4-layer obsidian monochrome Orthogonal Blueprint background
 * for the homepage Value · Capacity · Quality foundation cards.
 */
export function FoundationCardBg({
  pillar,
  className = "",
}: {
  pillar: FoundationPillar;
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = `fcb-grad-${pillar}-${uid}`;
  const maskId = `fcb-mask-${pillar}-${uid}`;
  const glowId = `fcb-glow-${pillar}-${uid}`;

  return (
    <div
      aria-hidden="true"
      className={`pcb-root-top pcb-foundation pointer-events-none absolute inset-x-0 top-0 h-44 overflow-hidden select-none ${className}`}
    >
      <svg
        viewBox="0 0 640 360"
        preserveAspectRatio="xMaxYMid meet"
        className="h-full w-full rtl:-scale-x-100"
        fill="none"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="62%" stopColor="white" stopOpacity="0.9" />
            <stop offset="86%" stopColor="white" stopOpacity="0.2" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id={maskId}>
            <rect width="640" height="360" fill={`url(#${gradId})`} />
          </mask>
          <radialGradient id={glowId}>
            <stop offset="0%" stopColor="var(--pcb-accent-glow)" stopOpacity="0.55" />
            <stop offset="50%" stopColor="var(--pcb-accent-glow)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--pcb-accent-glow)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g mask={`url(#${maskId})`}>
          {pillar === "value" ? (
            <ValueArtwork glowId={glowId} />
          ) : pillar === "capacity" ? (
            <CapacityArtwork glowId={glowId} />
          ) : (
            <QualityArtwork glowId={glowId} />
          )}
        </g>
      </svg>
    </div>
  );
}
