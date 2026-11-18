import { Plus } from "lucide-react";

export type Faq = { q: string; a: string };

/** Accessible FAQ built on native <details>. Emits FAQPage structured data when `schema` is set. */
export function FaqList({ faqs, schema }: { faqs: Faq[]; schema?: boolean }) {
  return (
    <>
      <div className="border-b border-charcoal/20">
        {faqs.map((f) => (
          <details key={f.q} className="group border-t border-charcoal/20 py-6">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-5 font-serif text-[25px] font-medium leading-tight [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus aria-hidden className="mt-1 shrink-0 text-champagne-deep transition-transform group-open:rotate-45" size={22} />
            </summary>
            <p className="prose-body mt-4 max-w-xl">{f.a}</p>
          </details>
        ))}
      </div>
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            }),
          }}
        />
      )}
    </>
  );
}
