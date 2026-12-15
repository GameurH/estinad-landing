import type { Metadata } from "next";
import { Suspense } from "react";
import { LeadPage } from "@/components/forms/LeadPage";
import { HardwareQuoteClient } from "@/components/hardware/HardwareQuoteClient";
import { pageContext } from "@/components/sections/page-utils";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { l, d } = await pageContext(params);
  return pageMeta(l, "/hardware/quote", { title: d.hardware.quote.metaTitle, description: d.hardware.quote.metaDescription });
}

export default async function HardwareQuotePage({ params }: Props) {
  const { d, L } = await pageContext(params);
  const q = d.hardware.quote;
  const kitOptions = (Object.keys(d.hardware.kits) as (keyof typeof d.hardware.kits)[]).map((slug) => ({
    value: slug,
    label: d.hardware.kits[slug].shortName || d.hardware.kits[slug].name,
  }));
  const formProps = { privacyHref: L("/legal/privacy"), consentLabel: d.common.consentLabel, form: d.hardware.form, kitOptions };
  return (
    <LeadPage
      eyebrow={q.eyebrow}
      title={q.title}
      intro={q.intro}
      asideTitle={q.asideTitle}
      asideItems={q.aside}
      extra={<p className="px-1 text-xs text-ink-3">{q.note}</p>}
      form={
        <Suspense fallback={<div className="card min-h-[40rem]" aria-busy />}>
          <HardwareQuoteClient {...formProps} />
        </Suspense>
      }
    />
  );
}
