import { RetailTitle } from "@/components/retail/RetailKit";
import type { RetailLandingCopy } from "@/lib/dictionaries/retail-landing/en";

/** Owners' first questions, also published as FAQ data for search engines. */
export function RetailFaq({ copy }: { copy: RetailLandingCopy["faq"] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section aria-labelledby="retail-faq-title" className="shell-wide py-20 md:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <RetailTitle id="retail-faq-title" title={copy.title} />
        <div className="border-t border-line">
          {copy.items.map((item) => (
            <details key={item.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.0625rem] font-medium tracking-tight text-ink focus-visible:outline-offset-[-2px] [&::-webkit-details-marker]:hidden">
                {item.q}
                <span aria-hidden className="relative h-3 w-3 shrink-0">
                  <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ink" />
                  <span className="absolute inset-y-0 start-1/2 w-px bg-ink transition-transform group-open:scale-y-0 ltr:-translate-x-1/2 rtl:translate-x-1/2" />
                </span>
              </summary>
              <p className="max-w-[40rem] pb-6 text-[0.9375rem] leading-relaxed text-ink-secondary">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
