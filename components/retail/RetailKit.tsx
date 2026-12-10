import type { ReactNode } from "react";

/** One square of the Kufic grid, used as a marker in place of icons. */
export function Cell({ className }: { className?: string }) {
  return <span aria-hidden className={`inline-block h-2 w-2 shrink-0 bg-brand ${className ?? ""}`} />;
}

/** Section heading shared by the Retail page sections. */
export function RetailTitle({
  id,
  title,
  intro,
  tone = "default",
  className,
}: {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "default" | "inverse";
  className?: string;
}) {
  const inverse = tone === "inverse";
  return (
    <header className={`max-w-[40rem] ${className ?? ""}`}>
      <h2
        id={id}
        className={`text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.06] tracking-[-0.035em] [text-wrap:balance] ${
          inverse ? "text-inv-fg" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={`mt-5 text-[1.0625rem] leading-relaxed [text-wrap:pretty] ${
            inverse ? "text-inv-fg-dim" : "text-ink-secondary"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </header>
  );
}
