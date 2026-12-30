/* Accessible FAQ list (native details/summary) plus FAQPage structured data. */
export default function Faq({ items, open = 0 }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white shadow-[0_30px_60px_-45px_rgba(0,0,0,0.35)]">
      {items.map((f, i) => (
        <details key={f.q} className="group" open={i === open}>
          <summary className="flex cursor-pointer list-none items-center gap-5 px-6 py-5 sm:px-8 [&::-webkit-details-marker]:hidden">
            <span className="font-display text-sm font-bold text-amber-deep">{String(i + 1).padStart(2, "0")}</span>
            <span className="flex-1 font-display text-lg font-semibold text-ink">{f.q}</span>
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-ink text-ink transition group-open:rotate-45 group-open:border-brand group-open:bg-brand group-open:text-white" aria-hidden="true">
              <span className="absolute h-0.5 w-3.5 rounded bg-current" />
              <span className="absolute h-3.5 w-0.5 rounded bg-current" />
            </span>
          </summary>
          <p className="-mt-1 px-6 pb-6 pl-[3.6rem] leading-relaxed text-muted sm:px-8 sm:pl-[4.1rem]">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const faqSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});
