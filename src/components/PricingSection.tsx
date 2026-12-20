import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { billingLabel, formatPrice, plans } from "@/data/plans";

export function PricingSection() {
  return (
    <section id="pricing" className="border-b border-line bg-ink-900/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="PRICING"
          title="料金プラン"
          lead="まずは単発で試して、合えば継続、という受け方がおすすめです。表示はすべて税込価格です。"
        />

        <ul className="grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <li
              key={plan.id}
              className={`clip-corner p-px ${plan.recommended ? "bg-volt" : "bg-line"}`}
            >
              <article className="clip-corner flex h-full flex-col bg-ink-900 p-7">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                  {plan.recommended && (
                    <span className="shrink-0 bg-volt px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest text-ink-950">
                      おすすめ
                    </span>
                  )}
                </div>
                <p className="mt-2 min-h-12 text-sm text-mist">{plan.summary}</p>

                <p className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-5xl font-bold leading-none tracking-tight">
                    {formatPrice(plan)}
                  </span>
                  <span className="text-xs text-mist">{billingLabel(plan.billing)}</span>
                </p>
                <p className="mt-3 font-mono text-xs text-volt">{plan.duration}</p>

                <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-sm">
                      <span aria-hidden className="mt-[0.7em] h-1 w-2.5 shrink-0 bg-volt" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/?plan=${plan.id}#contact`}
                  className={`mt-8 w-full ${plan.recommended ? "btn-primary" : "btn-ghost"}`}
                >
                  このプランで申し込む
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
