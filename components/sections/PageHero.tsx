import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

export type HeroAction = { label: string; href: string };

/** Standard page opening: eyebrow, title, lead and up to two actions. */
export function PageHero({
  eyebrow,
  title,
  lead,
  primary,
  secondary,
  children,
  aside,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  primary?: HeroAction;
  secondary?: HeroAction;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="border-b border-line">
      <div className={`container-x pt-12 pb-14 lg:pt-20 lg:pb-20 ${aside ? "grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]" : ""}`}>
        <Reveal className="max-w-3xl">
          {eyebrow ? <p className="t-eyebrow">{eyebrow}</p> : null}
          <h1 className={`t-display ${eyebrow ? "mt-4" : ""}`}>{title}</h1>
          {lead ? <p className="t-lead mt-5 max-w-2xl">{lead}</p> : null}
          {primary || secondary ? (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row" data-hero-cta>
              {primary ? <Link href={primary.href} className="btn btn-primary btn-lg">{primary.label}</Link> : null}
              {secondary ? <Link href={secondary.href} className="btn btn-secondary btn-lg">{secondary.label}</Link> : null}
            </div>
          ) : null}
          {children}
        </Reveal>
        {aside ? <Reveal delay={0.08}>{aside}</Reveal> : null}
      </div>
    </section>
  );
}
