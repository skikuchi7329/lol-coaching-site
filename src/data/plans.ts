/**
 * 料金プランとFAQのデータ。
 * ★ 価格・内容は仮のサンプルです。公開前に実際の内容へ差し替えてください。
 */

/** プランを増やす場合はここにIDを追加する */
export type PlanId = "text-review" | "call-review";

export type BillingType = "one-time" | "monthly";

export type Plan = {
  id: PlanId;
  name: string;
  /** 一言での説明 */
  summary: string;
  /** 税込価格（円） */
  priceJpy: number;
  /** 初回のみの税込価格（円）。設定すると「初回 ¥xxx」と表示される */
  firstTimePriceJpy?: number;
  billing: BillingType;
  /** 所要時間・回数などの表記 */
  duration: string;
  features: string[];
  /** 「おすすめ」として強調表示する */
  recommended?: boolean;
};

export type Faq = {
  id: string;
  question: string;
  answer: string;
};

export const plans: Plan[] = [
  {
    id: "text-review",
    name: "テキストレビュー",
    summary: "録画1試合をコーチが見て、改善点をテキストにまとめてお送りします。",
    priceJpy: 2000,
    firstTimePriceJpy: 500,
    billing: "one-time",
    duration: "日程調整なし / 録画受領から3日以内を目安に返信",
    features: [
      "録画1試合を通しでチェック",
      "場面ごとの指摘をタイムスタンプ付きで送付",
      "次の試合で意識するポイントを1〜2点に整理",
      "内容についての質問をDiscordで受付",
    ],
  },
  {
    id: "call-review",
    name: "通話レビュー",
    summary: "Discord通話で録画1試合を一緒に見返し、その場で質問しながら進めます。",
    priceJpy: 3000,
    billing: "one-time",
    duration: "Discord通話 / 画面共有で一緒に視聴",
    features: [
      "録画1試合を止めながら一緒にレビュー",
      "その場面で取れた選択肢をその場で質問・相談",
      "チャンピオンプール・ルーンの相談",
      "改善ポイントをまとめたメモを送付",
    ],
    recommended: true,
  },
];

export const faqs: Faq[] = [
  {
    id: "rank",
    question: "どのランク帯でも受けられますか？",
    answer:
      "初心者の方からエメラルド帯までを対象としています。ランク戦を始めたばかりの方も歓迎です。",
  },
  {
    id: "role",
    question: "対応しているロールは？",
    answer:
      "コーチのメインロールはADCとサポートで、ボットレーンのレビューが最も得意です。他のロールをご希望の場合は、お申し込み前にDiscordでご相談ください。",
  },
  {
    id: "tools",
    question: "必要なものはありますか？",
    answer:
      "レビューしてほしい試合の録画と、Discordのアカウントがあれば受講できます。通話レビューの場合は、Discordで通話できる環境をご用意ください。",
  },
  {
    id: "vod-submit",
    question: "録画はどうやって送ればいいですか？",
    answer:
      "YouTubeに「限定公開」でアップロードしてURLを送っていただく方法をおすすめしています。YouTubeを使いたくない場合は、ギガファイル便で動画ファイルを共有していただいても大丈夫です。URLは申込フォーム、またはDiscordでお送りください。",
  },
  {
    id: "vod-record",
    question: "どんな録画を用意すればいいですか？",
    answer:
      "自分視点で1試合を最初から最後まで録画したものをご用意ください。OBSなどの録画ソフトで試合中に録画するか、試合後にクライアントのリプレイを再生しながら録画する方法があります。クライアントのリプレイファイルはパッチが変わると再生できなくなるため、動画での共有をお願いしています。",
  },
  {
    id: "which-plan",
    question: "テキストレビューと通話レビューはどう違いますか？",
    answer:
      "テキストレビューは、コーチが録画を見て改善点を文章でお送りする形式で、日程を合わせる必要がありません。通話レビューは、Discord通話で録画を一緒に見ながら進める形式で、その場で質問や相談ができます。レビューする試合数はどちらも1試合です。",
  },
  {
    id: "first-time",
    question: "初回価格は誰でも使えますか？",
    answer:
      "初めてお申し込みいただく方は、テキストレビューの最初の1試合を初回価格で受けられます。2回目以降は通常価格となります。通話レビューには初回価格はありません。",
  },
  {
    id: "payment",
    question: "支払い方法と支払いのタイミングは？",
    answer:
      "クレジットカード決済です。お申し込み後、Discordで決済ページ（Stripe）のリンクをお送りしますので、レビューの前にお支払いください。カード情報がコーチに伝わることはありません。",
  },
  {
    id: "cancel",
    question: "キャンセルや日程変更はできますか？",
    answer:
      "通話レビューは、実施日の前日までにご連絡いただければ日程の変更が可能です。キャンセル・返金の条件は利用規約をご確認ください。",
  },
  {
    id: "guarantee",
    question: "ランクが上がることは保証されますか？",
    answer:
      "ランクの上昇を保証するものではありません。コーチングでは、試合ごとの課題を明確にし、ご自身で改善を続けられる状態になることを目指します。",
  },
  {
    id: "boost",
    question: "代行（ブースト）やデュオでのランク上げは依頼できますか？",
    answer:
      "お受けしていません。アカウントの共有・代行はRiot Gamesの利用規約で禁止されているため、コーチングのみご提供しています。",
  },
];

export const planIds = plans.map((plan) => plan.id) as [PlanId, ...PlanId[]];

export function getPlan(id: PlanId): Plan | undefined {
  return plans.find((plan) => plan.id === id);
}

export function formatPrice(plan: Plan): string {
  return `¥${plan.priceJpy.toLocaleString("ja-JP")}`;
}

export function formatYen(amount: number): string {
  return `¥${amount.toLocaleString("ja-JP")}`;
}

export function billingLabel(billing: BillingType): string {
  return billing === "monthly" ? "/ 月（税込）" : "/ 1試合（税込）";
}
