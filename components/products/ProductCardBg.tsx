"use client";

import { useId } from "react";
import type { ProductSlug } from "@/lib/i18n-config";
import { PRODUCT_ARTWORKS } from "./artworks";

/**
 * Animated 4-layer Orthogonal Blueprint SVG background rendered behind a product card.
 * Uses pure CSS variables/keyframes for theme adaptation, hover elevation, and RTL mirroring.
 */
export function ProductCardBg({
  slug,
  layout = "horizontal",
  className = "",
}: {
  slug: ProductSlug;
  layout?: "horizontal" | "top";
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = `pcb-grad-${slug}-${uid}`;
  const maskId = `pcb-mask-${slug}-${uid}`;
  const glowId = `pcb-glow-${slug}-${uid}`;

  const Artwork = PRODUCT_ARTWORKS[slug];
  const isTop = layout === "top";

  return (
    <div
      aria-hidden="true"
      className={`${
        isTop ? "pcb-root-top inset-x-0 top-0 h-44" : "pcb-root inset-0"
      } pcb-${slug} pointer-events-none absolute overflow-hidden select-none ${className}`}
    >
      <svg
        viewBox="0 0 640 360"
        preserveAspectRatio={isTop ? "xMaxYMid meet" : "xMaxYMid slice"}
        className="h-full w-full rtl:-scale-x-100"
        fill="none"
      >
        <defs>
          {isTop ? (
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="62%" stopColor="white" stopOpacity="0.9" />
              <stop offset="86%" stopColor="white" stopOpacity="0.2" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </linearGradient>
          ) : (
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="white" stopOpacity="0" />
              <stop offset="24%" stopColor="white" stopOpacity="0" />
              <stop offset="42%" stopColor="white" stopOpacity="0.48" />
              <stop offset="60%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="1" />
            </linearGradient>
          )}
          <mask id={maskId}>
            <rect width="640" height="360" fill={`url(#${gradId})`} />
          </mask>
          <radialGradient id={glowId}>
            <stop offset="0%" stopColor="var(--pcb-accent-glow)" stopOpacity="0.85" />
            <stop offset="55%" stopColor="var(--pcb-accent-glow)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--pcb-accent-glow)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g mask={`url(#${maskId})`}>
          <Artwork glowId={glowId} />
        </g>
      </svg>
    </div>
  );
}
