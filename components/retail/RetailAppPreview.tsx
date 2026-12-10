import { ProductMarkTile } from "@/components/Monogram";
import type { Locale } from "@/lib/i18n-config";

type PosItem = {
  sku: string;
  name: string;
  qty: number;
  unitPrice: number;
  stock: number;
};

type PosPreviewStrings = {
  windowTitle: string;
  hostStatus: string;
  shiftBadge: string;
  nav: string[];
  searchPlaceholder: string;
  ticketTitle: string;
  cashier: string;
  subtotal: string;
  total: string;
  tendered: string;
  change: string;
  settleCta: string;
  currency: string;
  stockLabel: string;
  items: PosItem[];
  catalog: { name: string; sku: string; price: number; stock: number }[];
};

const POS_COPY: Record<Locale, PosPreviewStrings> = {
  en: {
    windowTitle: "ESTINAD Retail",
    hostStatus: "Local host · Offline ready",
    shiftBadge: "Shift #014 · Open",
    nav: ["Point of Sale", "Products", "Inventory", "Receiving", "Shifts", "Reports"],
    searchPlaceholder: "Scan barcode or search product…",
    ticketTitle: "Current sale",
    cashier: "Counter 01 · Amina B.",
    subtotal: "Subtotal",
    total: "Total due",
    tendered: "Cash received",
    change: "Change",
    settleCta: "Settle & print receipt",
    currency: "DA",
    stockLabel: "in stock",
    items: [
      { sku: "61300421001", name: "Olive Oil 1L — Kabylie", qty: 2, unitPrice: 1150, stock: 34 },
      { sku: "61300891402", name: "Ground Coffee 250g", qty: 1, unitPrice: 680, stock: 58 },
      { sku: "61300120550", name: "Spring Water 6×1.5L", qty: 3, unitPrice: 240, stock: 92 },
    ],
    catalog: [
      { name: "Olive Oil 1L — Kabylie", sku: "61300421001", price: 1150, stock: 34 },
      { name: "Ground Coffee 250g", sku: "61300891402", price: 680, stock: 58 },
      { name: "Spring Water 6×1.5L", sku: "61300120550", price: 240, stock: 92 },
      { name: "Whole Milk UHT 1L", sku: "61300330118", price: 145, stock: 120 },
      { name: "Fine Semolina 5kg", sku: "61300774091", price: 540, stock: 41 },
      { name: "Dish Soap 750ml", sku: "61300519820", price: 290, stock: 27 },
    ],
  },
  fr: {
    windowTitle: "ESTINAD Retail",
    hostStatus: "Serveur local · Hors ligne prêt",
    shiftBadge: "Session #014 · Ouverte",
    nav: ["Caisse", "Produits", "Stock", "Réceptions", "Sessions", "Rapports"],
    searchPlaceholder: "Scanner un code-barres ou rechercher un article…",
    ticketTitle: "Vente en cours",
    cashier: "Caisse 01 · Amina B.",
    subtotal: "Sous-total",
    total: "Total à payer",
    tendered: "Espèces reçues",
    change: "Monnaie rendue",
    settleCta: "Encaisser et imprimer",
    currency: "DA",
    stockLabel: "en stock",
    items: [
      { sku: "61300421001", name: "Huile d'olive 1 L — Kabylie", qty: 2, unitPrice: 1150, stock: 34 },
      { sku: "61300891402", name: "Café moulu 250 g", qty: 1, unitPrice: 680, stock: 58 },
      { sku: "61300120550", name: "Eau minérale 6×1,5 L", qty: 3, unitPrice: 240, stock: 92 },
    ],
    catalog: [
      { name: "Huile d'olive 1 L — Kabylie", sku: "61300421001", price: 1150, stock: 34 },
      { name: "Café moulu 250 g", sku: "61300891402", price: 680, stock: 58 },
      { name: "Eau minérale 6×1,5 L", sku: "61300120550", price: 240, stock: 92 },
      { name: "Lait entier UHT 1 L", sku: "61300330118", price: 145, stock: 120 },
      { name: "Semoule fine 5 kg", sku: "61300774091", price: 540, stock: 41 },
      { name: "Liquide vaisselle 750 ml", sku: "61300519820", price: 290, stock: 27 },
    ],
  },
  ar: {
    windowTitle: "ESTINAD Retail",
    hostStatus: "خادم محلي · يعمل دون إنترنت",
    shiftBadge: "الوردية #014 · مفتوحة",
    nav: ["نقطة البيع", "المنتجات", "المخزون", "الاستلام", "الورديات", "التقارير"],
    searchPlaceholder: "امسح الباركود أو ابحث عن منتج…",
    ticketTitle: "البيع الحالي",
    cashier: "الصندوق 01 · أمينة ب.",
    subtotal: "المجموع الفرعي",
    total: "الإجمالي المستحق",
    tendered: "المبلغ المستلم",
    change: "الباقي",
    settleCta: "تسوية وطباعة الوصل",
    currency: "د.ج",
    stockLabel: "متوفر",
    items: [
      { sku: "61300421001", name: "زيت زيتون 1 لتر — القبائل", qty: 2, unitPrice: 1150, stock: 34 },
      { sku: "61300891402", name: "قهوة مطحونة 250 غ", qty: 1, unitPrice: 680, stock: 58 },
      { sku: "61300120550", name: "مياه معدنية 6×1.5 لتر", qty: 3, unitPrice: 240, stock: 92 },
    ],
    catalog: [
      { name: "زيت زيتون 1 لتر — القبائل", sku: "61300421001", price: 1150, stock: 34 },
      { name: "قهوة مطحونة 250 غ", sku: "61300891402", price: 680, stock: 58 },
      { name: "مياه معدنية 6×1.5 لتر", sku: "61300120550", price: 240, stock: 92 },
      { name: "حليب كامل الدسم 1 لتر", sku: "61300330118", price: 145, stock: 120 },
      { name: "سميد رقيق 5 كغ", sku: "61300774091", price: 540, stock: 41 },
      { name: "سائل غسيل 750 مل", sku: "61300519820", price: 290, stock: 27 },
    ],
  },
};

