"use client";

import { useId } from "react";

const GRID_XS = Array.from({ length: 18 }, (_, i) => 220 + i * 24);
const GRID_YS = Array.from({ length: 15 }, (_, i) => 12 + i * 24);

const REGISTRATION_TICKS: Array<[number, number]> = [
  [316, 84],
  [436, 84],
  [556, 84],
  [316, 276],
  [436, 276],
  [556, 276],
];

/**
 * Animated 4-layer Orthogonal Blueprint SVG backdrop for ESTINAD Retail.
 * Uses Retail's signature vertical barcode-density columns, stepped corner registration frames,
 * Cobalt Indigo transaction trace, and horizontal scan beam with pure CSS motion.
 */
export function RetailBlueprintBg({
  variant = "hero",
  className = "",
}: {
  variant?: "hero" | "closing";
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const xGradId = `ret-bp-x-${uid}`;
  const yGradId = `ret-bp-y-${uid}`;
  const xMaskId = `ret-bp-xmask-${uid}`;
  const yMaskId = `ret-bp-ymask-${uid}`;
  const glowId = `ret-bp-glow-${uid}`;

  const isClosing = variant === "closing";
  const colsLeft = isClosing ? [454, 460, 468, 476, 486] : [404, 410, 418, 424, 434, 444];
  const colsRight = isClosing ? [524, 530, 538, 548, 558] : [488, 494, 502, 512, 520, 532];
  const nodes = isClosing
    ? [
        { x: 486, y: 180, cls: "pcb-node" },
        { x: 558, y: 180, cls: "pcb-node pcb-node-delay-1" },
        { x: 598, y: 180, cls: "pcb-node pcb-node-delay-2" },
      ]
    : [
        { x: 460, y: 180, cls: "pcb-node" },
        { x: 560, y: 180, cls: "pcb-node pcb-node-delay-1" },
        { x: 590, y: 180, cls: "pcb-node pcb-node-delay-2" },
      ];

  const conduitPath = isClosing
    ? "M 424 0 V 72 H 460 V 140 H 504 V 220 H 558 V 252 H 584 V 288 H 640"
    : "M 340 0 V 72 H 384 V 140 H 460 V 220 H 536 V 244 H 560 V 280 H 640";

  return (
    <div
      aria-hidden="true"
      className={`hero-bp-root pcb-retail pointer-events-none absolute inset-0 overflow-hidden select-none opacity-45 sm:opacity-75 lg:opacity-95 ${className}`}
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
            <stop offset={isClosing ? "44%" : "34%"} stopColor="white" stopOpacity="0" />
            <stop offset={isClosing ? "60%" : "50%"} stopColor="white" stopOpacity="0.4" />
            <stop offset={isClosing ? "74%" : "64%"} stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </linearGradient>
          <linearGradient id={yGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0.08" />
            <stop offset="16%" stopColor="white" stopOpacity="0.88" />
            <stop offset="82%" stopColor="white" stopOpacity="0.88" />
            <stop offset="100%" stopColor="white" stopOpacity="0.1" />
          </linearGradient>
          <mask id={xMaskId}>
            <rect width="640" height="360" fill={`url(#${xGradId})`} />
          </mask>
          <mask id={yMaskId}>
            <rect width="640" height="360" fill={`url(#${yGradId})`} />
          </mask>
          <radialGradient id={glowId}>
            <stop offset="0%" stopColor="var(--pcb-accent-glow)" stopOpacity="0.72" />
            <stop offset="48%" stopColor="var(--pcb-accent-glow)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--pcb-accent-glow)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g mask={`url(#${xMaskId})`}>
          <g mask={`url(#${yMaskId})`}>
            {/* Layer 1: 24px orthogonal construction grid + sparse '+' registration ticks */}
            <g data-layer="grid" className="pcb-grid">
              {GRID_XS.map((x) => (
                <line
                  key={`vx-${x}`}
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={360}
                  stroke="var(--hero-bp-grid)"
                  strokeOpacity={0.8}
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              {GRID_YS.map((y) => (
                <line
                  key={`hy-${y}`}
                  x1={220}
                  y1={y}
                  x2={640}
                  y2={y}
                  stroke="var(--hero-bp-grid)"
                  strokeOpacity={0.8}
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

            {/* Layer 2: Barcode-density hairline columns, graphite planes, stepped corner frames */}
            <g data-layer="structure" className="pcb-structure">
              <rect
                x={isClosing ? 492 : 454}
                y={132}
                width={64}
                height={96}
                fill="var(--hero-bp-plane)"
                fillOpacity={0.6}
                stroke="var(--hero-bp-line-soft)"
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
              {colsLeft.map((x) => (
                <line
                  key={`bl-${x}`}
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={360}
                  stroke="var(--hero-bp-line)"
                  strokeOpacity={0.78}
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              {colsRight.map((x) => (
                <g key={`br-${x}`}>
                  <line
                    x1={x}
                    y1={0}
                    x2={x}
                    y2={116}
                    stroke="var(--hero-bp-line)"
                    strokeOpacity={0.78}
                    strokeWidth={1}
                    vectorEffect="non-scaling-stroke"
                  />
                  <line
                    x1={x}
                    y1={244}
                    x2={x}
                    y2={360}
                    stroke="var(--hero-bp-line)"
                    strokeOpacity={0.78}
                    strokeWidth={1}
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              ))}

              {/* Stepped corner registration frames */}
              <path
                d={
                  isClosing
                    ? "M 530 140 V 96 H 624 M 538 140 V 104 H 624"
                    : "M 496 140 V 96 H 620 M 504 140 V 104 H 620"
                }
                stroke="var(--hero-bp-line)"
                strokeWidth={1}
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={
                  isClosing
                    ? "M 432 360 V 256 H 508 M 440 360 V 264 H 508"
                    : "M 364 360 V 256 H 456 M 372 360 V 264 H 456"
                }
                stroke="var(--hero-bp-line)"
                strokeWidth={1}
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
              />

              {/* Micro-square registration marks */}
              <rect
                x={566}
                y={116}
                width={6}
                height={6}
                stroke="var(--hero-bp-line)"
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
              <rect
                x={566}
                y={240}
                width={6}
                height={6}
                stroke="var(--hero-bp-line)"
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
            </g>

            {/* Layer 3: Stepped Cobalt Indigo transaction trace & horizontal scan beam */}
            <g data-layer="signal" className="pcb-signal">
              <path
                d={conduitPath}
                stroke="var(--pcb-accent)"
                strokeOpacity={0.75}
                strokeWidth={1.35}
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={conduitPath}
                className="hero-bp-pulse"
                pathLength={1}
                stroke="var(--pcb-accent-glow)"
                strokeWidth={1.6}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1={isClosing ? 424 : 340}
                y1={180}
                x2={624}
                y2={180}
                stroke="var(--pcb-accent)"
                strokeOpacity={0.72}
                strokeWidth={1.15}
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1={isClosing ? 424 : 340}
                y1={180}
                x2={624}
                y2={180}
                className="hero-bp-pulse hero-bp-pulse-slow"
                pathLength={1}
                stroke="var(--pcb-accent-glow)"
                strokeWidth={1.4}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </g>

            {/* Layer 4: 3 crisp micro-nodes at scan-beam intersections */}
            <g data-layer="focus" className="pcb-focus">
              {nodes.map((n) => (
                <g key={`ret-node-${n.x}`} className={n.cls}>
                  <circle cx={n.x} cy={n.y} r={11} fill={`url(#${glowId})`} />
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={4}
                    stroke="var(--hero-bp-line)"
                    strokeOpacity={0.6}
                    strokeWidth={0.75}
                    vectorEffect="non-scaling-stroke"
                  />
                  <circle cx={n.x} cy={n.y} r={2.1} fill="var(--pcb-focus)" />
                </g>
              ))}
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
