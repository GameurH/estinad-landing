/** Small blueprint line drawings for the four moments of a shop's day. */

const LINE = "#a1a1aa";
const FAINT = "#d4d4d8";
const ACCENT = "#4353b8";

const common = {
  viewBox: "0 0 96 64",
  fill: "none",
  strokeWidth: 1.25,
  className: "h-full w-full rtl:-scale-x-100",
  "aria-hidden": true,
} as const;

/** Two tills selling from one shared stock shelf. */
function RushArt() {
  return (
    <svg {...common}>
      <rect x="10" y="10" width="26" height="18" rx="2" stroke={LINE} />
      <rect x="60" y="10" width="26" height="18" rx="2" stroke={ACCENT} strokeWidth="1.5" />
      <path d="M23 28v10h50V28" stroke={ACCENT} strokeDasharray="3 3" />
      <path d="M48 38v8" stroke={ACCENT} />
      <rect x="30" y="46" width="36" height="10" rx="1.5" stroke={LINE} />
      <path d="M42 46v10M54 46v10" stroke={FAINT} />
    </svg>
  );
}

/** A carton checked line by line against the purchase order. */
function DeliveryArt() {
  return (
    <svg {...common}>
      <path d="M12 26l14-8 14 8v20l-14 8-14-8z" stroke={LINE} />
      <path d="M12 26l14 8 14-8M26 34v20" stroke={FAINT} />
      <rect x="54" y="10" width="30" height="44" rx="2" stroke={LINE} />
      {[20, 30, 40].map((y) => (
        <g key={y}>
          <path d={`M60 ${y}l2.5 2.5 4.5-4.5`} stroke={ACCENT} strokeWidth="1.5" />
          <path d={`M71 ${y}h8`} stroke={FAINT} />
        </g>
      ))}
    </svg>
  );
}

/** The drawer counted against the Z report. */
function CloseArt() {
  return (
    <svg {...common}>
      <rect x="8" y="30" width="42" height="22" rx="2" stroke={LINE} />
      <path d="M8 38h42M24 44h10" stroke={FAINT} />
      <path d="M60 8h24v44l-4-3-4 3-4-3-4 3-4-3-4 3z" stroke={LINE} />
      <path d="M65 18h14M65 25h10" stroke={FAINT} />
      <path d="M65 36h14" stroke={ACCENT} strokeWidth="2" />
    </svg>
  );
}

/** One item's stock number traced back through its movements. */
function TraceArt() {
  return (
    <svg {...common}>
      <rect x="8" y="22" width="22" height="20" rx="2" stroke={ACCENT} strokeWidth="1.5" />
      <path d="M14 32h10" stroke={ACCENT} strokeWidth="1.5" />
      <path d="M30 32h10M40 12v42" stroke={LINE} />
      {[12, 26, 40, 54].map((y) => (
        <g key={y}>
          <path d={`M40 ${y}h8`} stroke={LINE} />
          <circle cx="40" cy={y} r="2" fill="white" stroke={ACCENT} />
          <path d={`M52 ${y}h${y % 28 ? 26 : 34}`} stroke={FAINT} />
        </g>
      ))}
    </svg>
  );
}

export const DAY_ART = [RushArt, DeliveryArt, CloseArt, TraceArt];
