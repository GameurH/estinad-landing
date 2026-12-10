import Image from "next/image";
import type { Locale } from "@/lib/i18n-config";
import { productVisualSrc, type ProductVisualAsset } from "@/lib/product-media";

type Stage = { id: string; title: string };

type Props = {
  locale: Locale;
  stages: Stage[];
  assets: Partial<Record<string, ProductVisualAsset>>;
  activeId: string;
};

/** Real app screens for each workflow step, cross-fading as the active step changes. */
export function RetailWorkflowCapture({ locale, stages, assets, activeId }: Props) {
  const shown = stages.filter((stage) => assets[stage.id]);
  const first = assets[shown[0]?.id ?? ""];
  if (!first) return null;

  return (
    <div className="relative">
      {/* Invisible first frame keeps the box at the screenshot's aspect ratio. */}
      <div
        aria-hidden
        className="invisible w-full"
        style={{ aspectRatio: `${first.width} / ${first.height}` }}
      />
      {shown.map((stage, i) => {
        const asset = assets[stage.id]!;
        const active = stage.id === activeId;
        return (
          <Image
            key={stage.id}
            src={productVisualSrc(asset, locale)}
            alt={active ? stage.title : ""}
            aria-hidden={!active}
            width={asset.width}
            height={asset.height}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 55vw, 760px"
            loading={i === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 h-auto w-full select-none transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
              active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-1.5 opacity-0"
            }`}
          />
        );
      })}
    </div>
  );
}
