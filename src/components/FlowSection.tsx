import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";

const steps = [
  {
    title: "フォームから申し込み",
    body: "希望のプランと現在のランク・ロール、困っていることを送ってください。",
  },
  {
    title: "試合の録画を共有",
    body: "見てほしい1試合の録画を、YouTube限定公開またはギガファイル便で共有してください。",
  },
  {
    title: "お支払い",
    body: "Discordで決済ページのリンクをお送りします（クレジットカード）。通話レビューの場合は、あわせて実施日時を決めます。",
  },
  {
    title: "レビュー",
    body: "テキストレビューは改善点をまとめた文章をDiscordでお送りします。通話レビューはDiscord通話で録画を一緒に見返します。",
  },
];

export function FlowSection() {
  return (
    <section id="flow" className="border-b border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="FLOW" title="受講までの流れ" />

        <ol className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="relative bg-ink-950 p-6 sm:p-7">
              <p className="font-display text-5xl font-bold leading-none text-ink-700">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-5 text-base font-bold">{step.title}</h3>
              <p className="mt-2 text-sm text-mist">{step.body}</p>
              {index < steps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute right-5 top-7 hidden font-mono text-gold lg:block"
                >
                  →
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <h3 className="flex items-center gap-3 text-base font-bold">
            <span aria-hidden className="diamond" />
            録画の送り方
          </h3>
          <ul className="mt-5 grid gap-5 md:grid-cols-2">
            {site.vodMethods.map((method) => (
              <li key={method.id} className="border border-line bg-ink-900 p-6">
                <p className="flex items-center justify-between gap-3">
                  <span className="font-bold text-gold">{method.name}</span>
                  {method.recommended && (
                    <span className="border border-hex/60 px-2 py-0.5 font-mono text-[10px] tracking-widest text-hex">
                      おすすめ
                    </span>
                  )}
                </p>
                <p className="mt-2 text-sm text-mist">{method.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
