import Image from "next/image";
import type { Locale } from "@/lib/i18n-config";
import { retailVisual, type RetailAsset, type RetailVisualSource, type VisualFormat } from "@/lib/media/retail";

type Hint = { mobileVw?: number; desktopPx?: number };

/** One framed Retail visual for a single format. */
function Frame({
  source,
  alt,
  eager,
  sizes,
  bare = false,
  className = "",
}: {
  source: RetailVisualSource;
  alt: string;
  eager?: boolean;
  sizes: (scale: number) => string;
  bare?: boolean;
  className?: string;
}) {
  const loading = eager ? "eager" : "lazy";
  if (source.kind === "enhanced") {
    return (
      <div className={`relative w-full ${className}`} style={{ aspectRatio: source.ratio }}>
        <Image
          src={source.src}
          alt={alt}
          fill
          sizes={sizes(1)}
          loading={loading}
          fetchPriority={eager ? "high" : undefined}
          className="object-contain drop-shadow-[0_24px_48px_rgb(8_9_10/0.16)]"
        />
      </div>
    );
  }
  const { rect, size } = source;
  const r = rect.w / rect.h;
  const inner =
    source.fit === "contain"
      ? r < source.ratio
        ? { height: "100%", width: `${(r / source.ratio) * 100}%` }
        : { width: "100%", height: `${(source.ratio / r) * 100}%` }
      : { width: "100%", height: "100%" };
  return (
    <div
      className={`relative w-full overflow-hidden bg-[#f9f9fa] ${bare ? "" : "rounded-[16px] shadow-[var(--shadow-media)] ring-1 ring-line"} ${className}`}
      style={{ aspectRatio: source.ratio }}
    >
      <div className="absolute inset-0 m-auto overflow-hidden" style={inner}>
        <Image
          src={source.src}
          alt={alt}
          width={size.w}
          height={size.h}
          sizes={sizes(size.w / rect.w)}
          loading={loading}
          fetchPriority={eager ? "high" : undefined}
          className="absolute max-w-none select-none"
          style={{
            left: `${(-rect.x / rect.w) * 100}%`,
            top: `${(-rect.y / rect.h) * 100}%`,
            width: `${(size.w / rect.w) * 100}%`,
            height: `${(size.h / rect.h) * 100}%`,
          }}
        />
      </div>
    </div>
  );
}

/** Retail visual in its phone shape below 1024 px and its desktop shape above, or one fixed shape. */
export function RetailVisual({
  asset,
  locale,
  alt,
  format = "responsive",
  eager = false,
  hint = {},
  bare = false,
  className = "",
}: {
  asset: RetailAsset;
  locale: Locale;
  alt: string;
  format?: VisualFormat | "responsive";
  eager?: boolean;
  hint?: Hint;
  /** Leaves out the frame when a ProductStage already provides one. */
  bare?: boolean;
  className?: string;
}) {
  const vw = hint.mobileVw ?? 92;
  const px = hint.desktopPx ?? 640;
  const mobileSizes = (s: number) => `(max-width: 1023px) ${Math.round(vw * s)}vw, ${Math.round(px * s)}px`;
  const desktopSizes = (s: number) => `${Math.round(px * s)}px`;
  if (format !== "responsive") {
    return (
      <Frame
        source={retailVisual(asset, locale, format, bare)}
        alt={alt}
        eager={eager}
        sizes={format === "mobile" ? mobileSizes : desktopSizes}
        bare={bare}
        className={className}
      />
    );
  }
  return (
    <div className={className}>
      <Frame source={retailVisual(asset, locale, "mobile")} alt={alt} eager={eager} sizes={mobileSizes} className="lg:hidden" />
      <Frame source={retailVisual(asset, locale, "desktop")} alt={alt} sizes={desktopSizes} className="hidden lg:block" />
    </div>
  );
}
