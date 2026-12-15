import { Reveal } from "@/components/motion/Reveal";
import { SectionCrosshairs, StageCrosshairs } from "./DatumCrosshairs";
import { TwoTone } from "./TwoTone";

type Panel = { title: string; body: string; visual: React.ReactNode };

/** A two-tone heading over two product panels, each with a short caption. */
export function FeaturePair({ id, strong, rest, panels }: { id: string; strong: string; rest: string; panels: [Panel, Panel] }) {
  return (
    <section className="home-gap relative border-t border-line" aria-labelledby={id}>
      <SectionCrosshairs />
      <div className="container-wide">
        <TwoTone id={id} strong={strong} rest={rest} />
        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-6">
          {panels.map((p, i) => (
            <Reveal as="figure" key={p.title} delay={i * 0.06} className="flex flex-col">
              <div className="stage relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl border border-line p-4 sm:p-6 lg:p-7">
                <StageCrosshairs />
                {p.visual}
              </div>
              <figcaption className="mt-5 max-w-md text-[0.9375rem] text-ink-3">
                <span className="font-medium text-ink">{p.title}.</span> {p.body}
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
