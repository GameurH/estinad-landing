import type { ProductStatus } from "@/lib/i18n-config";

const dot: Record<ProductStatus, string> = {
  available: "bg-success",
  beta: "bg-info",
  development: "bg-warning",
  coming_soon: "bg-ink-3",
  planned: "bg-ink-3",
};

/** Small pill that states where a product stands, from available to planned. */
export function StatusPill({ status, label, className = "" }: { status: ProductStatus; label: string; className?: string }) {
  return (
    <span className={`pill ${className}`}>
      <span aria-hidden className={`size-1.5 rounded-full ${dot[status]}`} />
      {label}
    </span>
  );
}
