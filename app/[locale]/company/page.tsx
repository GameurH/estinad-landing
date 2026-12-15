import type { Metadata } from "next";
import { Mark } from "@/components/brand/Mark";
import { LeadForm, type FieldDef } from "@/components/forms/LeadForm";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { Section, SectionHeader } from "@/components/sections/Section";
import { pageContext } from "@/components/sections/page-utils";
import { siteV3 } from "@/lib/dictionaries/site-v3";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { l } = await pageContext(params);
  const c = siteV3[l].company;
  return pageMeta(l, "/company", {
    title: c.metaTitle,
    description: c.metaDescription,
  });
}

export default async function CompanyPage({ params }: Props) {
  const { l, d, L } = await pageContext(params);
  const c = siteV3[l].company;
  const m = c.manifesto;
  const f = c.form;

  const fields: FieldDef[] = [
    { name: "name", label: f.name, required: true },
    { name: "company", label: f.company, autoComplete: "organization" },
    { name: "phone", label: f.phone, type: "tel", required: true },
    { name: "email", label: f.email, type: "email" },
    { name: "reason", label: f.reason, type: "select", options: f.reasons, required: true, full: true },
    { name: "message", label: f.message, type: "textarea", placeholder: f.messagePlaceholder, full: true },
  ];

  return (
    <>
      <PageHero
        eyebrow={c.eyebrow}
        title={c.title}
        lead={c.intro}
        primary={{ label: c.contactTitle, href: "#contact" }}
        secondary={{ label: siteV3[l].nav.architecture, href: L("/architecture") }}
      />

      <Section id="manifesto" tone="panel" labelledBy="manifesto-title">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <Mark className="size-6 text-ink" />
              <p className="t-eyebrow mt-4">{m.eyebrow}</p>
            </div>
          </Reveal>
          <Reveal delay={0.05} className="max-w-[42rem] lg:col-span-8">
            <h2 id="manifesto-title" className="t-h2">
              {m.title}
            </h2>
            <div className="mt-8 space-y-5 text-[1.0625rem] leading-relaxed text-ink-2">
              {m.paragraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? "text-ink" : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
            <footer className="mt-10 border-t border-line pt-6">
              <p className="text-base font-semibold text-ink">{m.closing}</p>
              <p className="mt-2 text-sm text-ink-3">{m.signoff}</p>
            </footer>
          </Reveal>
        </div>
      </Section>

      <Section tone="canvas" labelledBy="meaning-title">
        <SectionHeader
          id="meaning-title"
          eyebrow={c.meaningEyebrow}
          title={c.meaningTitle}
          intro={c.meaningBody}
        />
        <ul className="mt-10 grid gap-3 lg:grid-cols-3">
          {c.principles.map((p, idx) => (
            <li key={p.title} className="card p-6">
              <span className="num text-xs text-ink-3">{String(idx + 1).padStart(2, "0")}</span>
              <h3 className="t-h3 mt-3">{p.title}</h3>
              <p className="mt-2 text-[0.9375rem] text-ink-2">{p.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="contact" tone="panel" labelledBy="contact-title">
        <SectionHeader
          id="contact-title"
          eyebrow={c.contactEyebrow}
          title={c.contactTitle}
          intro={c.contactIntro}
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <LeadForm
            endpoint="/api/contact"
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
            <h3 className="t-h3">{c.directTitle}</h3>
            <dl className="mt-4 grid gap-4">
              {c.direct.map((row) => (
                <div key={row.label} className="border-t border-line pt-3 first:border-t-0 first:pt-0">
                  <dt className="text-xs text-ink-3">{row.label}</dt>
                  <dd className="mt-1 text-sm text-ink">
                    {row.href ? (
                      <a href={row.href} className="underline underline-offset-4">
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Section>
    </>
  );
}
