import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm, type FieldDef } from "@/components/forms/LeadForm";
import { LeadPage } from "@/components/forms/LeadPage";
import { pageContext } from "@/components/sections/page-utils";
import { siteV3 } from "@/lib/dictionaries/site-v3";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { l } = await pageContext(params);
  const t = siteV3[l].trial;
  return pageMeta(l, "/products/retail/trial", {
    title: t.metaTitle,
    description: t.metaDescription,
  });
}

export default async function RetailTrialPage({ params }: Props) {
  const { l, d, L } = await pageContext(params);
  const t = siteV3[l].trial;
  const f = t.form;

  const fields: FieldDef[] = [
    { name: "shop", label: f.shop, placeholder: f.shopPlaceholder, required: true, autoComplete: "organization" },
    { name: "phone", label: f.phone, type: "tel", placeholder: f.phonePlaceholder, required: true },
    { name: "businessType", label: f.businessType, type: "select", options: f.businessTypes, required: true },
    { name: "counters", label: f.counters, type: "select", options: f.counterOptions, required: true },
    { name: "wilaya", label: f.wilaya, placeholder: f.wilayaPlaceholder, required: true },
    { name: "email", label: f.email, type: "email", placeholder: f.emailPlaceholder },
  ];

  return (
    <div data-force-light className="brand-retail">
      <LeadPage
        eyebrow={t.eyebrow}
        title={t.title}
        intro={t.intro}
        asideTitle={t.includedTitle}
        asideItems={t.included}
        extra={
          <div className="card grid gap-4 p-6">
            <div>
              <h2 className="t-h3">{t.reqsTitle}</h2>
              <ul className="mt-3 grid gap-2 text-sm text-ink-2">
                {t.reqs.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="border-t border-line pt-4 text-xs text-ink-3">{t.handoffNote}</p>
            <Link href={L("/hardware")} className="text-sm font-medium text-ink underline underline-offset-4">
              {siteV3[l].hardware.primaryCta}
            </Link>
          </div>
        }
        form={
          <LeadForm
            endpoint="/api/trial"
            hidden={{ product: "retail", source: "website:retail_trial" }}
            consentLabel={d.common.consentLabel}
            errorRetry={d.common.errorRetry}
            referenceLabel={d.ui.form.reference}
            fields={fields}
            submit={f.submit}
            sending={f.sending}
            sentTitle={f.sentTitle}
            sentBody={f.sentBody}
            whatsappCta={f.whatsappCta}
            whatsappMessagePrefix={f.whatsappPrefix}
            privacyNote={f.privacyNote}
            privacyLink={f.privacyLink}
            privacyHref={L("/legal/privacy")}
          />
        }
      />
    </div>
  );
}
