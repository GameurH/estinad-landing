import type { Locale } from "@/lib/i18n-config";
import { money, type HomeV4Copy } from "@/lib/dictionaries/home-v4";
import { TicketPrint } from "./TicketPrint";
import { WindowFrame } from "./WindowFrame";

type Ui = HomeV4Copy["restaurant"]["ui"];

/** The Restaurant counter order beside the kitchen ticket it prints. */
export function RestaurantPanel({ ui, locale, currency }: { ui: Ui; locale: Locale; currency: string }) {
  const total = ui.items.reduce((sum, i) => sum + i.qty * i.price, 0);
  return (
    <WindowFrame app="restaurant" title="ESTINAD Restaurant" status={<span className="num text-xs text-ink-3">#047</span>}>
      <div className="grid gap-6 p-4 sm:grid-cols-[1fr_minmax(0,240px)] sm:p-6">
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-ink">{ui.order}</p>
            <div className="flex rounded-lg border border-line p-0.5 text-xs">
              <span className="rounded-md px-2.5 py-1 text-ink-3">{ui.dineIn}</span>
              <span className="rounded-md bg-[#b85134] px-2.5 py-1 text-white">{ui.takeaway}</span>
            </div>
          </div>
          <ul className="mt-5 grid gap-3">
            {ui.items.map((i) => (
              <li key={i.name} className="flex items-center justify-between gap-3 rounded-lg border border-[#26262a] bg-[#161618] px-3 py-2.5 text-sm">
                <span className="flex min-w-0 items-center gap-3">
                  <span className="num grid size-6 shrink-0 place-items-center rounded bg-[#232326] text-xs text-ink">{i.qty}</span>
                  <span className="truncate text-ink">{i.name}</span>
                </span>
                <span className="num shrink-0 text-xs text-ink-2">{money(locale, i.qty * i.price, currency)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
            <span className="text-sm text-ink-2">{ui.total}</span>
            <span className="num rounded-md bg-[#b85134] px-4 py-2 text-sm font-medium text-white">
              {ui.pay} {money(locale, total, currency)}
            </span>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-t-md pb-2">
          <div aria-hidden className="relative z-10 h-2 rounded-full bg-[#2a2a2e]" />
          <TicketPrint>
            <div className="num mx-2 bg-[#f2f1ec] px-4 pb-6 pt-4 text-[0.75rem] leading-5 text-[#141414] [clip-path:polygon(0_0,100%_0,100%_calc(100%-6px),95%_100%,90%_calc(100%-6px),85%_100%,80%_calc(100%-6px),75%_100%,70%_calc(100%-6px),65%_100%,60%_calc(100%-6px),55%_100%,50%_calc(100%-6px),45%_100%,40%_calc(100%-6px),35%_100%,30%_calc(100%-6px),25%_100%,20%_calc(100%-6px),15%_100%,10%_calc(100%-6px),5%_100%,0_calc(100%-6px))]">
              <p className="text-center text-sm font-bold tracking-[0.2em]">{ui.ticket}</p>
              <p className="mt-1 flex justify-between">
                <span>#047 · {ui.takeaway}</span>
                <span>12:41</span>
              </p>
              <p aria-hidden className="my-2 overflow-hidden whitespace-nowrap text-[#8a8a8a]">- - - - - - - - - - - - - - - - - - - -</p>
              <ul className="grid gap-1">
                {ui.items.map((i) => (
                  <li key={i.name} className="flex gap-2">
                    <span className="font-bold">{i.qty}×</span>
                    <span>{i.name}</span>
                  </li>
                ))}
              </ul>
              <p aria-hidden className="my-2 overflow-hidden whitespace-nowrap text-[#8a8a8a]">- - - - - - - - - - - - - - - - - - - -</p>
              <p className="text-center">ESTINAD Restaurant</p>
            </div>
          </TicketPrint>
        </div>
      </div>
    </WindowFrame>
  );
}