function fmtPrice(value: number, currency: string) {
  const num = value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${num} ${currency}`;
}

/**
 * Architectural ESTINAD Retail POS interface preview aligned with sahara_ui tokens.
 * Math is exact: 2×1150 (2300) + 1×680 (680) + 3×240 (720) = 3 700 DA; 4 000 - 3 700 = 300 DA.
 */
export function RetailPosPreview({ locale }: { locale: Locale }) {
  const c = POS_COPY[locale];
  const total = c.items.reduce((acc, item) => acc + item.qty * item.unitPrice, 0);
  const tendered = 4000;
  const change = tendered - total;

  return (
    <div className="bg-surface text-ink">
      {/* Desktop window chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <ProductMarkTile slug="retail" size="xs" />
          <span dir="ltr" className="text-xs font-semibold tracking-tight text-ink">
            {c.windowTitle}
          </span>
          <span className="hidden sm:inline-block text-xs text-muted">·</span>
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-600/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
            {c.hostStatus}
          </span>
        </div>
        <span className="font-mono text-[11px] text-muted">{c.shiftBadge}</span>
      </div>

      {/* Main app layout */}
      <div className="grid min-h-[380px] md:grid-cols-[176px_minmax(0,1fr)_minmax(260px,0.75fr)]">
        {/* Sidebar */}
        <aside className="hidden border-e border-line bg-surface p-3 md:flex md:flex-col">
          <ul className="space-y-1">
            {c.nav.map((label, idx) => (
              <li
                key={label}
                className={`flex items-center gap-2 rounded-[8px] px-3 py-2 text-xs ${
                  idx === 0
                    ? "bg-card font-medium text-ink shadow-card border border-line"
                    : "text-ink-secondary"
                }`}
              >
                {idx === 0 ? (
                  <span
                    className="h-3.5 w-[3px] rounded-full"
                    style={{ backgroundColor: "var(--color-product-retail)" }}
                    aria-hidden
                  />
                ) : null}
                <span>{label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto rounded-[8px] border border-line bg-card p-2.5 text-[11px] text-muted">
            {c.cashier}
          </div>
        </aside>

        {/* Product catalog grid */}
        <div className="bg-bg p-4 sm:p-5">
          <div className="flex items-center gap-2 rounded-[8px] border border-line bg-card px-3 py-2 text-xs text-muted">
            <span className="font-mono text-[11px] text-muted">⌘K</span>
            <span className="truncate">{c.searchPlaceholder}</span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {c.catalog.map((prod, idx) => (
              <div
                key={prod.sku}
                className={`flex flex-col rounded-[10px] border p-3 ${
                  idx < 3
                    ? "border-line-strong bg-card shadow-card"
                    : "border-line bg-card/80"
                }`}
              >
                <span className="font-mono text-[10px] text-muted">{prod.sku}</span>
                <span className="mt-1.5 text-xs font-medium leading-snug text-ink line-clamp-2">
                  {prod.name}
                </span>
                <div className="mt-auto flex items-baseline justify-between gap-2 pt-3">
                  <span className="font-mono text-xs font-semibold tabular-nums text-ink">
                    {fmtPrice(prod.price, c.currency)}
                  </span>
                  <span className="text-[10px] text-muted tabular-nums">
                    {prod.stock} {c.stockLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Checkout ticket pane */}
        <div className="flex flex-col border-t border-line bg-card p-4 sm:p-5 md:border-s md:border-t-0">
          <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
            <span className="text-sm font-semibold text-ink">{c.ticketTitle}</span>
            <span className="font-mono text-[11px] text-muted">#0048</span>
          </div>

          <ul className="mt-3 divide-y divide-line">
            {c.items.map((item) => (
              <li key={item.sku} className="flex items-start justify-between gap-3 py-2.5 text-xs">
                <div className="min-w-0">
                  <div className="font-medium text-ink truncate">{item.name}</div>
                  <div className="mt-0.5 font-mono text-[11px] text-muted tabular-nums">
                    {item.qty} × {fmtPrice(item.unitPrice, c.currency)}
                  </div>
                </div>
                <span className="shrink-0 font-mono font-medium tabular-nums text-ink">
                  {fmtPrice(item.qty * item.unitPrice, c.currency)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-auto border-t border-line pt-4 text-xs">
            <div className="flex justify-between text-ink-secondary">
              <span>{c.subtotal}</span>
              <span className="font-mono tabular-nums">{fmtPrice(total, c.currency)}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm font-semibold text-ink">
              <span>{c.total}</span>
              <span className="font-mono tabular-nums">{fmtPrice(total, c.currency)}</span>
            </div>
            <div className="mt-2.5 flex justify-between text-[11px] text-muted">
              <span>{c.tendered}</span>
              <span className="font-mono tabular-nums">{fmtPrice(tendered, c.currency)}</span>
            </div>
            <div className="mt-1 flex justify-between text-[11px] text-muted">
              <span>{c.change}</span>
              <span className="font-mono tabular-nums">{fmtPrice(change, c.currency)}</span>
            </div>
            <div className="mt-4 flex h-10 items-center justify-center rounded-[8px] bg-ink text-xs font-medium text-bg">
              {c.settleCta}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type LedgerStrings = {
  header: string;
  subHeader: string;
  shiftSummary: string;
  openingFloat: string;
  cashSales: string;
  expectedCash: string;
  countedCash: string;
  variance: string;
  varianceZero: string;
  columns: [string, string, string, string, string];
  rows: { time: string; item: string; type: string; delta: string; balance: string }[];
  currency: string;
};

const LEDGER_COPY: Record<Locale, LedgerStrings> = {
  en: {
    header: "Stock movement ledger & shift close",
    subHeader: "Every unit change is recorded in the local database with user and timestamp",
    shiftSummary: "Shift #014 · Cash count",
    openingFloat: "Opening float",
    cashSales: "Cash sales",
    expectedCash: "Expected cash",
    countedCash: "Counted cash",
    variance: "Variance",
    varianceZero: "0 DA · Balanced",
    columns: ["Time", "Product", "Movement", "Delta", "On hand"],
    rows: [
      { time: "09:14", item: "Olive Oil 1L — Kabylie", type: "PO #042 Received", delta: "+24", balance: "36" },
      { time: "10:42", item: "Olive Oil 1L — Kabylie", type: "Sale #0048", delta: "-2", balance: "34" },
      { time: "11:05", item: "Ground Coffee 250g", type: "Sale #0048", delta: "-1", balance: "58" },
      { time: "14:20", item: "Dish Soap 750ml", type: "Stock count", delta: "-1", balance: "27" },
    ],
    currency: "DA",
  },
  fr: {
    header: "Journal des mouvements de stock et clôture de session",
    subHeader: "Chaque variation de quantité est tracée sur la base locale avec opérateur et horodatage",
    shiftSummary: "Session #014 · Comptage caisse",
    openingFloat: "Fonds de caisse",
    cashSales: "Ventes espèces",
    expectedCash: "Attendu en caisse",
    countedCash: "Compté en caisse",
    variance: "Écart",
    varianceZero: "0 DA · Équilibré",
    columns: ["Heure", "Produit", "Mouvement", "Variation", "En stock"],
    rows: [
      { time: "09:14", item: "Huile d'olive 1 L — Kabylie", type: "Réception BC #042", delta: "+24", balance: "36" },
      { time: "10:42", item: "Huile d'olive 1 L — Kabylie", type: "Vente #0048", delta: "-2", balance: "34" },
      { time: "11:05", item: "Café moulu 250 g", type: "Vente #0048", delta: "-1", balance: "58" },
      { time: "14:20", item: "Liquide vaisselle 750 ml", type: "Inventaire", delta: "-1", balance: "27" },
    ],
    currency: "DA",
  },
  ar: {
    header: "سجل حركات المخزون وإغلاق الوردية",
    subHeader: "كل تغيير في الكمية مسجّل في القاعدة المحلية مع المستخدم والتوقيت",
    shiftSummary: "الوردية #014 · جرد الصندوق",
    openingFloat: "رصيد الافتتاح",
    cashSales: "مبيعات نقدية",
    expectedCash: "النقد المتوقع",
    countedCash: "النقد المعدود",
    variance: "الفارق",
    varianceZero: "0 د.ج · متطابق",
    columns: ["الوقت", "المنتج", "الحركة", "التغيير", "المتوفر"],
    rows: [
      { time: "09:14", item: "زيت زيتون 1 لتر — القبائل", type: "استلام أمر شراء #042", delta: "+24", balance: "36" },
      { time: "10:42", item: "زيت زيتون 1 لتر — القبائل", type: "بيع #0048", delta: "-2", balance: "34" },
      { time: "11:05", item: "قهوة مطحونة 250 غ", type: "بيع #0048", delta: "-1", balance: "58" },
      { time: "14:20", item: "سائل غسيل 750 مل", type: "جرد مخزون", delta: "-1", balance: "27" },
    ],
    currency: "د.ج",
  },
};

/**
 * Traceable stock ledger & balanced shift-close preview (15 000 + 84 600 = 99 600).
 */
export function RetailLedgerPreview({ locale }: { locale: Locale }) {
  const c = LEDGER_COPY[locale];

  return (
    <div className="bg-surface text-ink">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3 sm:px-5">
        <div>
          <div className="text-sm font-semibold text-ink">{c.header}</div>
          <div className="mt-0.5 text-xs text-muted">{c.subHeader}</div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-600/10 px-2.5 py-1 text-[11px] font-mono text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
          {c.varianceZero}
        </span>
      </div>

      <div className="grid gap-4 bg-bg p-4 sm:p-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(240px,0.75fr)]">
        {/* Movement table */}
        <div className="overflow-x-auto rounded-[10px] border border-line bg-card">
          <table className="w-full text-start text-xs">
            <thead>
              <tr className="border-b border-line bg-surface-2 text-[11px] font-mono uppercase tracking-[0.08em] text-muted">
                {c.columns.map((col) => (
                  <th key={col} className="px-3.5 py-2.5 text-start font-medium">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {c.rows.map((row, idx) => (
                <tr key={`${row.time}-${idx}`}>
                  <td className="px-3.5 py-2.5 font-mono text-muted tabular-nums">{row.time}</td>
                  <td className="px-3.5 py-2.5 font-medium text-ink">{row.item}</td>
                  <td className="px-3.5 py-2.5 text-ink-secondary">{row.type}</td>
                  <td className="px-3.5 py-2.5 font-mono font-medium tabular-nums text-ink">
                    {row.delta}
                  </td>
                  <td className="px-3.5 py-2.5 font-mono tabular-nums text-ink-secondary">
                    {row.balance}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Shift reconciliation card */}
        <div className="flex flex-col rounded-[10px] border border-line bg-card p-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            {c.shiftSummary}
          </div>
          <dl className="mt-4 space-y-2.5 text-xs">
            <div className="flex justify-between gap-2">
              <dt className="text-ink-secondary">{c.openingFloat}</dt>
              <dd className="font-mono tabular-nums text-ink">{fmtPrice(15000, c.currency)}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-ink-secondary">{c.cashSales}</dt>
              <dd className="font-mono tabular-nums text-ink">{fmtPrice(84600, c.currency)}</dd>
            </div>
            <div className="flex justify-between gap-2 border-t border-line pt-2.5 font-medium">
              <dt className="text-ink">{c.expectedCash}</dt>
              <dd className="font-mono tabular-nums text-ink">{fmtPrice(99600, c.currency)}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-ink-secondary">{c.countedCash}</dt>
              <dd className="font-mono tabular-nums text-ink">{fmtPrice(99600, c.currency)}</dd>
            </div>
            <div className="flex justify-between gap-2 border-t border-line pt-2.5">
              <dt className="text-ink-secondary">{c.variance}</dt>
              <dd className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                {fmtPrice(0, c.currency)}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
