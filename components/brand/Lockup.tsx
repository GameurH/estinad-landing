/* eslint-disable @next/next/no-img-element */
export type LockupProduct = "retail" | "restaurant" | "distribution" | "central" | "menu";

const widths: Record<LockupProduct | "estinad", number> = {
  estinad: 268,
  retail: 380,
  restaurant: 481,
  distribution: 489,
  central: 412,
  menu: 384,
};

/** Official ESTINAD lockup, switching to the white artwork on dark pages. */
export function Lockup({
  product,
  height = 22,
  className = "",
}: {
  product?: LockupProduct;
  height?: number;
  className?: string;
}) {
  const key = product ?? "estinad";
  const base = product ? `/brand/lockups/estinad-${product}` : "/brand/estinad-wordmark";
  const width = Math.round((widths[key] / 64) * height);
  const alt = product ? `ESTINAD ${product.charAt(0).toUpperCase()}${product.slice(1)}` : "ESTINAD";
  return (
    <span dir="ltr" className={`inline-flex shrink-0 ${className}`} style={{ width, height }}>
      <img src={`${base}-light.svg`} alt={alt} width={width} height={height} className="on-light block" />
      <img src={`${base}-dark.svg`} alt={alt} width={width} height={height} className="on-dark block" />
    </span>
  );
}
