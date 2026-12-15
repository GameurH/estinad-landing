import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/dictionaries/types";
import type { HardwareKitDefinition } from "@/lib/hardware";

/** One tested kit: photo, purpose, the products it serves and a quote link. */
export function KitCard({
  kit,
  copy,
  labels,
  productNames,
  href,
  quoteHref,
}: {
  kit: HardwareKitDefinition;
  copy: Dictionary["hardware"]["kits"][HardwareKitDefinition["slug"]];
  labels: Dictionary["hardware"]["kitsSection"];
  productNames: Record<string, string>;
  href: string;
  quoteHref: string;
}) {
  const related = kit.relatedProducts.map((s) => productNames[s]).filter(Boolean);
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <Link href={href} className="relative block aspect-[4/3] overflow-hidden bg-panel" tabIndex={-1} aria-hidden>
        <Image src={kit.media.hero.src} alt="" fill sizes="(max-width: 767px) 92vw, 560px" className="object-cover" />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="num text-xs text-ink-3">{kit.glyph} · {labels.configuredLabel}</p>
        <h3 className="t-h3 mt-2">
          <Link href={href} className="hover:underline">{copy.name}</Link>
        </h3>
        <p className="mt-2 text-[0.9375rem] text-ink-2">{copy.tagline}</p>
        {related.length ? <p className="mt-3 text-sm text-ink-3">{labels.worksWithLabel}: {related.join(" · ")}</p> : null}
        <div className="mt-auto flex flex-col gap-2 pt-5 sm:flex-row">
          <Link href={href} className="btn btn-secondary">{labels.viewDetails}</Link>
          <Link href={quoteHref} className="btn btn-primary">{copy.cta}</Link>
        </div>
      </div>
    </article>
  );
}
