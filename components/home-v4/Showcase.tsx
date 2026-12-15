import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

/** Arrow that points in the reading direction. */
export function Arrow({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`${className} rtl:-scale-x-100`} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M6 3.5 10.5 8 6 12.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** One product band: a big statement, the product screen, and a side column with a fact and features. */
export function Showcase({
  id,
  title,
  factStrong,
  factRest,
  featuresLabel,
  features,
  cta,
  href,
  reverse = false,
  panel,
}: {
  id: string;
  title: string;
  factStrong: string;
  factRest: string;
  featuresLabel: string;
  features: string[];
  cta: string;
  href: string;
  reverse?: boolean;
  panel: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="home-gap">
      <div className="container-wide">
        <Reveal>
          <h2 id={id} className={`t-statement max-w-3xl ${reverse ? "lg:ms-auto lg:text-end" : ""}`}>
            {title}
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <Reveal delay={0.05} className={`min-w-0 lg:col-span-8 ${reverse ? "lg:order-2" : ""}`}>
            {panel}
          </Reveal>
          <Reveal delay={0.1} className={`lg:col-span-4 lg:pt-28 ${reverse ? "lg:order-1" : ""}`}>
            <p className="t-fact">
              <span className="text-ink">{factStrong}</span> <span className="text-ink-3">{factRest}</span>
            </p>
            <p className="mt-10 text-sm text-ink-3">{featuresLabel}</p>
            <ul className="mt-3 grid gap-2.5">
              {features.map((f) => (
                <li key={f} className="text-[0.9375rem] text-ink">
                  {f}
                </li>
              ))}
            </ul>
            <Link href={href} className="mt-10 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-ink hover:text-ink-2">
              {cta}
              <Arrow />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
