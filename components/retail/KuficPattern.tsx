/** Mirrored ESTINAD marks tiled into a Square Kufic lattice, drawn as a quiet background. */

const MARK_PATHS = [
  "M12 11H18V29H43V35H18V53H12Z",
  "M21 4H52V21H30V15H46V10H27V26H21Z",
  "M21 38H27V54H46V49H30V43H52V60H21Z",
];

const MIRRORS = [
  "",
  "translate(128 0) scale(-1 1)",
  "translate(0 128) scale(1 -1)",
  "translate(128 128) scale(-1 -1)",
];

type Props = {
  id: string;
  /** Size of one 2×2 tile of marks, in pixels. */
  tile?: number;
  variant?: "line" | "fill";
  className?: string;
};

export function KuficPattern({ id, tile = 112, variant = "line", className }: Props) {
  const scale = tile / 128;
  return (
    <svg
      aria-hidden
      focusable="false"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className ?? ""}`}
    >
      <defs>
        <pattern
          id={id}
          width={128}
          height={128}
          patternUnits="userSpaceOnUse"
          patternTransform={`scale(${scale})`}
        >
          {MIRRORS.map((t) => (
            <g
              key={t || "base"}
              transform={t || undefined}
              fill={variant === "fill" ? "currentColor" : "none"}
              stroke={variant === "line" ? "currentColor" : "none"}
              strokeWidth={variant === "line" ? 1 / scale : 0}
            >
              {MARK_PATHS.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
