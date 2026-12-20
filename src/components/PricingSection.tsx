import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { billingLabel, formatPrice, plans } from "@/data/plans";

export function PricingSection() {
  // プランが1つのときは横長の1枚カード、複数のときはカードを並べる
  const single = plans.length === 1;

  return (
    <section id="pricing" className="border-b border-line bg-ink-900/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="PRICING"
          title="料金"
          lead="1試合単位の都度払いです。入会金や月額料金はありません。表示は税込価格です。"
        />

        <ul className={single ? "max-w-4xl" : "grid gap-5 lg:grid-cols-3"}>
          {plans.map((plan) => {
            const highlight = single || plan.recommended;
            return (
              <li
                key={plan.id}
                className={`clip-corner p-px ${highlight ? "bg-volt" : "bg-line"}`}
              >
                <article
                  className={`clip-corner h-full bg-ink-900 p-7 sm:p-9 ${
                    single ? "grid gap-8 md:grid-cols-2 md:gap-12" : "flex flex-col"
                  }`}
                >
                  <div className="flex flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                      {plan.recommended && !single && (
                        <span className="shrink-0 bg-volt px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest text-ink-950">
                          おすすめ
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-mist">{plan.summary}</p>

                    <p className="mt-6 flex items-baseline gap-2">
                      <span className="font-display text-5xl font-bold leading-none tracking-tight sm:text-6xl">
                        {formatPrice(plan)}
                      </span>
                      <span className="text-xs text-mist">{billingLabel(plan.billing)}</span>
                    </p>
                    <p className="mt-3 font-mono text-xs text-volt">{plan.duration}</p>
                  </div>

                  <div className="flex flex-1 flex-col">
                    <ul
                      className={`flex-1 space-y-2.5 ${
                        single
                          ? "border-t border-line pt-6 md:border-l md:border-t-0 md:pl-12 md:pt-0"
                          : "mt-6 border-t border-line pt-6"
                      }`}
                    >
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex gap-2.5 text-sm">
                          <span aria-hidden className="mt-[0.7em] h-1 w-2.5 shrink-0 bg-volt" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={single ? "/#contact" : `/?plan=${plan.id}#contact`}
                      className={`mt-8 ${single ? "md:ml-12" : "w-full"} ${
                        highlight ? "btn-primary" : "btn-ghost"
                      }`}
                    >
                      {single ? "申し込む" : "このプランで申し込む"}
                    </Link>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
