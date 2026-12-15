import type { RetailLandingCopy } from "@/lib/dictionaries/retail-landing/en";

type Copy = RetailLandingCopy["offline"];
export type Who = keyof Copy["people"];
export type ChipKey = keyof Copy["chips"];

/** A person on the shop floor: initial badge, name and role tag, and what just happened. */
export function Presence({ copy, who, active, chip, narrow = false }: { copy: Copy; who: Who; active: boolean; chip?: ChipKey; narrow?: boolean }) {
  const p = copy.people[who];
  return (
    <div className="flex items-start gap-[0.5em]">
      <span
        className={`grid size-[2.3em] shrink-0 place-items-center rounded-full border bg-white font-semibold transition-all duration-300 ${
          active ? "border-[#4353b8] text-[#4353b8] shadow-[0_0_0_0.3em_rgb(67_83_184/0.14)]" : "border-[#d4d4d8] text-[#3f3f46]"
        }`}
      >
        {p.initial}
      </span>
      <div className="min-w-0 pt-[0.15em]">
        <span
          className={`inline-block whitespace-nowrap rounded-full px-[0.7em] py-[0.2em] text-[0.9em] font-medium transition-colors duration-300 ${
            active ? "bg-[#4353b8] text-white" : "bg-[#f4f4f5] text-[#3f3f46]"
          }`}
        >
          {p.name} · {p.role}
        </span>
        {chip ? <Chip key={chip} text={copy.chips[chip]} narrow={narrow} /> : null}
      </div>
    </div>
  );
}

/** A short status line that fades in when something happens. */
export function Chip({ text, narrow = false }: { text: string; narrow?: boolean }) {
  return (
    <span className={`sf-chip mt-[0.4em] flex items-center gap-[0.4em] text-[0.85em] font-medium text-[#4353b8] ${narrow ? "max-w-[13em]" : "whitespace-nowrap"}`}>
      <span className="size-[0.45em] shrink-0 rounded-full bg-[#4353b8]" />
      {text}
    </span>
  );
}

/** The shop's PC label in the back office, with what it just recorded. */
export function ServerTag({ copy, chip, narrow = false }: { copy: Copy; chip?: ChipKey; narrow?: boolean }) {
  return (
    <div>
      <span className="inline-flex items-center gap-[0.45em] whitespace-nowrap rounded-full border border-[#d4d4d8] bg-white px-[0.7em] py-[0.2em] text-[0.9em] font-medium text-[#08090a]">
        <span className="size-[0.45em] rounded-full bg-[#10b981]" />
        {copy.server}
      </span>
      {chip ? <Chip key={chip} text={copy.chips[chip]} narrow={narrow} /> : null}
    </div>
  );
}
