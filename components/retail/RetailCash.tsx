import type { RetailLandingCopy } from "@/lib/dictionaries/retail-landing/en";
import { CountArt, OpenArt, ReportArt } from "./CashArt";
import { SectionCrosshairs } from "./DatumCrosshairs";
import { TwoTone } from "./TwoTone";

type Copy = RetailLandingCopy["pillars"];

const ART = [OpenArt, CountArt, ReportArt];

/** Amounts for the example close, in dinars: expected is 49,700 and the drawer is 200 short. */
const EXAMPLE = { float: 5000, sales: 48200, refunds: 1500, payIns: 0, payOuts: 2000, counted: 49500 };

/** A faint drafting grid behind each drawing. */
const GRID = {
  backgroundImage:
    "linear-gradient(rgb(8 9 10 / 0.045) 1px, transparent 1px), linear-gradient(90deg, rgb(8 9 10 / 0.045) 1px, transparent 1px)",
  backgroundSize: "16px 16px",
};

/** The cash shift as a timeline of three steps, then a worked example of the close. */
export function RetailCash({ copy, locale }: { copy: Copy; locale: string }) {
  const cash = copy.items[2];
  const nf = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US");
  const money = (n: number) => `${nf.format(n)} ${copy.ledger.currency}`;

  return (
    <section className="home-gap relative border-t border-line" aria-labelledby="cash-title">
      <SectionCrosshairs />
      <div className="container-wide">
        <TwoTone id="cash-title" strong={`${cash.title}.`} rest={cash.body} />
        {copy.cashIntro ? <p className="t-lead mt-5 max-w-3xl">{copy.cashIntro}</p> : null}

        <ol className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-4 lg:mt-16 lg:gap-5">
          {copy.cashSteps.map((s, i) => {
            const Art = ART[i];
            const last = i === copy.cashSteps.length - 1;
            return (
              <li key={s} className="group flex flex-col">
                {/* The shift rail: one stop per step, joined across the gaps. */}
                <div className="mb-4 flex items-center" aria-hidden="true">
                  <span className="num grid h-7 min-w-7 place-items-center rounded-full border border-[#4353b8]/40 bg-white px-2 text-xs font-medium text-[#4353b8]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {!last ? (
                    <span className="cash-rail ms-2 hidden h-px flex-1 sm:-me-4 sm:block lg:-me-5" />
                  ) : (
                    <span className="ms-2 hidden h-px flex-1 bg-gradient-to-r from-line to-transparent sm:block rtl:bg-gradient-to-l" />
                  )}
                </div>

                <div className="card flex flex-1 flex-col overflow-hidden transition-colors group-hover:border-[#4353b8]/35">
                  <div className="aspect-[320/150] border-b border-line bg-canvas/60 px-3 py-2" style={GRID}>
                    <Art />
                  </div>
                  <div className="p-6 sm:p-7">
                    <p className="text-lg font-medium tracking-tight text-ink">{s}</p>
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink-3">{copy.cashDetails[i]}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <Ledger copy={copy.ledger} money={money} />
      </div>
    </section>
  );
}

/** The close worked through line by line, the way the Z report adds it up. */
function Ledger({ copy, money }: { copy: Copy["ledger"]; money: (n: number) => string }) {
  const e = EXAMPLE;
  const expected = e.float + e.sales - e.refunds + e.payIns - e.payOuts;
  const diff = e.counted - expected;
  const terms: [string, string, number][] = [
    ["", copy.float, e.float],
    ["+", copy.sales, e.sales],
    ["−", copy.refunds, e.refunds],
    ["+", copy.payIns, e.payIns],
    ["−", copy.payOuts, e.payOuts],
  ];

  return (
    <div className="mt-5 overflow-hidden rounded-[20px] border border-line bg-card shadow-[var(--shadow-card)] lg:mt-6">
      <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-3.5">
        <p className="text-sm font-medium text-ink">{copy.title}</p>
        <span className="rounded-full border border-line bg-canvas px-2.5 py-0.5 text-xs font-medium text-ink-2">{copy.badge}</span>
      </div>
      <div className="grid gap-6 px-6 py-5 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-5">
          {terms.map(([op, label, value]) => (
            <div key={label} className="min-w-0">
              <dt className="truncate text-xs text-ink-3">{label}</dt>
              <dd className="mt-1 text-sm font-medium tabular-nums text-ink">
                {op ? <span className="me-1 text-ink-3">{op}</span> : null}
                {money(value)}
              </dd>
            </div>
          ))}
        </dl>
        <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
          {[
            [copy.expected, money(expected), "text-[#4353b8]"],
            [copy.counted, money(e.counted), "text-ink"],
            [copy.difference, `${diff < 0 ? "−" : "+"}${money(Math.abs(diff))}`, "text-[#b42318]"],
          ].map(([label, value, tone]) => (
            <div key={label} className="bg-white px-4 py-3">
              <dt className="whitespace-nowrap text-xs text-ink-3">{label}</dt>
              <dd className={`mt-1 whitespace-nowrap text-sm font-semibold tabular-nums ${tone}`}>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
