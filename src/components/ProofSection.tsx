import { SectionHeading } from "@/components/SectionHeading";
import { getStats, site } from "@/data/site";

const principles = [
  {
    title: "「なぜ負けたか」を1つに絞る",
    body: "改善点を10個並べても次の試合では実行できません。毎回、最も勝率に効く1〜2点だけを持ち帰ってもらいます。",
  },
  {
    title: "あなたの試合が教材",
    body: "一般論の講義ではなく、あなた自身の試合の録画をもとに、その場面で取れた選択肢を具体的に示します。",
  },
  {
    title: "再現できる判断基準を渡す",
    body: "「この場面はこう」ではなく、次に似た場面が来たときに自分で判断できる基準として言語化します。",
  },
];

export function ProofSection() {
  return (
    <section id="proof" className="border-b border-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="PROOF"
          title="コーチの実績"
          lead="コーチ本人のランクと戦績は、OP.GGでそのまま確認できます。"
        />

        <dl className="grid grid-cols-2 border-l border-t border-line lg:grid-cols-4">
          {getStats().map((stat) => (
            <div key={stat.label} className="border-b border-r border-line p-5 sm:p-6">
              <dt className="font-mono text-[11px] tracking-[0.2em] text-mist">
                {stat.label}
              </dt>
              <dd className="mt-2 font-display text-3xl font-bold leading-none sm:text-4xl">
                {stat.value}
              </dd>
              {stat.note && (
                <dd className="mt-2 font-mono text-[11px] text-mist">{stat.note}</dd>
              )}
            </div>
          ))}
        </dl>

        <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-mist">
          <span className="font-mono text-xs text-bone">{site.riotId}</span>
          <a
            href={site.opggUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-gold underline underline-offset-4 transition hover:text-bone"
          >
            OP.GGで戦績を確認する
            <span aria-hidden>↗</span>
          </a>
          <a
            href={site.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-gold underline underline-offset-4 transition hover:text-bone"
          >
            X {site.xHandle}
            <span aria-hidden>↗</span>
          </a>
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {principles.map((item, index) => (
            <div key={item.title} className="border-t border-line pt-5">
              <p className="font-mono text-xs text-gold">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm text-mist">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
