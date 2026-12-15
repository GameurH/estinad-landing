import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

/** Closing call to action on the panel surface. */
export function CtaBand({
  eyebrow,
  title,
  body,
  primary,
  secondary,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="section-y">
      <div className="container-x">
        <Reveal className="card mx-auto max-w-4xl px-6 py-12 text-center sm:px-12 lg:py-16">
          {eyebrow ? <p className="t-eyebrow">{eyebrow}</p> : null}
          <h2 className={`t-h2 mx-auto max-w-2xl ${eyebrow ? "mt-3" : ""}`}>{title}</h2>
          {body ? <p className="t-lead mx-auto mt-4 max-w-xl">{body}</p> : null}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={primary.href} className="btn btn-primary btn-lg">{primary.label}</Link>
            {secondary ? <Link href={secondary.href} className="btn btn-secondary btn-lg">{secondary.label}</Link> : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
