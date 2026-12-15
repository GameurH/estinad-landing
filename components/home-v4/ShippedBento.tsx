import { Reveal } from "@/components/motion/Reveal";
import type { HomeV4Copy } from "@/lib/dictionaries/home-v4";

type Copy = HomeV4Copy["shipped"];

function DayClose({ ui }: { ui: Copy["ui"] }) {
  const rows = [
    { label: ui.cash, expected: "84,200", counted: "84,000", gap: "−200", warn: true },
    { label: ui.stock, expected: "312", counted: "312", gap: "0", warn: false },
  ];
  return (
    <table className="w-full max-w-sm text-xs">
      <thead>
        <tr className="text-ink-3">
          <th className="pb-2 text-start font-normal" />
          <th className="pb-2 text-end font-normal">{ui.expected}</th>
          <th className="pb-2 text-end font-normal">{ui.counted}</th>
          <th className="pb-2 text-end font-normal">{ui.gap}</th>
        </tr>
      </thead>
      <tbody className="num">
        {rows.map((r) => (
          <tr key={r.label} className="border-t border-line">
            <td className="py-2.5 font-sans text-ink">{r.label}</td>
            <td className="py-2.5 text-end text-ink-2">{r.expected}</td>
            <td className="py-2.5 text-end text-ink-2">{r.counted}</td>
            <td className={`py-2.5 text-end ${r.warn ? "text-amber-300" : "text-ink-3"}`}>{r.gap}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Palette({ ui }: { ui: Copy["ui"] }) {
  return (
    <div className="w-full max-w-sm rounded-lg border border-line bg-[#0e0e10] text-xs">
      <div className="flex items-center justify-between border-b border-line px-3 py-2.5">
        <span className="text-ink">
          {ui.search}
          <span className="ms-0.5 inline-block h-3.5 w-px translate-y-0.5 bg-ink" aria-hidden />
        </span>
        <kbd className="num rounded border border-line px-1.5 text-[0.625rem] text-ink-3">⌘K</kbd>
      </div>
      <ul className="p-1">
        {ui.results.map((r, i) => (
          <li key={r} className={`rounded-md px-2.5 py-2 ${i === 0 ? "bg-[#1c1c1f] text-ink" : "text-ink-2"}`}>
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Toggles({ ui }: { ui: Copy["ui"] }) {
  return (
    <ul className="grid w-full max-w-sm gap-2 text-xs">
      {ui.toggles.map((t, i) => {
        const on = i < 2;
        return (
          <li key={t} className="flex items-center justify-between rounded-lg border border-line bg-[#0e0e10] px-3 py-2.5">
            <span className="text-ink">{t}</span>
            <span aria-hidden className={`relative h-4 w-7 rounded-full ${on ? "bg-ink" : "bg-[#2a2a2e]"}`}>
              <span className={`absolute top-0.5 size-3 rounded-full ${on ? "end-0.5 bg-[#0a0a0b]" : "start-0.5 bg-[#5a5a60]"}`} />
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function Pin({ ui }: { ui: Copy["ui"] }) {
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-xs text-ink-3">{ui.pin}</p>
      <div className="flex gap-3" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`size-3 rounded-full ${i < 3 ? "bg-ink" : "border border-[#3a3a40]"}`} />
        ))}
      </div>
      <div className="num grid grid-cols-3 gap-1.5 text-xs text-ink-2" aria-hidden>
        {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((k) => (
          <span key={k} className="grid size-8 place-items-center rounded-md border border-line bg-[#0e0e10]">
            {k}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Four cards about work that shipped recently, each with a small drawing of the real screen. */
export function ShippedBento({ copy }: { copy: Copy }) {
  const visuals = [<DayClose key="a" ui={copy.ui} />, <Palette key="b" ui={copy.ui} />, <Toggles key="c" ui={copy.ui} />, <Pin key="d" ui={copy.ui} />];
  return (
    <ul className="mt-12 grid gap-4 md:grid-cols-2">
      {copy.items.map((item, i) => (
        <Reveal as="li" key={item.title} delay={i * 0.04} className="flex flex-col overflow-hidden rounded-xl border border-line bg-panel">
          <div className="grid min-h-56 place-items-center border-b border-line px-6 py-8" aria-hidden>
            {visuals[i]}
          </div>
          <div className="p-6">
            <h3 className="text-lg font-medium tracking-[-0.01em] text-ink">{item.title}</h3>
            <p className="mt-1.5 text-[0.9375rem] text-ink-3">{item.body}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
