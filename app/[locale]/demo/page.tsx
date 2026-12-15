import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm, type FieldDef } from "@/components/forms/LeadForm";
import { LeadPage } from "@/components/forms/LeadPage";
import { pageContext } from "@/components/sections/page-utils";
import { siteV3 } from "@/lib/dictionaries/site-v3";
import { RETAIL_TRIAL_HREF } from "@/lib/product-links";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { l } = await pageContext(params);
  const dm = siteV3[l].demo;
  return pageMeta(l, "/demo", {
    title: dm.metaTitle,
    description: dm.metaDescription,
  });
}

export default async function DemoPage({ params }: Props) {
  const { l, d, L } = await pageContext(params);
  const dm = siteV3[l].demo;
  const f = dm.form;

  const fields: FieldDef[] = [
    { name: "name", label: f.name, required: true },
    { name: "company", label: f.company, autoComplete: "organization" },
    { name: "phone", label: f.phone, type: "tel", required: true },
    { name: "email", label: f.email, type: "email" },
    { name: "product", label: f.product, type: "select", options: f.products, required: true, full: true },
    { name: "wilaya", label: f.wilaya },
    { name: "branches", label: f.branches, type: "number" },
    { name: "message", label: f.message, type: "textarea", placeholder: f.messagePlaceholder, full: true },
  ];

  return (
    <LeadPage
      eyebrow={dm.eyebrow}
      title={dm.title}
      intro={dm.intro}
      asideTitle={dm.asideTitle}
      asideItems={dm.aside}
      extra={
        <div className="card grid gap-3 p-6">
          <h2 className="t-h3">{dm.preferTitle}</h2>
          <p className="text-sm text-ink-2">
            {dm.preferBody}{" "}
            <a href={`mailto:${dm.email}`} className="text-ink underline underline-offset-4">
              {dm.email}
            </a>
            .
          </p>
          <Link href={L(RETAIL_TRIAL_HREF)} className="btn btn-secondary mt-2 justify-self-start">
            {siteV3[l].nav.startTrial}
          </Link>
        </div>
      }
      form={
        <LeadForm
          endpoint="/api/demo"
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
  );
}
