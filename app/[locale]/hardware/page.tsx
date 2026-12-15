import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/sections/Section";
import { pageContext } from "@/components/sections/page-utils";
import { siteV3 } from "@/lib/dictionaries/site-v3";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { l } = await pageContext(params);
  const h = siteV3[l].hardware;
  return pageMeta(l, "/hardware", {
    title: h.metaTitle,
    description: h.metaDescription,
  });
}

export default async function HardwarePage({ params }: Props) {
  const { l, L } = await pageContext(params);
  const h = siteV3[l].hardware;

  return (
    <>
      <PageHero
        eyebrow={h.eyebrow}
        title={h.title}
        lead={h.intro}
        primary={{ label: h.primaryCta, href: L("/hardware/compatibility") }}
        secondary={{ label: h.secondaryCta, href: L("/hardware/quote") }}
      >
        <p className="mt-6 max-w-2xl text-sm text-ink-3">{h.policyNote}</p>
      </PageHero>

      <Section tone="panel" labelledBy="kits-title">
        <SectionHeader id="kits-title" eyebrow={h.kitsEyebrow} title={h.kitsTitle} />
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {h.kits.map((kit) => (
            <li key={kit.title} className="card flex flex-col p-6 sm:p-8">
              <span className="pill self-start">{kit.badge}</span>
              <h3 className="t-h3 mt-4">{kit.title}</h3>
              <p className="mt-1.5 text-sm text-ink-2">{kit.audience}</p>
              <ul className="mt-5 grid gap-2 text-sm text-ink-2">
                {kit.specs.map((spec) => (
                  <li key={spec} className="border-t border-line pt-2.5">
                    {spec}
                  </li>
                ))}
              </ul>
              <Link href={L(kit.href)} className="btn btn-secondary mt-6 self-start">
                {kit.cta}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="hw-rules-title">
        <SectionHeader id="hw-rules-title" eyebrow={h.rulesEyebrow} title={h.rulesTitle} />
        <ul className="mt-10 grid gap-3 lg:grid-cols-3">
          {h.rules.map((r, i) => (
            <li key={r.title} className="card p-6">
              <span className="num text-xs text-ink-3">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="t-h3 mt-3">{r.title}</h3>
              <p className="mt-2 text-[0.9375rem] text-ink-2">{r.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title={h.title}
        body={h.policyNote}
        primary={{ label: h.primaryCta, href: L("/hardware/compatibility") }}
        secondary={{ label: h.secondaryCta, href: L("/hardware/quote") }}
      />
    </>
  );
}
