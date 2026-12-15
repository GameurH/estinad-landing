"use client";

import { useId } from "react";

const GRID_XS = Array.from({ length: 17 }, (_, i) => 240 + i * 24);
const GRID_YS = Array.from({ length: 9 }, (_, i) => 24 + i * 24);

const REGISTRATION_TICKS: Array<[number, number]> = [
  [384, 72],
  [528, 72],
  [384, 192],
  [600, 120],
];

/**
 * Animated 4-layer Orthogonal Blueprint SVG backdrop for the site footer.
 * Anchored to the trailing bottom corner with calm space behind sitemap columns.
 */
export function FooterBlueprintBg({ className = "" }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const xGradId = `ftr-bp-x-${uid}`;
  const yGradId = `ftr-bp-y-${uid}`;
  const xMaskId = `ftr-bp-xmask-${uid}`;
  const yMaskId = `ftr-bp-ymask-${uid}`;
  const glowId = `ftr-bp-glow-${uid}`;

  return (
    <div
      aria-hidden="true"
      className={`hero-bp-root pointer-events-none absolute inset-0 overflow-hidden select-none opacity-35 sm:opacity-65 lg:opacity-85 ${className}`}
    >
      <svg
        viewBox="0 0 640 240"
        preserveAspectRatio="xMaxYMax slice"
        className="h-full w-full rtl:-scale-x-100"
        fill="none"
      >
        <defs>
          <linearGradient id={xGradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="38%" stopColor="white" stopOpacity="0" />
            <stop offset="58%" stopColor="white" stopOpacity="0.4" />
            <stop offset="74%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </linearGradient>
          <linearGradient id={yGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0.06" />
            <stop offset="28%" stopColor="white" stopOpacity="0.55" />
            <stop offset="56%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </linearGradient>
          <mask id={xMaskId}>
            <rect width="640" height="240" fill={`url(#${xGradId})`} />
          </mask>
          <mask id={yMaskId}>
            <rect width="640" height="240" fill={`url(#${yGradId})`} />
          </mask>
          <radialGradient id={glowId}>
            <stop offset="0%" stopColor="var(--hero-bp-glow)" stopOpacity="0.38" />
            <stop offset="45%" stopColor="var(--hero-bp-glow)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="var(--hero-bp-glow)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g mask={`url(#${xMaskId})`}>
          <g mask={`url(#${yMaskId})`}>
            {/* Layer 1: 24px orthogonal grid + sparse '+' registration ticks */}
            <g data-layer="grid" className="pcb-grid">
              {GRID_XS.map((x) => (
                <line
                  key={`vx-${x}`}
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={240}
                  stroke="var(--hero-bp-grid)"
                  strokeOpacity={0.7}
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              {GRID_YS.map((y) => (
                <line
                  key={`hy-${y}`}
                  x1={240}
                  y1={y}
                  x2={640}
                  y2={y}
                  stroke="var(--hero-bp-grid)"
                  strokeOpacity={0.7}
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              {REGISTRATION_TICKS.map(([cx, cy]) => (
                <path
                  key={`tick-${cx}-${cy}`}
                  d={`M ${cx - 3.5} ${cy} h 7 M ${cx} ${cy - 3.5} v 7`}
                  stroke="var(--hero-bp-line)"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>

            {/* Layer 2: Stepped corner datum frames + muted graphite step planes */}
            <g data-layer="structure" className="pcb-structure">
              <rect
                x={456}
                y={144}
                width={48}
                height={24}
                fill="var(--hero-bp-plane)"
                fillOpacity={0.6}
                stroke="var(--hero-bp-line-soft)"
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
              <rect
                x={576}
                y={120}
                width={48}
                height={48}
                fill="var(--hero-bp-plane)"
                fillOpacity={0.6}
                stroke="var(--hero-bp-line-soft)"
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 432 240 V 144 H 640"
                stroke="var(--hero-bp-line-soft)"
                strokeWidth={1}
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 456 240 V 168 H 640"
                stroke="var(--hero-bp-line)"
                strokeOpacity={0.8}
                strokeWidth={1}
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 504 240 V 120 H 624 V 240"
                stroke="var(--hero-bp-line)"
                strokeOpacity={0.7}
                strokeWidth={1}
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
              />
            </g>

            {/* Layer 3: Stepped 90-degree baseline conduit + quiet CSS pulse */}
            <g data-layer="signal" className="pcb-signal">
              <path
                d="M 360 216 H 480 V 192 H 552 V 168 H 640"
                stroke="var(--hero-bp-line)"
                strokeWidth={1}
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 360 216 H 480 V 192 H 552 V 168 H 640"
                className="hero-bp-pulse hero-bp-pulse-slow"
                pathLength={1}
                stroke="var(--hero-bp-accent)"
                strokeWidth={1.15}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </g>

            {/* Layer 4: 2 restrained micro-nodes with whisper-soft halos */}
            <g data-layer="focus" className="pcb-focus">
              {[
                { x: 480, y: 192, cls: "pcb-node" },
                { x: 552, y: 168, cls: "pcb-node pcb-node-delay-1" },
              ].map((n) => (
                <g key={`ftr-node-${n.x}-${n.y}`} className={n.cls}>
                  <circle cx={n.x} cy={n.y} r={10} fill={`url(#${glowId})`} />
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={4}
                    stroke="var(--hero-bp-line)"
                    strokeOpacity={0.6}
                    strokeWidth={0.75}
                    vectorEffect="non-scaling-stroke"
                  />
                  <circle cx={n.x} cy={n.y} r={1.8} fill="var(--hero-bp-accent)" />
                </g>
              ))}
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
