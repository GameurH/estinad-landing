/** Small blueprint line drawings for the five setup steps. */

const LINE = "#a1a1aa";
const FAINT = "#d4d4d8";
const ACCENT = "#4353b8";

const common = {
  viewBox: "0 0 200 120",
  fill: "none",
  strokeWidth: 1.25,
  className: "h-full w-full rtl:-scale-x-100",
  "aria-hidden": true,
} as const;

/** A phone receiving the download link in a chat. */
function RequestArt() {
  return (
    <svg {...common}>
      <rect x="70" y="14" width="60" height="94" rx="9" stroke={LINE} />
      <path d="M92 22h16" stroke={FAINT} />
      <rect x="78" y="34" width="34" height="14" rx="4" stroke={FAINT} />
      <rect x="88" y="54" width="34" height="22" rx="4" stroke={ACCENT} fill="rgb(67 83 184 / 0.08)" />
      <path d="M105 59v10M101 65l4 4 4-4" stroke={ACCENT} strokeWidth="1.5" />
    </svg>
  );
}

/** A PC with the install bar filling. */
function InstallArt() {
  return (
    <svg {...common}>
      <rect x="46" y="16" width="108" height="70" rx="5" stroke={LINE} />
      <path d="M100 86v12M80 98h40" stroke={LINE} />
      <rect x="62" y="48" width="76" height="8" rx="4" stroke={FAINT} />
      <rect x="62" y="48" width="52" height="8" rx="4" fill={ACCENT} />
      <path d="M62 34h40" stroke={FAINT} />
    </svg>
  );
}

/** A product list, each line with its barcode. */
function ProductsArt() {
  return (
    <svg {...common}>
      <rect x="40" y="16" width="120" height="88" rx="5" stroke={LINE} />
      {[32, 56, 80].map((y, i) => (
        <g key={y} stroke={i === 1 ? ACCENT : FAINT} strokeWidth={i === 1 ? 1.5 : 1.25}>
          <rect x="50" y={y - 7} width="14" height="14" rx="2" />
          <path d={`M72 ${y}h34`} />
          {[118, 121, 125, 128, 133, 136, 140, 144].map((x) => (
            <path key={x} d={`M${x} ${y - 6}v12`} strokeWidth="1" />
          ))}
        </g>
      ))}
    </svg>
  );
}

/** A barcode scanner and a receipt printer cabled to the PC. */
function ConnectArt() {
  return (
    <svg {...common}>
      <rect x="78" y="14" width="44" height="30" rx="3" stroke={LINE} />
      <path d="M100 44v6" stroke={LINE} />
      <path d="M40 92V70h120v22" stroke={ACCENT} strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M100 50v20" stroke={ACCENT} strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="100" cy="70" r="2.5" fill={ACCENT} />
      <path d="M26 92h22l6 14H32z" stroke={LINE} />
      <rect x="140" y="92" width="38" height="18" rx="3" stroke={LINE} />
      <path d="M148 92v-6h22v6" stroke={FAINT} />
    </svg>
  );
}

/** The first receipt, with its total and a tick. */
function SellArt() {
  return (
    <svg {...common}>
      <path d="M74 12h52v90l-6.5 6-6.5-6-6.5 6-6.5-6-6.5 6-6.5-6-6.5 6-6.5-6z" stroke={LINE} fill="white" />
      {[26, 36, 46, 56].map((y, i) => (
        <path key={y} d={`M84 ${y}h${i % 2 ? 22 : 32}`} stroke={FAINT} />
      ))}
      <path d="M84 74h32" stroke={ACCENT} strokeWidth="2" />
      <circle cx="132" cy="84" r="13" fill="white" stroke={ACCENT} strokeWidth="1.5" />
      <path d="M126 84l4 4 8-8" stroke={ACCENT} strokeWidth="1.75" />
    </svg>
  );
}

export const START_ART = [RequestArt, InstallArt, ProductsArt, ConnectArt, SellArt];
