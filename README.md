# LoL コーチングサイト

League of Legends 個人コーチング用のLP。Next.js (App Router) + TypeScript + Tailwind CSS v4。

## 開発

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # 本番ビルド
npm run typecheck
```

## 構成

```
src/
├─ app/
│  ├─ page.tsx               LP本体
│  ├─ api/contact/route.ts   申込フォームの送信先
│  └─ legal/{tokusho,terms,privacy}  特商法表記・利用規約・プライバシーポリシー（雛形）
├─ components/               Header, Hero, ProofSection, PricingSection, ...
├─ data/
│  ├─ site.ts                コーチ名・Discord ID・実績・ランク証明画像
│  └─ plans.ts               料金プラン・FAQ
└─ lib/
   ├─ contact-schema.ts      Zodスキーマ（クライアント/サーバー共用）
   └─ mailer.ts              Resend送信 or モック
```

## 公開前に差し替えるもの

現在の文言・数値はすべて仮のサンプルです。

| 対象 | 場所 |
| --- | --- |
| サイト名・コーチ名・Discord ID・本番URL・実績の数値 | `src/data/site.ts` |
| 料金プラン・FAQ | `src/data/plans.ts` |
| ランク証明スクリーンショット | `public/proof/` に画像を置き、`site.ts` の `proofImages[].src` を設定 |
| 特商法表記・利用規約・プライバシーポリシーの【 】部分 | `src/app/legal/*/page.tsx` |

## 申込フォームの送信

`.env.example` を `.env.local` にコピーして設定します。

- `RESEND_API_KEY` **未設定**: モック動作。申込内容をサーバーログに出力するだけで、メールは送られません。
- `RESEND_API_KEY` **設定済み**: [Resend](https://resend.com) 経由で `CONTACT_TO_EMAIL` 宛に通知メールを送信します。
  `CONTACT_FROM_EMAIL` には Resend で認証済みのドメインのアドレスを指定してください。
