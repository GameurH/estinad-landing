import type { Metadata } from "next";
import Image from "next/image";
import { LeadForm, type FieldDef } from "@/components/forms/LeadForm";
import { CheckList } from "@/components/sections/Cards";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/sections/Section";
import { pageContext } from "@/components/sections/page-utils";
import { siteV3 } from "@/lib/dictionaries/site-v3";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { l } = await pageContext(params);
  const p = siteV3[l].partners;
  return pageMeta(l, "/partners", {
    title: p.metaTitle,
    description: p.metaDescription,
  });
}

export default async function PartnersPage({ params }: Props) {
  const { l, d, L } = await pageContext(params);
  const p = siteV3[l].partners;
  const f = p.form;

  const fields: FieldDef[] = [
    { name: "name", label: f.name, required: true },
    { name: "company", label: f.company, required: true, autoComplete: "organization" },
    { name: "phone", label: f.phone, type: "tel", required: true },
    { name: "email", label: f.email, type: "email" },
    { name: "partnerType", label: f.partnerType, type: "select", options: f.types, required: true, full: true },
    { name: "territory", label: f.territory, required: true },
    { name: "segment", label: f.segment },
    { name: "message", label: f.message, type: "textarea", full: true },
  ];

  return (
    <>
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.intro}
        primary={{ label: f.submit, href: "#apply" }}
        secondary={{ label: siteV3[l].nav.architecture, href: L("/architecture") }}
        aside={
          <div className="overflow-hidden rounded-[16px] border border-line bg-card shadow-[var(--shadow-media)]">
            <Image
              src="/images/home/track-resellers.jpg"
              alt={p.title}
              width={1344}
              height={756}
              priority
              sizes="(max-width: 1023px) 92vw, 560px"
              className="aspect-[16/9] h-auto w-full object-cover"
            />
          </div>
        }
      />

      <Section tone="panel" labelledBy="econ-title">
        <SectionHeader id="econ-title" eyebrow={p.economicsEyebrow} title={p.economicsTitle} />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {p.economics.map((item, idx) => (
            <li key={item.title} className="card p-6">
              <span className="num text-xs text-ink-3">{String(idx + 1).padStart(2, "0")}</span>
              <h3 className="t-h3 mt-3">{item.title}</h3>
              <p className="mt-2 text-[0.9375rem] text-ink-2">{item.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="who-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div>
            <p className="t-eyebrow">{p.whoEyebrow}</p>
            <h2 id="who-title" className="t-h2 mt-3">{p.whoTitle}</h2>
          </div>
          <CheckList items={p.whoPoints} />
        </div>
      </Section>

      <Section id="apply" tone="panel" labelledBy="apply-title">
        <SectionHeader id="apply-title" eyebrow={p.formEyebrow} title={p.formTitle} intro={p.formIntro} />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <LeadForm
            endpoint="/api/partners"
            consentLabel={d.common.consentLabel}
            errorRetry={d.common.errorRetry}
            referenceLabel={d.ui.form.reference}
            fields={fields}
            submit={f.submit}
            sending={f.sending}
            sentTitle={f.sentTitle}
            sentBody={f.sentBody}
            privacyNote={f.privacyNote}
            privacyLink={f.privacyLink}
            privacyHref={L("/legal/privacy")}
          />
          <aside className="card h-fit p-6">
            <h3 className="t-h3">{p.asideTitle}</h3>
            <ul className="mt-4 grid gap-3 text-sm text-ink-2">
              {p.aside.map((step) => (
                <li key={step} className="border-t border-line pt-3 first:border-t-0 first:pt-0">
                  {step}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>
    </>
  );
}
