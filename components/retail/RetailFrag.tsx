import Image from "next/image";
import type { Locale } from "@/lib/i18n-config";
import { fragmentHeight, retailFragment, type RetailFragment } from "@/lib/media/retail";

/** One focused piece of the real Retail interface, or the fallback when that language has none yet. */
export function RetailFrag({
  name,
  locale,
  alt,
  sizes,
  eager,
  fallback = null,
  className = "",
}: {
  name: RetailFragment;
  locale: Locale;
  alt: string;
  sizes: string;
  eager?: boolean;
  fallback?: React.ReactNode;
  className?: string;
}) {
  const src = retailFragment(name, locale);
  if (!src) return fallback;
  const w = 1800;
  const h = fragmentHeight[name][locale];
  return (
    <Image
      src={src}
      alt={alt}
      width={w}
      height={h}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={`h-auto w-full drop-shadow-[0_18px_40px_rgb(8_9_10/0.10)] ${className}`}
    />
  );
}
