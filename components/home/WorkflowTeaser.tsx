import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

/** The five Retail steps as numbered pills that lead to the full walkthrough. */
export function WorkflowTeaser({ stages, href, cta }: { stages: { id: string; title: string }[]; href: string; cta: string }) {
  return (
    <Reveal>
      <ol className="mt-8 grid gap-2 sm:grid-cols-5">
        {stages.map((s, i) => (
          <li key={s.id}>
            <Link
              href={`${href}#step-${s.id}`}
              className="card flex min-h-14 items-center gap-3 px-4 py-3 transition-colors hover:border-line-strong sm:min-h-28 sm:flex-col sm:items-start sm:justify-between"
            >
              <span className="num text-xs text-ink-3">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-medium text-ink">{s.title}</span>
            </Link>
          </li>
        ))}
      </ol>
      <Link href={`${href}#workflow`} className="btn btn-secondary mt-6">{cta}</Link>
    </Reveal>
  );
}
