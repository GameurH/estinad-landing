import type { Metadata } from "next";
import Image from "next/image";
import { LeadForm, type FieldDef } from "@/components/forms/LeadForm";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/sections/Section";
import { pageContext } from "@/components/sections/page-utils";
import { siteV3 } from "@/lib/dictionaries/site-v3";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { l } = await pageContext(params);
  const e = siteV3[l].enterprise;
  return pageMeta(l, "/enterprise", {
    title: e.metaTitle,
    description: e.metaDescription,
  });
}

export default async function EnterprisePage({ params }: Props) {
  const { l, d, L } = await pageContext(params);
  const e = siteV3[l].enterprise;
  const f = e.form;

  const fields: FieldDef[] = [
    { name: "name", label: f.name, required: true },
    { name: "company", label: f.company, required: true, autoComplete: "organization" },
    { name: "phone", label: f.phone, type: "tel", required: true },
    { name: "email", label: f.email, type: "email" },
    { name: "scope", label: f.scope, type: "select", options: f.scopes, required: true, full: true },
    { name: "sites", label: f.sites },
    { name: "wilaya", label: f.wilaya },
    { name: "currentTools", label: f.currentTools, full: true },
    { name: "message", label: f.message, type: "textarea", placeholder: f.messagePlaceholder, full: true },
  ];

  return (
    <>
      <PageHero
        eyebrow={e.eyebrow}
        title={e.title}
        lead={e.intro}
        primary={{ label: f.submit, href: "#scope" }}
        secondary={{ label: siteV3[l].nav.architecture, href: L("/architecture") }}
        aside={
          <div className="overflow-hidden rounded-[16px] border border-line bg-card shadow-[var(--shadow-media)]">
            <Image
              src="/images/home/track-enterprise.jpg"
              alt={e.title}
              width={1344}
              height={756}
              priority
              sizes="(max-width: 1023px) 92vw, 560px"
              className="aspect-[16/9] h-auto w-full object-cover"
            />
          </div>
        }
      />

      <Section tone="panel" labelledBy="boundary-title">
        <div className="max-w-3xl">
          <h2 id="boundary-title" className="t-h2">{e.boundaryTitle}</h2>
          <p className="t-lead mt-4">{e.boundaryBody}</p>
        </div>

        <h3 className="t-eyebrow mt-12">{e.whatTitle}</h3>
        <ul className="mt-4 grid gap-3 lg:grid-cols-3">
          {e.whatItems.map((item, idx) => (
            <li key={item.title} className="card p-6">
              <span className="num text-xs text-ink-3">{String(idx + 1).padStart(2, "0")}</span>
              <h4 className="t-h3 mt-3">{item.title}</h4>
              <p className="mt-2 text-[0.9375rem] text-ink-2">{item.body}</p>
            </li>
          ))}
        </ul>

        <div className="card mt-8 p-6 sm:p-8">
          <h3 className="t-h3">{e.notTitle}</h3>
          <ul className="mt-4 grid gap-2.5 text-[0.9375rem] text-ink-2">
            {e.notItems.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden className="num text-ink-3">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="scope" labelledBy="scope-title">
        <SectionHeader
          id="scope-title"
          eyebrow={e.formEyebrow}
          title={e.formTitle}
          intro={e.formIntro}
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <LeadForm
            endpoint="/api/enterprise"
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
            <h3 className="t-h3">{e.asideTitle}</h3>
            <ul className="mt-4 grid gap-3 text-sm text-ink-2">
              {e.aside.map((step) => (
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
