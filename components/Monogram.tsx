import type { SVGProps } from "react";

/**
 * ESTINAD master geometric E mark — mathematically exact 64×64 integer grid
 * from docs/marketing/logo/estinad-mark-{light,dark}.svg.
 * Uses `currentColor` so it adapts cleanly to light, dark, and inverse surfaces.
 */
export function Monogram({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden={props["aria-label"] ? undefined : true}
      className={`inline-block shrink-0 ${className ?? "h-6 w-6"}`}
      {...props}
    >
      <g fill="currentColor">
        <path d="M12 11H18V29H43V35H18V53H12Z" />
        <path d="M21 4H52V21H30V15H46V10H27V26H21Z" />
        <path d="M21 38H27V54H46V49H30V43H52V60H21Z" />
      </g>
    </svg>
  );
}

export type BrandProductKey =
  | "master"
  | "retail"
  | "restaurant"
  | "distribution"
  | "van"
  | "central"
  | "menu"
  | "control";

/**
 * Official ESTINAD product accent palette (Brand Architecture Guide §3).
 * Used ONLY for product mark tiles and badges — never page/card backgrounds or primary CTAs.
 */
export const PRODUCT_BRAND_ACCENTS: Record<
  BrandProductKey,
  {
    tileBg: string;
    markColor: string;
    borderColor?: string;
    darkTextAccent: string;
    lightTextAccent: string;
  }
> = {
  master: {
    tileBg: "#0A0A0B",
    markColor: "#FFFFFF",
    darkTextAccent: "#FAFAFA",
    lightTextAccent: "#0A0A0B",
  },
  retail: {
    tileBg: "#4353B8",
    markColor: "#FFFFFF",
    darkTextAccent: "#6B7CE6",
    lightTextAccent: "#4353B8",
  },
  restaurant: {
    tileBg: "#B85134",
    markColor: "#FFFFFF",
    darkTextAccent: "#DC7659",
    lightTextAccent: "#B85134",
  },
  distribution: {
    tileBg: "#1E6B5E",
    markColor: "#FFFFFF",
    darkTextAccent: "#3EA08F",
    lightTextAccent: "#1E6B5E",
  },
  van: {
    tileBg: "#0F0F10",
    markColor: "#FFFFFF",
    borderColor: "#3EA08F",
    darkTextAccent: "#3EA08F",
    lightTextAccent: "#1E6B5E",
  },
  central: {
    tileBg: "#3E5066",
    markColor: "#FFFFFF",
    darkTextAccent: "#7B93B0",
    lightTextAccent: "#3E5066",
  },
  menu: {
    tileBg: "#0A0A0B",
    markColor: "#FFFFFF",
    borderColor: "rgba(255,255,255,0.18)",
    darkTextAccent: "#FAFAFA",
    lightTextAccent: "#0A0A0B",
  },
  control: {
    tileBg: "#27272A",
    markColor: "#D4D4D8",
    darkTextAccent: "#D4D4D8",
    lightTextAccent: "#27272A",
  },
};

export function resolveBrandProductKey(slug: string): BrandProductKey {
  if (
    slug === "retail" ||
    slug === "restaurant" ||
    slug === "distribution" ||
    slug === "van" ||
    slug === "central" ||
    slug === "menu" ||
    slug === "control"
  ) {
    return slug;
  }
  return "master";
}

/**
 * Product mark tile: rounded square + ~24% safe inset padding + centered SVG E mark
 * in the product's official Brand Architecture accent color.
 */
export function ProductMarkTile({
  slug,
  size = "md",
  className,
}: {
  slug: string;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const key = resolveBrandProductKey(slug);
  const spec = PRODUCT_BRAND_ACCENTS[key];

  const dims =
    size === "xs"
      ? "h-7 w-7 rounded-[7px] p-[5px]"
      : size === "sm"
        ? "h-9 w-9 rounded-[9px] p-[7px]"
        : size === "lg"
          ? "h-12 w-12 rounded-[12px] p-[9px]"
          : "h-10 w-10 rounded-[10px] p-[8px]";

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] ${dims} ${className ?? ""}`}
      style={{
        backgroundColor: spec.tileBg,
        color: spec.markColor,
        border: spec.borderColor
          ? `1.5px solid ${spec.borderColor}`
          : "1px solid rgba(255,255,255,0.10)",
      }}
      aria-hidden
    >
      <Monogram className="h-full w-full" />
    </span>
  );
}

/**
 * Master horizontal wordmark lockup: [ Mark ] ESTINAD [Descriptor?]
 * Always LTR internally so the mark + ALL-CAPS Latin wordmark preserve lockup grammar in AR.
 */
export function Logo({
  className,
  showWordmark = true,
  variant = "default",
  productDescriptor,
}: {
  className?: string;
  showWordmark?: boolean;
  /** `inverse` — light-on-dark (or inverted) lockup for inverse surfaces like the footer. */
  variant?: "default" | "inverse";
  productDescriptor?: string;
}) {
  const tone = variant === "inverse" ? "text-inv-fg" : "text-ink";
  const mutedTone = variant === "inverse" ? "text-inv-fg-dim" : "text-ink-secondary";

  if (!showWordmark) {
    return <Monogram className={`${tone} ${className ?? "h-6 w-6"}`} />;
  }

  return (
    <span
      dir="ltr"
      className={`inline-flex items-center gap-2.5 select-none ${tone} ${className ?? "h-6"}`}
    >
      <Monogram className="h-full w-auto aspect-square" />
      <span className="font-sans text-[1.0625rem] font-semibold leading-none tracking-[0.16em] uppercase">
        ESTINAD
      </span>
      {productDescriptor ? (
        <span className={`font-sans text-[1.0625rem] font-normal leading-none tracking-tight ${mutedTone}`}>
          {productDescriptor}
        </span>
      ) : null}
    </span>
  );
}
