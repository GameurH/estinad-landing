import type { Locale } from "@/lib/i18n-config";
import { money, type HomeV4Copy } from "@/lib/dictionaries/home-v4";
import { Chip, WindowFrame } from "./WindowFrame";

type Ui = HomeV4Copy["distribution"]["ui"];

const rowTones = ["success", "warning", "info", "neutral"] as const;

/** The depot command center with the van app on a phone beside it. */
export function DistributionPanel({ ui, locale, currency }: { ui: Ui; locale: Locale; currency: string }) {
  return (
    <div className="relative">
      <WindowFrame app="distribution" title="ESTINAD Distribution" status={<span className="text-xs text-ink-3">{ui.depot}</span>}>
        <div className="p-4 sm:p-5">
          <ul className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">
            {ui.kpis.map((k) => (
              <li key={k.label} className="rounded-lg border border-[#26262a] bg-[#161618] p-3">
                <p className="truncate text-[0.6875rem] text-ink-3">{k.label}</p>
                <p className="num mt-1 text-2xl font-medium text-ink">{k.value}</p>
                <p className="mt-0.5 truncate text-[0.6875rem] text-ink-2">{k.note}</p>
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-lg border border-[#26262a] bg-[#161618] sm:me-[200px] lg:me-[220px]">
            <p className="border-b border-[#26262a] px-3 py-2.5 text-xs font-medium text-ink">{ui.ops}</p>
            <ul>
              {ui.rows.map((r, i) => (
                <li key={r.route} className="flex items-center justify-between gap-3 border-b border-[#1f1f22] px-3 py-2.5 text-xs last:border-b-0">
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span className="num text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                    <span className="truncate text-ink">
                      {ui.van} {String(i + 1).padStart(2, "0")} · {r.route}
                    </span>
                  </span>
                  <Chip tone={rowTones[i]}>{r.status}</Chip>
                </li>
              ))}
            </ul>
          </div>
          <div className="h-16 sm:h-28" aria-hidden />
        </div>
      </WindowFrame>

      <div className="absolute end-3 top-[184px] hidden w-[190px] rounded-[26px] border border-[#2c2c31] bg-[#0b0b0c] p-2 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)] sm:block lg:end-5 lg:w-[205px]">
        <div className="rounded-[20px] bg-[#121214] p-3">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#2a2a2e]" aria-hidden />
          <div className="flex items-center justify-between">
            <span className="text-[0.6875rem] text-ink-3">{ui.phone.stop}</span>
            <Chip tone="warning">{ui.phone.offline}</Chip>
          </div>
          <p className="mt-3 text-sm font-medium text-ink">{ui.phone.customer}</p>
          <p className="mt-4 text-[0.6875rem] text-ink-3">{ui.phone.sale}</p>
          <p className="num text-xl font-medium text-ink">{money(locale, ui.phone.amount, currency)}</p>
          <span className="mt-4 block rounded-lg bg-[#1e6b5e] py-2 text-center text-xs font-medium text-white">{ui.phone.confirm}</span>
          <p className="mt-3 text-[0.625rem] leading-4 text-ink-3">{ui.phone.note}</p>
        </div>
      </div>
    </div>
  );
}
