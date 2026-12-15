/**
 * Architectural '+' datum registration crosshairs shared across ESTINAD Retail sections
 * and blueprint stages, matching the Header and Footer container datum grammar.
 */

function CrosshairIcon({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 9 9"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <path d="M4.5 0v9M0 4.5h9" />
    </svg>
  );
}

/**
 * Anchors '+' registration ticks at the top-start and top-end datum edges of a section divider.
 * Use `edge` when mounted directly inside a `.container-wide`-sized bordered element (e.g. a `<ul>`),
 * or omit `edge` when mounted inside a full-width `<section className="relative border-t ...">`.
 */
export function SectionCrosshairs({ edge = false }: { edge?: boolean }) {
  const ticks = (
    <>
      <CrosshairIcon
        className={`pointer-events-none absolute ${
          edge ? "start-0" : "start-8"
        } top-0 hidden size-2.5 -translate-x-1/2 -translate-y-1/2 text-line-strong lg:block rtl:translate-x-1/2`}
      />
      <CrosshairIcon
        className={`pointer-events-none absolute ${
          edge ? "end-0" : "end-8"
        } top-0 hidden size-2.5 translate-x-1/2 -translate-y-1/2 text-line-strong lg:block rtl:-translate-x-1/2`}
      />
    </>
  );

  if (edge) return ticks;

  return (
    <div aria-hidden="true" className="container-wide pointer-events-none absolute inset-x-0 top-0">
      <div className="relative">{ticks}</div>
    </div>
  );
}

/** Four subtle '+' registration ticks tucked inside the inner corners of a `.stage` panel. */
export function StageCrosshairs() {
  return (
    <>
      <CrosshairIcon className="pointer-events-none absolute start-2.5 top-2.5 hidden size-2.5 text-line-strong/80 sm:block" />
      <CrosshairIcon className="pointer-events-none absolute end-2.5 top-2.5 hidden size-2.5 text-line-strong/80 sm:block" />
      <CrosshairIcon className="pointer-events-none absolute start-2.5 bottom-2.5 hidden size-2.5 text-line-strong/80 sm:block" />
      <CrosshairIcon className="pointer-events-none absolute end-2.5 bottom-2.5 hidden size-2.5 text-line-strong/80 sm:block" />
    </>
  );
}
