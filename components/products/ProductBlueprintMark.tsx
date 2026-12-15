import type { AppIconSlug } from "@/components/brand/AppIcon";

/** Official 3-piece ESTINAD Square-Kufic mark geometry (64×64 integer grid). */
const ESTINAD_MARK_PATHS = [
  "M12 11H18V29H43V35H18V53H12Z",
  "M21 4H52V21H30V15H46V10H27V26H21Z",
  "M21 38H27V54H46V49H30V43H52V60H21Z",
] as const;

const GRID_LINES = [12, 24, 36] as const;

function ProductGutterSignature({ slug }: { slug: AppIconSlug }) {
  switch (slug) {
    case "retail":
      return (
        <>
          <path
            d="M 42.5 15 v 4 M 42.5 22 v 4 M 42.5 29 v 4"
            stroke="var(--pcb-accent)"
            strokeOpacity={0.45}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
          <circle cx={42.5} cy={24} r={3.2} fill="var(--pcb-accent)" fillOpacity={0.18} />
          <circle cx={42.5} cy={24} r={1.35} fill="var(--pcb-accent)" />
        </>
      );
    case "restaurant":
      return (
        <>
          <path
            d="M 40 18 H 44.5 M 40 30 H 44.5"
            stroke="var(--pcb-accent)"
            strokeOpacity={0.5}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
          <circle cx={42.5} cy={18} r={3.2} fill="var(--pcb-accent)" fillOpacity={0.18} />
          <circle cx={42.5} cy={18} r={1.35} fill="var(--pcb-accent)" />
        </>
      );
    case "distribution":
    case "van":
      return (
        <>
          <circle cx={41} cy={7} r={2.8} fill="var(--pcb-accent)" fillOpacity={0.18} />
          <circle cx={41} cy={7} r={1.25} fill="var(--pcb-accent)" />
          <circle cx={7} cy={41} r={2.8} fill="var(--pcb-accent)" fillOpacity={0.18} />
          <circle cx={7} cy={41} r={1.25} fill="var(--pcb-accent)" />
        </>
      );
    case "central":
      return (
        <>
          <path
            d="M 24 3.5 V 7.5 M 24 40.5 V 44.5"
            stroke="var(--pcb-accent)"
            strokeOpacity={0.55}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
          <circle cx={24} cy={6.5} r={2.8} fill="var(--pcb-accent)" fillOpacity={0.18} />
          <circle cx={24} cy={6.5} r={1.25} fill="var(--pcb-accent)" />
        </>
      );
    case "menu":
    case "estinad":
    default:
      return (
        <>
          <circle cx={41} cy={7} r={2.6} fill="var(--pcb-accent)" fillOpacity={0.16} />
          <circle cx={41} cy={7} r={1.2} fill="var(--pcb-accent)" />
          <circle cx={7} cy={41} r={2.6} fill="var(--pcb-accent)" fillOpacity={0.16} />
          <circle cx={7} cy={41} r={1.2} fill="var(--pcb-accent)" />
        </>
      );
  }
}

/**
 * Theme-adaptive Orthogonal Blueprint emblem badge for ESTINAD products.
 * Renders the exact upright 3-piece Square-Kufic E mark over a 12px blueprint micro-grid,
 * corner datum brackets, and a subtle product-specific outer-gutter signature.
 */
export function ProductBlueprintMark({
  slug,
  size = 44,
  className = "",
}: {
  slug: AppIconSlug;
  size?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`pcb-${slug} pcb-mark-tile relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[10px] border ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 48 48" className="size-full" fill="none">
        {/* 12px blueprint micro-grid */}
        <g>
          {GRID_LINES.map((pos) => (
            <g key={`mg-${pos}`}>
              <line
                x1={pos}
                y1={0}
                x2={pos}
                y2={48}
                stroke="var(--pcb-grid)"
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1={0}
                y1={pos}
                x2={48}
                y2={pos}
                stroke="var(--pcb-grid)"
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
            </g>
          ))}
        </g>

        {/* 4 L-shaped datum corner registration brackets */}
        <path
          d="M 4.5 9 V 4.5 H 9"
          className="pcb-bracket pcb-bracket-tl"
          stroke="var(--pcb-accent)"
          strokeOpacity={0.55}
          strokeWidth={1}
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 39 4.5 H 43.5 V 9"
          className="pcb-bracket pcb-bracket-tr"
          stroke="var(--pcb-accent)"
          strokeOpacity={0.55}
          strokeWidth={1}
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 4.5 39 V 43.5 H 9"
          className="pcb-bracket pcb-bracket-bl"
          stroke="var(--pcb-accent)"
          strokeOpacity={0.55}
          strokeWidth={1}
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M 39 43.5 H 43.5 V 39"
          className="pcb-bracket pcb-bracket-br"
          stroke="var(--pcb-accent)"
          strokeOpacity={0.55}
          strokeWidth={1}
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />

        {/* Per-product outer-gutter hairline signature */}
        <ProductGutterSignature slug={slug} />

        {/* Official upright 3-piece ESTINAD Square-Kufic E mark */}
        <g transform="translate(11.2 11.2) scale(0.4)" fill="var(--pcb-accent)">
          {ESTINAD_MARK_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </svg>
    </span>
  );
}
