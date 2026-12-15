/** Blueprint line drawings for the three moments of a cash shift. */

const LINE = "#a1a1aa";
const FAINT = "#d4d4d8";
const ACCENT = "#4353b8";

const common = {
  viewBox: "0 0 320 150",
  fill: "none",
  className: "h-full w-full rtl:-scale-x-100",
  "aria-hidden": true,
} as const;

/** The drawer opened with a float, next to the PIN the cashier signs in with. */
export function OpenArt() {
  return (
    <svg {...common}>
      <g stroke={LINE} strokeWidth="1.25" vectorEffect="non-scaling-stroke">
        <rect x="36" y="30" width="190" height="96" rx="6" />
        <path d="M36 112h190" stroke={FAINT} />
        {[46, 91, 136, 181].map((x) => (
          <rect key={x} x={x} y="40" width="36" height="44" rx="2" stroke={FAINT} />
        ))}
        {[58, 92, 126, 160, 194].map((x) => (
          <circle key={x} cx={x} cy="98" r="8" stroke={FAINT} />
        ))}
      </g>
      <g stroke={ACCENT} strokeWidth="1.5" vectorEffect="non-scaling-stroke">
        {[0, 5, 10].map((d) => (
          <rect key={d} x={50 + d / 2} y={50 + d} width="28" height="14" rx="1.5" fill="white" />
        ))}
        {[0, 5].map((d) => (
          <rect key={d} x={95 + d / 2} y={55 + d} width="28" height="14" rx="1.5" fill="white" />
        ))}
        <circle cx="92" cy="98" r="4" fill={ACCENT} stroke="none" />
        <circle cx="126" cy="98" r="4" fill={ACCENT} stroke="none" />
      </g>
      <g stroke={LINE} strokeWidth="1.25" vectorEffect="non-scaling-stroke">
        <rect x="244" y="30" width="54" height="96" rx="6" />
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={252 + c * 14} y={66 + r * 16} width="10" height="10" rx="2" stroke={FAINT} />),
        )}
      </g>
      {[255, 266, 277, 288].map((x) => (
        <circle key={x} cx={x} cy="48" r="2.6" fill={ACCENT} />
      ))}
    </svg>
  );
}

/** Expected cash as a dashed outline, the counted cash as a solid bar, and the gap between them. */
export function CountArt() {
  return (
    <svg {...common}>
      <g stroke={FAINT} strokeWidth="1" vectorEffect="non-scaling-stroke">
        {[40, 90, 140, 190, 240, 280].map((x) => (
          <path key={x} d={`M${x} 28v94`} />
        ))}
        <path d="M30 122h270" stroke={LINE} />
      </g>
      <rect x="40" y="44" width="240" height="24" rx="3" stroke={LINE} strokeWidth="1.25" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
      <rect x="40" y="82" width="228" height="24" rx="3" fill="rgb(67 83 184 / 0.12)" stroke={ACCENT} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <g stroke={ACCENT} strokeWidth="1.25" vectorEffect="non-scaling-stroke">
        <path d="M268 112v8M280 112v8M268 116h12" />
      </g>
      <circle cx="268" cy="94" r="3.5" fill={ACCENT} />
    </svg>
  );
}

/** A mid-shift X report behind the final Z report, both printed from the till. */
export function ReportArt() {
  const tear = (x: number, w: number, y: number) =>
    Array.from({ length: 9 }, (_, i) => `${x + (w / 8) * i} ${y + (i % 2 ? 6 : 0)}`).join(" L");
  return (
    <svg {...common}>
      <rect x="86" y="14" width="148" height="12" rx="4" stroke={LINE} strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
      <g stroke={FAINT} strokeWidth="1.25" vectorEffect="non-scaling-stroke" strokeDasharray="4 4">
        <path d={`M96 30 V110 L${tear(96, 76, 110)} V30`} />
      </g>
      <g strokeWidth="1.25" vectorEffect="non-scaling-stroke">
        <path d={`M148 26 V124 L${tear(148, 76, 124)} V26 Z`} fill="white" stroke={LINE} />
        {[42, 52, 62, 72, 82].map((y, i) => (
          <path key={y} d={`M158 ${y}h${i % 2 ? 40 : 56}`} stroke={FAINT} />
        ))}
        <path d="M158 98h56" stroke={ACCENT} strokeWidth="2" />
        <path d="M158 108h30" stroke={ACCENT} strokeWidth="1.5" />
      </g>
    </svg>
  );
}
