import Link from "next/link";
import { CopyDiscordButton } from "@/components/CopyDiscordButton";
import { getStats, site } from "@/data/site";

export function Hero() {
  const [peak, current] = getStats();

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div
        aria-hidden
        className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-hex/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:pb-28">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 border border-line bg-ink-900/80 px-3 py-1 font-mono text-[11px] tracking-[0.25em] text-mist">
            <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-hex" />
            LEAGUE OF LEGENDS / VOD REVIEW
          </p>

          <h1 className="font-display text-4xl font-bold leading-[1.2] tracking-tight sm:text-6xl">
            負け方を変えれば、
            <br />
            <span className="text-gilded">ランクは上がる。</span>
          </h1>

          <p className="mt-6 max-w-xl text-sm text-mist sm:text-base">{site.description}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {site.tags.map((tag) => (
              <li
                key={tag}
                className="border border-line px-2.5 py-1 font-mono text-[11px] text-mist"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <Link href="#contact" className="btn-primary px-8 py-4 text-base">
              VODレビューを申し込む
              <span aria-hidden>→</span>
            </Link>
            <CopyDiscordButton discordId={site.discordId} />
          </div>
        </div>

        {/* スコアボード風のプロフィールカード */}
        <aside className="clip-corner bg-linear-to-b from-gold to-gold-dim p-px">
          <div className="clip-corner bg-ink-900 p-6">
            <div className="flex items-center justify-between border-b border-line pb-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.3em] text-mist">COACH</p>
                <p className="font-display text-2xl font-bold tracking-wide">
                  {site.coachName}
                </p>
              </div>
              <span className="border border-hex/60 px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest text-hex">
                受付中
              </span>
            </div>

            <dl className="grid grid-cols-2 divide-x divide-line">
              {[peak, current].map(
                (stat) =>
                  stat && (
                    <div key={stat.label} className="py-5 first:pr-4 last:pl-4">
                      <dt className="font-mono text-[10px] tracking-[0.2em] text-mist">
                        {stat.label}
                      </dt>
                      <dd className="mt-1 font-display text-3xl font-bold leading-none">
                        {stat.value}
                      </dd>
                      {stat.note && (
                        <dd className="mt-2 font-mono text-[11px] text-mist">{stat.note}</dd>
                      )}
                    </div>
                  ),
              )}
            </dl>

            <Link
              href="#proof"
              className="flex items-center justify-between border-t border-line pt-4 text-xs text-mist transition hover:text-gold"
            >
              ランク証明を見る
              <span aria-hidden>↓</span>
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
