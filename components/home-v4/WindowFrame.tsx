import { AppIcon, type AppIconSlug } from "@/components/brand/AppIcon";

/** A dark app window drawn in code, used to frame a product screen on the Home page. */
export function WindowFrame({
  app,
  title,
  status,
  children,
  fade = true,
  className = "",
}: {
  app: AppIconSlug;
  title: string;
  status?: React.ReactNode;
  children: React.ReactNode;
  fade?: boolean;
  className?: string;
}) {
  return (
    <div className={`${fade ? "panel-fade" : ""} ${className}`}>
      <div className="overflow-hidden rounded-[14px] border border-line bg-[#0e0e10] shadow-[var(--shadow-media)]">
        <div className="flex h-11 items-center gap-2.5 border-b border-line px-4">
          <AppIcon slug={app} size={18} />
          <span className="text-[0.8125rem] font-medium text-ink">{title}</span>
          {status ? <span className="ms-auto flex items-center gap-2">{status}</span> : null}
        </div>
        {children}
      </div>
    </div>
  );
}

/** Small rounded status label inside a product screen. */
export function Chip({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "success" | "warning" | "error" | "info" }) {
  const tones = {
    neutral: "border-line text-ink-2",
    success: "border-emerald-500/30 text-emerald-400",
    warning: "border-amber-400/30 text-amber-300",
    error: "border-red-500/30 text-red-400",
    info: "border-sky-400/30 text-sky-300",
  } as const;
  return <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[0.6875rem] leading-4 ${tones[tone]}`}>{children}</span>;
}
