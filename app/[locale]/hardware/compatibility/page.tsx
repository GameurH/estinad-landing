import type { Metadata } from "next";
import { LeadPage } from "@/components/forms/LeadPage";
import { HardwareRequestForm } from "@/components/hardware/HardwareRequestForm";
import { pageContext } from "@/components/sections/page-utils";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { l, d } = await pageContext(params);
  return pageMeta(l, "/hardware/compatibility", { title: d.hardware.compatibility.metaTitle, description: d.hardware.compatibility.metaDescription });
}

export default async function HardwareCompatibilityPage({ params }: Props) {
  const { d, L } = await pageContext(params);
  const c = d.hardware.compatibility;
  return (
    <LeadPage
      eyebrow={c.eyebrow}
      title={c.pageTitle}
      intro={c.pageIntro}
      asideTitle={c.outcomesTitle}
      asideItems={c.outcomes}
      form={
        <HardwareRequestForm
          variant="compatibility"
          endpoint="/api/hardware-compatibility"
          privacyHref={L("/legal/privacy")}
          consentLabel={d.common.consentLabel}
          form={d.hardware.form}
          kitOptions={[]}
        />
      }
    />
  );
}
