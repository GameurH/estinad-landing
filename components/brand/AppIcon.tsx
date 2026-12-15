/* eslint-disable @next/next/no-img-element */
export type AppIconSlug = "estinad" | "retail" | "restaurant" | "distribution" | "central" | "menu" | "van";

/** Official app icon for a product, with the platform corner rounding. */
export function AppIcon({ slug, size = 40, className = "" }: { slug: AppIconSlug; size?: number; className?: string }) {
  return (
    <img
      src={`/brand/icons/${slug}.svg`}
      alt=""
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
      style={{ borderRadius: size * 0.225 }}
    />
  );
}
