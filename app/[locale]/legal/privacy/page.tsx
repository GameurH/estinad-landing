import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { pageContext } from "@/components/sections/page-utils";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { l, d } = await pageContext(params);
  return pageMeta(l, "/legal/privacy", { title: d.legal.privacy.title, description: d.legal.privacy.intro });
}

export default async function LegalPage({ params }: Props) {
  const { d } = await pageContext(params);
  const p = d.legal.privacy;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} lead={p.intro} />
      <section className="section-y">
        <div className="container-x">
          <div className="prose-legal max-w-3xl">
            {p.blocks.map((b) => (
              <div key={b.title}>
                <h2>{b.title}</h2>
                <p>{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
