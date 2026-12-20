import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

type Props = {
  eyebrow: string;
  title: string;
  /** 最終更新日（例: "2026年1月1日"） */
  updatedAt: string;
  children: ReactNode;
};

/** 法務系ページ共通のレイアウト */
export function LegalPage({ eyebrow, title, updatedAt, children }: Props) {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
        <p className="mb-3 flex items-center gap-3 font-display text-xs font-bold tracking-[0.3em] text-gold">
          <span aria-hidden className="diamond" />
          {eyebrow}
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-3 font-mono text-xs text-mist">最終更新日: {updatedAt}</p>

        <p className="mt-8 border border-gold/40 bg-gold/5 px-4 py-3 text-xs text-gold">
          このページは雛形です。【 】内は仮の記載のため、公開前に実際の内容へ差し替え、必要に応じて専門家の確認を受けてください。
        </p>

        <div className="mt-10">{children}</div>

        <Link href="/" className="btn-ghost mt-14">
          <span aria-hidden>←</span> トップに戻る
        </Link>
      </main>
      <Footer />
    </>
  );
}
