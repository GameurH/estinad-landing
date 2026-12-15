"use client";

import { useId } from "react";

const GRID_XS = Array.from({ length: 17 }, (_, i) => 240 + i * 24);
const GRID_YS = Array.from({ length: 15 }, (_, i) => 12 + i * 24);

const REGISTRATION_TICKS: Array<[number, number]> = [
  [312, 108],
  [312, 252],
  [360, 36],
  [360, 324],
  [480, 36],
  [480, 324],
  [600, 108],
  [600, 252],
];

const MICRO_NODES = [
  { x: 408, y: 180, cls: "pcb-node" },
  { x: 492, y: 180, cls: "pcb-node pcb-node-delay-1" },
  { x: 540, y: 144, cls: "pcb-node pcb-node-delay-2" },
  { x: 540, y: 216, cls: "pcb-node pcb-node-delay-1" },
];

/**
 * Animated 4-layer obsidian monochrome Orthogonal Blueprint backdrop
 * for the homepage Vision section ("Origin Anchor -> Expanding Orthogonal Horizon").
 */
export function VisionBlueprintBg({ className = "" }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const xGradId = `vis-bp-x-${uid}`;
  const yGradId = `vis-bp-y-${uid}`;
  const xMaskId = `vis-bp-xmask-${uid}`;
  const yMaskId = `vis-bp-ymask-${uid}`;
  const glowId = `vis-bp-glow-${uid}`;

  return (
    <div
      aria-hidden="true"
      className={`hero-bp-root pointer-events-none absolute inset-0 overflow-hidden select-none opacity-40 sm:opacity-75 lg:opacity-100 ${className}`}
    >
      <svg
        viewBox="0 0 640 360"
        preserveAspectRatio="xMaxYMid slice"
        className="h-full w-full rtl:-scale-x-100"
        fill="none"
      >
        <defs>
          <linearGradient id={xGradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="42%" stopColor="white" stopOpacity="0" />
            <stop offset="56%" stopColor="white" stopOpacity="0.32" />
            <stop offset="68%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </linearGradient>
          <linearGradient id={yGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0.1" />
            <stop offset="16%" stopColor="white" stopOpacity="1" />
            <stop offset="84%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0.12" />
          </linearGradient>
          <mask id={xMaskId}>
            <rect width="640" height="360" fill={`url(#${xGradId})`} />
          </mask>
          <mask id={yMaskId}>
            <rect width="640" height="360" fill={`url(#${yGradId})`} />
          </mask>
          <radialGradient id={glowId}>
            <stop offset="0%" stopColor="var(--hero-bp-glow)" stopOpacity="0.42" />
            <stop offset="45%" stopColor="var(--hero-bp-glow)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="var(--hero-bp-glow)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g mask={`url(#${xMaskId})`}>
          <g mask={`url(#${yMaskId})`}>
            {/* Layer 1: 24px orthogonal technical grid + sparse '+' crosshairs */}
            <g data-layer="grid" className="pcb-grid">
              {GRID_XS.map((x) => (
                <line
                  key={`vx-${x}`}
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={360}
                  stroke="var(--hero-bp-grid)"
                  strokeOpacity={0.75}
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
                  strokeOpacity={0.75}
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

            {/* Layer 2: Anchored origin block + 3 progressively expanding stepped horizon frames */}
            <g data-layer="structure" className="pcb-structure">
              {/* Outer Horizon Frame 3 */}
              <rect
                x={468}
                y={36}
                width={132}
                height={288}
                stroke="var(--hero-bp-line-soft)"
                strokeOpacity={0.95}
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
              <rect
                x={468}
                y={36}
                width={48}
                height={48}
                fill="var(--hero-bp-plane)"
                fillOpacity={0.55}
                stroke="var(--hero-bp-line-soft)"
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
              <rect
                x={468}
                y={276}
                width={48}
                height={48}
                fill="var(--hero-bp-plane)"
                fillOpacity={0.55}
                stroke="var(--hero-bp-line-soft)"
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />

              {/* Mid Horizon Frame 2 */}
              <rect
                x={432}
                y={84}
                width={108}
                height={192}
                fill="var(--hero-bp-plane)"
                fillOpacity={0.42}
                stroke="var(--hero-bp-line)"
                strokeOpacity={0.72}
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 540 84 H 564 V 108 M 540 276 H 564 V 252"
                stroke="var(--hero-bp-line-soft)"
                strokeWidth={1}
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
              />

              {/* Inner Horizon Frame 1 */}
              <rect
                x={408}
                y={120}
                width={84}
                height={120}
                fill="var(--hero-bp-plane)"
                fillOpacity={0.62}
                stroke="var(--hero-bp-line)"
                strokeOpacity={0.85}
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 414 132 V 126 H 426 M 474 126 H 486 V 132 M 414 228 V 234 H 426 M 474 234 H 486 V 228"
                stroke="var(--hero-bp-line-soft)"
                strokeWidth={1}
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
              />

              {/* Anchored Origin Block + 4 L-shaped datum corner brackets */}
              <rect
                x={384}
                y={156}
                width={48}
                height={48}
                fill="var(--hero-bp-plane)"
                stroke="var(--hero-bp-mark-stroke)"
                strokeWidth={1.1}
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 378 158 V 150 H 386 M 430 150 H 438 V 158 M 378 202 V 210 H 386 M 430 210 H 438 V 202"
                stroke="var(--hero-bp-line)"
                strokeWidth={1.1}
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
              />
            </g>

            {/* Layer 3: Stepped 90-degree outward trajectories + quiet CSS pulses */}
            <g data-layer="signal" className="pcb-signal">
              <path
                d="M 432 170 H 456 V 144 H 564 V 96 H 640"
                stroke="var(--hero-bp-accent)"
                strokeOpacity={0.6}
                strokeWidth={1}
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 408 180 H 516 V 204 H 640"
                stroke="var(--hero-bp-accent)"
                strokeOpacity={0.6}
                strokeWidth={1}
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 432 190 H 456 V 216 H 564 V 264 H 640"
                stroke="var(--hero-bp-accent)"
                strokeOpacity={0.6}
                strokeWidth={1}
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 408 180 H 516 V 204 H 640"
                className="hero-bp-pulse"
                pathLength={1}
                stroke="var(--hero-bp-accent)"
                strokeWidth={1.25}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 432 170 H 456 V 144 H 564 V 96 H 640"
                className="hero-bp-pulse hero-bp-pulse-slow"
                pathLength={1}
                stroke="var(--hero-bp-accent)"
                strokeWidth={1.25}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </g>

            {/* Layer 4: 4 crisp off-white micro-nodes with whisper-soft halos */}
            <g data-layer="focus" className="pcb-focus">
              {MICRO_NODES.map((n) => (
                <g key={`vis-node-${n.x}-${n.y}`} className={n.cls}>
                  <circle cx={n.x} cy={n.y} r={11} fill={`url(#${glowId})`} />
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={4.2}
                    stroke="var(--hero-bp-line)"
                    strokeOpacity={0.6}
                    strokeWidth={0.75}
                    vectorEffect="non-scaling-stroke"
                  />
                  <circle cx={n.x} cy={n.y} r={2} fill="var(--hero-bp-accent)" />
                </g>
              ))}
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
