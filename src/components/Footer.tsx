import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink-950">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-lg font-bold tracking-[0.18em]">
              <span aria-hidden className="diamond mr-2 align-middle" />
              {site.siteName}
            </p>
            <p className="mt-2 text-xs text-mist">League of Legends VODレビュー</p>
            <a
              href={site.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block font-mono text-xs text-mist transition hover:text-gold"
            >
              X {site.xHandle}
            </a>
          </div>

          <nav aria-label="フッターメニュー">
            <ul className="flex flex-col gap-3 text-sm text-mist sm:flex-row sm:gap-8">
              <li>
                <Link href="/#pricing" className="transition hover:text-bone">
                  料金
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="transition hover:text-bone">
                  申し込み
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className="transition hover:text-bone">
                  利用規約
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" className="transition hover:text-bone">
                  プライバシーポリシー
                </Link>
              </li>
              <li>
                <Link href="/legal/tokusho" className="transition hover:text-bone">
                  特定商取引法に基づく表記
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-line pt-6 text-[11px] leading-relaxed text-mist/70">
          <p>
            本サイトは Riot Games の承認・後援を受けたものではなく、Riot Games および League of
            Legends の制作・運営に公式に関わる者の見解を反映するものではありません。League of
            Legends および Riot Games は Riot Games, Inc. の商標または登録商標です。
          </p>
          <p className="mt-3 font-mono">
            © {new Date().getFullYear()} {site.siteName}
          </p>
        </div>
      </div>
    </footer>
  );
}
