import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { Locale } from "@/lib/i18n-config";
import windows from "./retail-windows.json";

export type RetailAsset = "till" | "purchase" | "receive" | "stock" | "sell" | "understand";
export type VisualFormat = "mobile" | "desktop";

/** A rectangle of the raw capture, in its own pixels. */
type Rect = { x: number; y: number; w: number; h: number };

export type RetailVisualSource =
  | { kind: "enhanced"; src: string; ratio: number }
  | { kind: "raw"; src: string; ratio: number; rect: Rect; fit: "cover" | "contain"; size: { w: number; h: number } };

const RAW = { w: 1497, h: 988 };

/** Which raw capture each asset is cut from. */
const captureOf: Record<RetailAsset, string> = {
  till: "sell",
  purchase: "purchase",
  receive: "receive",
  stock: "stock",
  sell: "sell",
  understand: "understand",
};

/** Frame shapes: tall for the till on phones, 3:4 for other phone visuals, 16:9 on desktop. */
export function visualRatio(asset: RetailAsset, format: VisualFormat) {
  if (format === "desktop") return 16 / 9;
  return asset === "till" ? 9 / 16 : 3 / 4;
}

/** The part of each left-to-right capture that shows the function, sized to its frame. */
const ltrRects: Record<RetailAsset, Record<VisualFormat, Rect>> = {
  till: { mobile: { x: 1057, y: 150, w: 440, h: 782 }, desktop: { x: 57, y: 150, w: 1383, h: 778 } },
  purchase: { mobile: { x: 305, y: 140, w: 600, h: 800 }, desktop: { x: 300, y: 130, w: 1125, h: 633 } },
  receive: { mobile: { x: 305, y: 140, w: 600, h: 800 }, desktop: { x: 300, y: 130, w: 1125, h: 633 } },
  stock: { mobile: { x: 305, y: 130, w: 600, h: 800 }, desktop: { x: 300, y: 128, w: 1125, h: 633 } },
  sell: { mobile: { x: 262, y: 150, w: 600, h: 800 }, desktop: { x: 57, y: 150, w: 1018, h: 573 } },
  understand: { mobile: { x: 840, y: 140, w: 600, h: 800 }, desktop: { x: 300, y: 212, w: 1125, h: 633 } },
};

/** The Arabic order panel, which already shows prices in dinars the right way. */
const AR_CART: Rect = { x: 57, y: 150, w: 368, h: 782 };

/** Arabic slots that wait for a new till capture, because its product tiles still show DA. */
const HELD = new Set(["sell-ar-mobile", "sell-ar-desktop"]);

function mirror(r: Rect): Rect {
  return { ...r, x: RAW.w - r.x - r.w };
}

/** The app window inside each saved visual, so a product stage can show the window without its backdrop. */
function stageCrop(key: string, src: string, ratio: number): RetailVisualSource | null {
  const m = (windows as Record<string, { size: number[]; window: number[] }>)[key];
  if (!m) return null;
  const [x, y, w, h] = m.window;
  const size = { w: m.size[0], h: m.size[1] };
  // A wide window keeps its own shape; a tall one loses only its bottom, where lists continue.
  if (w / h >= ratio) return { kind: "raw", src, ratio: w / h, rect: { x, y, w, h }, fit: "cover", size };
  return { kind: "raw", src, ratio, rect: { x, y, w, h: w / ratio }, fit: "cover", size };
}

/** Picks the enhanced visual when it has been saved, otherwise frames the real capture. */
export function retailVisual(asset: RetailAsset, locale: Locale, format: VisualFormat, stage = false): RetailVisualSource {
  const ratio = visualRatio(asset, format);
  const key = `${asset}-${locale}-${format}`;
  const file = `/images/retail/nb/${key}.png`;
  if (fs.existsSync(path.join(process.cwd(), "public", file))) {
    return (stage && stageCrop(key, file, ratio)) || { kind: "enhanced", src: file, ratio };
  }
  const src = `/images/retail/raw/${captureOf[asset]}-${locale}.png`;
  if (locale === "ar" && HELD.has(key)) {
    // Until the new till capture exists, held slots show the enhanced Arabic order panel.
    const cart = "/images/retail/nb/till-ar-mobile.png";
    if (fs.existsSync(path.join(process.cwd(), "public", cart))) {
      return (stage && stageCrop("till-ar-mobile", cart, ratio)) || { kind: "enhanced", src: cart, ratio };
    }
    return { kind: "raw", src, ratio, rect: AR_CART, fit: "contain", size: RAW };
  }
  const base = ltrRects[asset][format];
  const rect = locale === "ar" ? mirror(base) : base;
  return { kind: "raw", src, ratio, rect, fit: "cover", size: RAW };
}

/** Whether a visual still needs its enhanced file, for the asset checklist. */
export function isHeld(asset: RetailAsset, locale: Locale, format: VisualFormat) {
  return HELD.has(`${asset}-${locale}-${format}`);
}

export type RetailFragment = "attention" | "kpis" | "chart" | "levels" | "receive";

/** Height of each focused UI piece per language; all are 1800 px wide. */
export const fragmentHeight: Record<RetailFragment, Record<Locale, number>> = {
  attention: { en: 1803, fr: 1418, ar: 1528 },
  kpis: { en: 867, fr: 868, ar: 882 },
  chart: { en: 912, fr: 867, ar: 937 },
  levels: { en: 866, fr: 926, ar: 936 },
  receive: { en: 997, fr: 811, ar: 1030 },
};

/** The focused UI piece for a language, when it has been saved. */
export function retailFragment(name: RetailFragment, locale: Locale) {
  const file = `/images/retail/frag/${name}-${locale}.png`;
  return fs.existsSync(path.join(process.cwd(), "public", file)) ? file : null;
}
