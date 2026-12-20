import { SectionHeading } from "@/components/SectionHeading";

const steps = [
  {
    title: "フォームから申し込み",
    body: "現在のランク・ロールと、困っていることを送ってください。",
  },
  {
    title: "Discordで日程調整",
    body: "コーチからDiscordでご連絡し、実施日時とレビューする試合を決めます。",
  },
  {
    title: "お支払い",
    body: "日程確定後にお支払い方法をご案内します。確認が取れた時点で予約確定です。",
  },
  {
    title: "VODレビュー実施",
    body: "Discordの通話と画面共有でリプレイを一緒に見返します。終了後に改善ポイントのメモをお送りします。",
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
                  className="absolute right-5 top-7 hidden font-mono text-volt lg:block"
                >
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
