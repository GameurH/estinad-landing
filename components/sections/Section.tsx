import { Reveal } from "@/components/motion/Reveal";

/** Page band with the standard rhythm, optionally on the sunken panel surface. */
export function Section({
  children,
  tone = "canvas",
  id,
  className = "",
  labelledBy,
}: {
  children: React.ReactNode;
  tone?: "canvas" | "panel";
  id?: string;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`section-y ${tone === "panel" ? "bg-panel" : ""} ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

/** Eyebrow, title and intro that open a section. */
export function SectionHeader({
  eyebrow,
  title,
  intro,
  id,
  align = "start",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  id?: string;
  align?: "start" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow ? <p className="t-eyebrow">{eyebrow}</p> : null}
      <Tag id={id} className={`${Tag === "h1" ? "t-display" : "t-h2"} ${eyebrow ? "mt-3" : ""}`}>
        {title}
      </Tag>
      {intro ? <p className="t-lead mt-4">{intro}</p> : null}
    </Reveal>
  );
}
