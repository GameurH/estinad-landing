"use client";

import { useId } from "react";

/** Official 3-piece ESTINAD Square-Kufic mark geometry (64×64 integer grid). */
const ESTINAD_MARK_PATHS = [
  "M12 11H18V29H43V35H18V53H12Z",
  "M21 4H52V21H30V15H46V10H27V26H21Z",
  "M21 38H27V54H46V49H30V43H52V60H21Z",
] as const;

const GRID_YS = [24, 48, 72, 96, 120, 144, 168, 192, 216, 240, 264, 288, 312, 336];
const MARK_SCALE = 4;
const MARK_TY = 52;

/**
 * Animated 4-layer Orthogonal Blueprint SVG backdrop with the official ESTINAD mark
 * integrated as a monumental obsidian-monochrome drafting centerpiece.
 * Positions on the inline-end side in Arabic RTL without flipping the E mark.
 */
export function HeroBlueprintBg({
  dir = "ltr",
  className = "",
}: {
  dir?: "ltr" | "rtl";
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const xGradId = `hero-bp-x-${uid}`;
  const yGradId = `hero-bp-y-${uid}`;
  const xMaskId = `hero-bp-xmask-${uid}`;
  const yMaskId = `hero-bp-ymask-${uid}`;
  const glowId = `hero-bp-glow-${uid}`;

  const isRtl = dir === "rtl";
  const tx = isRtl ? 32 : 352;

  const xLeft = tx + 48;
  const xChannel = tx + 78;
  const xArmLeft = tx + 84;
  const xCrossEnd = tx + 172;
  const xRight = tx + 208;

  const gridXs = Array.from({ length: 17 }, (_, i) => (isRtl ? 8 : 232) + i * 24);
  const gridXStart = isRtl ? 0 : 220;
  const gridXEnd = isRtl ? 420 : 640;

  const dimX = isRtl ? xRight + 16 : xLeft - 16;
  const dimY = 54;
  const outboardX = isRtl ? 296 : 344;

  const registrationTicks: Array<[number, number]> = [
    [tx + 146, 102],
    [tx + 146, 258],
    [xCrossEnd + 16, 180],
    [outboardX, 120],
    [outboardX, 180],
    [outboardX, 240],
  ];

  const microNodes = [
    { x: xLeft, y: 96, cls: "pcb-node" },
    { x: xLeft, y: 264, cls: "pcb-node pcb-node-delay-2" },
    { x: xRight, y: 68, cls: "pcb-node pcb-node-delay-1" },
    { x: xRight, y: 292, cls: "pcb-node pcb-node-delay-1" },
  ];

  const upperGapPath = `M ${xChannel} 162 V 84 H ${xChannel - 10} V 0`;
  const lowerGapPath = `M ${xChannel} 198 V 276 H ${xChannel - 10} V 360`;

  return (
    <div
      aria-hidden="true"
      className={`hero-bp-root pointer-events-none absolute inset-0 overflow-hidden select-none opacity-45 sm:opacity-80 lg:opacity-100 ${className}`}
    >
      <svg
        viewBox="0 0 640 360"
        preserveAspectRatio={isRtl ? "xMinYMid slice" : "xMaxYMid slice"}
        className="h-full w-full"
        fill="none"
      >
        <defs>
          {isRtl ? (
            <linearGradient id={xGradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="36%" stopColor="white" stopOpacity="1" />
              <stop offset="48%" stopColor="white" stopOpacity="0.35" />
              <stop offset="64%" stopColor="white" stopOpacity="0" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </linearGradient>
          ) : (
            <linearGradient id={xGradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="white" stopOpacity="0" />
              <stop offset="36%" stopColor="white" stopOpacity="0" />
              <stop offset="52%" stopColor="white" stopOpacity="0.35" />
              <stop offset="64%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="1" />
            </linearGradient>
          )}
          <linearGradient id={yGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0.08" />
            <stop offset="15%" stopColor="white" stopOpacity="0.55" />
            <stop offset="24%" stopColor="white" stopOpacity="1" />
            <stop offset="88%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0.28" />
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
            {/* Layer 1: 24px orthogonal construction grid, projection hairlines, tick-only rules, '+' crosshairs */}
            <g data-layer="grid" className="pcb-grid">
              {gridXs.map((x) => (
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
                  x1={gridXStart}
                  y1={y}
                  x2={gridXEnd}
                  y2={y}
                  stroke="var(--hero-bp-grid)"
                  strokeOpacity={0.75}
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))}

              {/* Projection hairlines aligned to mark edges */}
              {[68, 96, 264, 292].map((y) => (
                <line
                  key={`proj-y-${y}`}
                  x1={gridXStart}
                  y1={y}
                  x2={gridXEnd}
                  y2={y}
                  stroke="var(--hero-bp-line-soft)"
                  strokeOpacity={0.85}
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              {[xLeft, xArmLeft, xRight].map((x) => (
                <line
                  key={`proj-x-${x}`}
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={360}
                  stroke="var(--hero-bp-line-soft)"
                  strokeOpacity={0.85}
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))}

              {/* Tick-only architectural dimension bars (zero numbers) */}
              <path
                d={`M ${dimX} 96 V 264 M ${dimX - 3.5} 99.5 l 7 -7 M ${dimX - 3.5} 267.5 l 7 -7`}
                stroke="var(--hero-bp-line)"
                strokeOpacity={0.75}
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={`M ${xArmLeft} ${dimY} H ${xRight} M ${xArmLeft - 3.5} ${dimY + 3.5} l 7 -7 M ${xRight - 3.5} ${dimY + 3.5} l 7 -7`}
                stroke="var(--hero-bp-line)"
                strokeOpacity={0.75}
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />

              {/* Sparse '+' registration crosshairs */}
              {registrationTicks.map(([cx, cy]) => (
                <path
                  key={`tick-${cx}-${cy}`}
                  d={`M ${cx - 3.5} ${cy} h 7 M ${cx} ${cy - 3.5} v 7`}
                  stroke="var(--hero-bp-line)"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>

            {/* Layer 2: Official 3-piece ESTINAD Square-Kufic mark in quiet matte graphite */}
            <g data-layer="structure" className="pcb-structure">
              <g transform={`translate(${tx} ${MARK_TY}) scale(${MARK_SCALE})`}>
                {ESTINAD_MARK_PATHS.map((d) => (
                  <path
                    key={d}
                    d={d}
                    fill="var(--hero-bp-plane)"
                    stroke="var(--hero-bp-mark-stroke)"
                    strokeWidth={1}
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </g>
            </g>

            {/* Layer 3: Stepped 90-degree orthogonal channel traces + quiet CSS pulses */}
            <g data-layer="signal" className="pcb-signal">
              {/* Vertical spine-gap conduits */}
              <path
                d={upperGapPath}
                stroke="var(--hero-bp-line)"
                strokeWidth={1}
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={`M ${xArmLeft} 84 H ${xChannel - 16} V 0`}
                stroke="var(--hero-bp-line)"
                strokeWidth={1}
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={lowerGapPath}
                stroke="var(--hero-bp-line)"
                strokeWidth={1}
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={`M ${xArmLeft} 276 H ${xChannel - 16} V 360`}
                stroke="var(--hero-bp-line)"
                strokeWidth={1}
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
              />

              {isRtl ? (
                <>
                  {/* RTL inner crossbar channel traces contained inside the mark */}
                  <path
                    d={`M ${xChannel} 162 H 146 V 148 H 228 V 172 H 248`}
                    stroke="var(--hero-bp-line)"
                    strokeWidth={1}
                    strokeLinejoin="miter"
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    d={`M ${xChannel} 198 H 146 V 212 H 228 V 188 H 248`}
                    stroke="var(--hero-bp-line)"
                    strokeWidth={1}
                    strokeLinejoin="miter"
                    vectorEffect="non-scaling-stroke"
                  />
                  {/* RTL stepped conduits extending cleanly toward the left edge */}
                  <path
                    d="M 80 120 H 56 V 150 H 0"
                    stroke="var(--hero-bp-line)"
                    strokeWidth={1}
                    strokeLinejoin="miter"
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    d="M 80 180 H 44 V 168 H 0"
                    stroke="var(--hero-bp-line)"
                    strokeWidth={1}
                    strokeLinejoin="miter"
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    d="M 80 240 H 56 V 210 H 0"
                    stroke="var(--hero-bp-line)"
                    strokeWidth={1}
                    strokeLinejoin="miter"
                    vectorEffect="non-scaling-stroke"
                  />
                  <circle cx={80} cy={120} r={1.5} fill="var(--hero-bp-line)" />
                  <circle cx={80} cy={240} r={1.5} fill="var(--hero-bp-line)" />
                  <path
                    d="M 80 180 H 44 V 168 H 0"
                    className="hero-bp-pulse"
                    pathLength={1}
                    stroke="var(--hero-bp-accent)"
                    strokeWidth={1.15}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    d={upperGapPath}
                    className="hero-bp-pulse hero-bp-pulse-slow"
                    pathLength={1}
                    stroke="var(--hero-bp-accent)"
                    strokeWidth={1.15}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </>
              ) : (
                <>
                  {/* LTR inner crossbar channel conduits exiting right */}
                  <path
                    d={`M ${xChannel} 162 H 466 V 148 H 548 V 172 H 640`}
                    stroke="var(--hero-bp-line)"
                    strokeWidth={1}
                    strokeLinejoin="miter"
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    d="M 476 162 V 154 H 542 V 178 H 640"
                    stroke="var(--hero-bp-line)"
                    strokeWidth={1}
                    strokeLinejoin="miter"
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    d={`M ${xChannel} 198 H 466 V 212 H 548 V 188 H 640`}
                    stroke="var(--hero-bp-line)"
                    strokeWidth={1}
                    strokeLinejoin="miter"
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    d="M 476 198 V 206 H 542 V 182 H 640"
                    stroke="var(--hero-bp-line)"
                    strokeWidth={1}
                    strokeLinejoin="miter"
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    d="M 560 112 H 584 V 150 H 640"
                    stroke="var(--hero-bp-line)"
                    strokeWidth={1}
                    strokeLinejoin="miter"
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    d="M 560 248 H 584 V 210 H 640"
                    stroke="var(--hero-bp-line)"
                    strokeWidth={1}
                    strokeLinejoin="miter"
                    vectorEffect="non-scaling-stroke"
                  />
                  <circle cx={560} cy={112} r={1.5} fill="var(--hero-bp-line)" />
                  <circle cx={560} cy={248} r={1.5} fill="var(--hero-bp-line)" />
                  <path
                    d={`M ${xChannel} 162 H 466 V 148 H 548 V 172 H 640`}
                    className="hero-bp-pulse"
                    pathLength={1}
                    stroke="var(--hero-bp-accent)"
                    strokeWidth={1.15}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    d={`M ${xChannel} 198 H 466 V 212 H 548 V 188 H 640`}
                    className="hero-bp-pulse hero-bp-pulse-slow"
                    pathLength={1}
                    stroke="var(--hero-bp-accent)"
                    strokeWidth={1.15}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </>
              )}
            </g>

            {/* Layer 4: 4 crisp off-white micro-nodes with whisper-soft halos */}
            <g data-layer="focus" className="pcb-focus">
              {microNodes.map((n) => (
                <g key={`hero-node-${n.x}-${n.y}`} className={n.cls}>
                  <circle cx={n.x} cy={n.y} r={11} fill={`url(#${glowId})`} />
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={4}
                    stroke="var(--hero-bp-line)"
                    strokeOpacity={0.55}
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
