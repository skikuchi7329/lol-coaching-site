import { SectionHeading } from "@/components/SectionHeading";
import { faqs } from "@/data/plans";

export function FaqSection() {
  return (
    <section id="faq" className="border-b border-line bg-ink-900/40 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-x-16 px-5 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading
          eyebrow="FAQ"
          title="よくある質問"
          lead="ここにない質問は、Discordまたは申込フォームの相談欄からどうぞ。"
        />

        <div className="border-t border-line">
          {faqs.map((faq) => (
            <details key={faq.id} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-sm font-bold transition hover:text-gold sm:text-base [&::-webkit-details-marker]:hidden">
                <span className="flex gap-3">
                  <span aria-hidden className="font-mono text-gold">
                    Q.
                  </span>
                  {faq.question}
                </span>
                <span
                  aria-hidden
                  className="mt-0.5 shrink-0 font-mono text-lg leading-none text-mist transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 pl-8 pr-8 text-sm text-mist">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
