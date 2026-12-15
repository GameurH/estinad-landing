import type { Locale } from "@/lib/i18n-config";
import type { RetailLandingCopy } from "@/lib/dictionaries/retail-landing/en";
import type { RetailAsset } from "@/lib/media/retail";
import { SectionCrosshairs } from "./DatumCrosshairs";
import { ProductStage } from "@/components/stage/ProductStage";
import { RetailVisual } from "./RetailVisual";
import { RetailWorkflowClient } from "./RetailWorkflowClient";
import { TwoTone } from "./TwoTone";

/** The purchase-to-review workflow with a real screen for every step. */
export function RetailWorkflow({
  locale,
  copy,
  alts,
  stepLabel,
  ofLabel,
}: {
  locale: Locale;
  copy: RetailLandingCopy["features"];
  alts: Record<string, string>;
  stepLabel: string;
  ofLabel: string;
}) {
  const stages = copy.stages;
  return (
    <section id="workflow" className="home-gap relative border-t border-line" aria-labelledby="workflow-title">
      <SectionCrosshairs />
      <div className="container-wide">
        <TwoTone id="workflow-title" strong={copy.title} rest={copy.intro} />
        <p className="t-lead mt-5 max-w-3xl">{copy.lead}</p>
        <div className="mt-8 lg:mt-14">
          <RetailWorkflowClient
            stages={stages.map((s) => ({ id: s.id, navLabel: s.navLabel, title: s.title, body: s.body }))}
            mobileVisuals={stages.map((s) => (
              <ProductStage key={s.id} light={false}>
                <RetailVisual asset={s.id as RetailAsset} locale={locale} alt={alts[s.id]} format="mobile" bare hint={{ mobileVw: 84 }} />
              </ProductStage>
            ))}
            desktopVisuals={stages.map((s) => (
              <ProductStage key={s.id} depth>
                <RetailVisual asset={s.id as RetailAsset} locale={locale} alt={alts[s.id]} format="desktop" bare hint={{ desktopPx: 1024 }} />
              </ProductStage>
            ))}
            navLabel={copy.stagesNavLabel}
            stepLabel={stepLabel}
            ofLabel={ofLabel}
          />
        </div>
      </div>
    </section>
  );
}
