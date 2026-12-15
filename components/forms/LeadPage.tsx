import { PageHero } from "@/components/sections/PageHero";
import { CheckList } from "@/components/sections/Cards";

/** Form page frame: hero, the form, and a side panel of what happens next. */
export function LeadPage({
  eyebrow,
  title,
  intro,
  form,
  asideTitle,
  asideItems,
  extra,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  form: React.ReactNode;
  asideTitle: string;
  asideItems: string[];
  extra?: React.ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} lead={intro} />
      <section className="section-y">
        <div className="container-x grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div>{form}</div>
          <aside className="grid h-fit gap-4">
            <div className="card p-6">
              <h2 className="t-h3">{asideTitle}</h2>
              <CheckList items={asideItems} className="mt-4" />
            </div>
            {extra}
          </aside>
        </div>
      </section>
    </>
  );
}
