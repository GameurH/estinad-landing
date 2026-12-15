import type { Metadata } from "next";
import { CheckList } from "@/components/sections/Cards";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/sections/Section";
import { pageContext } from "@/components/sections/page-utils";
import { siteV3 } from "@/lib/dictionaries/site-v3";
import { RETAIL_TRIAL_HREF } from "@/lib/product-links";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { l } = await pageContext(params);
  const a = siteV3[l].architecture;
  return pageMeta(l, "/architecture", {
    title: a.metaTitle,
    description: a.metaDescription,
  });
}

export default async function ArchitecturePage({ params }: Props) {
  const { l, L } = await pageContext(params);
  const a = siteV3[l].architecture;
  const arrow = l === "ar" ? "←" : "→";

  return (
    <>
      <PageHero
        eyebrow={a.eyebrow}
        title={a.title}
        lead={a.intro}
        primary={{ label: a.primaryCta, href: L(RETAIL_TRIAL_HREF) }}
        secondary={{ label: a.secondaryCta, href: L("/products") }}
      />

      <Section tone="panel" labelledBy="topology-title">
        <SectionHeader
          id="topology-title"
          eyebrow={a.diagramEyebrow}
          title={a.diagramTitle}
          intro={a.diagramIntro}
        />

        <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1.15fr_auto_1fr]">
          <div className="card flex flex-col p-6">
            <span className="num text-xs text-ink-3">01</span>
            <h3 className="t-h3 mt-2">{a.nodes.counter.title}</h3>
            <ul className="mt-4 grid gap-2.5 text-sm text-ink-2">
              {a.nodes.counter.items.map((item) => (
                <li key={item} className="border-t border-line pt-2.5">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center justify-center gap-1 px-1 py-2 text-center">
            <span className="num text-lg text-ink" aria-hidden>{arrow}</span>
            <span className="max-w-[9rem] text-xs font-medium text-ink-3">{a.arrows.lan}</span>
          </div>

          <div className="card flex flex-col border-ink/25 p-6">
            <span className="num text-xs font-semibold text-ink">02 · SOT</span>
            <h3 className="t-h3 mt-2">{a.nodes.host.title}</h3>
            <ul className="mt-4 grid gap-2.5 text-sm text-ink-2">
              {a.nodes.host.items.map((item) => (
                <li key={item} className="border-t border-line pt-2.5">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center justify-center gap-1 px-1 py-2 text-center">
            <span className="num text-lg text-ink" aria-hidden>{arrow}</span>
            <span className="max-w-[9rem] text-xs font-medium text-ink-3">{a.arrows.relay}</span>
          </div>

          <div className="card flex flex-col p-6">
            <span className="num text-xs text-ink-3">03</span>
            <h3 className="t-h3 mt-2">{a.nodes.cloud.title}</h3>
            <ul className="mt-4 grid gap-2.5 text-sm text-ink-2">
              {a.nodes.cloud.items.map((item) => (
                <li key={item} className="border-t border-line pt-2.5">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section labelledBy="invariants-title">
        <SectionHeader
          id="invariants-title"
          eyebrow={a.invariantsEyebrow}
          title={a.invariantsTitle}
          intro={a.invariantsIntro}
        />
        <ul className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {a.invariants.map((inv) => (
            <li key={inv.title} className="card p-6">
              <h3 className="t-h3">{inv.title}</h3>
              <p className="mt-2.5 text-[0.9375rem] text-ink-2">{inv.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="panel" labelledBy="security-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div>
            <p className="t-eyebrow">{a.securityEyebrow}</p>
            <h2 id="security-title" className="t-h2 mt-3">{a.securityTitle}</h2>
          </div>
          <CheckList items={a.securityPoints} />
        </div>
      </Section>

      <CtaBand
        title={a.ctaTitle}
        body={a.ctaBody}
        primary={{ label: a.primaryCta, href: L(RETAIL_TRIAL_HREF) }}
        secondary={{ label: a.secondaryCta, href: L("/products") }}
      />
    </>
  );
}
