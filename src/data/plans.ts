/**
 * 料金プランとFAQのデータ。
 * ★ 価格・内容は仮のサンプルです。公開前に実際の内容へ差し替えてください。
 */

/** プランを増やす場合はここにIDを追加する */
export type PlanId = "vod-review";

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
    id: "vod-review",
    name: "VODレビュー",
    summary: "録画1試合を一緒に見返し、負け筋と改善点を洗い出します。",
    priceJpy: 2000,
    firstTimePriceJpy: 500,
    billing: "one-time",
    duration: "1試合まるごと / Discord通話でレビュー",
    features: [
      "リプレイ1試合を通しでレビュー",
      "レーン戦・ウェーブ管理・視界・集団戦の判断をチェック",
      "チャンピオンプール・ルーンの相談",
      "改善ポイントをまとめたメモを送付",
    ],
  },
];

export const faqs: Faq[] = [
  {
    id: "rank",
    question: "どのランク帯でも受けられますか？",
    answer:
      "アイアンからダイヤモンド帯までを主な対象としています。それ以上のランクの方は、お申し込み時にご相談ください。",
  },
  {
    id: "role",
    question: "対応しているロールは？",
    answer:
      "全ロール対応しています。ロールごとの得意・不得意については、お申し込み前にDiscordでお気軽にご質問ください。",
  },
  {
    id: "tools",
    question: "必要なものはありますか？",
    answer:
      "レビューしてほしい試合の録画と、Discord（通話・画面共有）が使える環境があれば受講できます。マイクがない場合はテキストでの受講も可能です。",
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
    id: "first-time",
    question: "初回価格は誰でも使えますか？",
    answer:
      "初めてお申し込みいただく方は、最初の1試合を初回価格で受けられます。2回目以降は通常価格となります。",
  },
  {
    id: "payment",
    question: "支払い方法と支払いのタイミングは？",
    answer:
      "日程確定後にお支払い方法をご案内します。お支払いの確認をもって予約確定となります。詳細は「特定商取引法に基づく表記」をご確認ください。",
  },
  {
    id: "cancel",
    question: "キャンセルや日程変更はできますか？",
    answer:
      "実施日の前日までにご連絡いただければ、日程の変更が可能です。キャンセル・返金の条件は利用規約をご確認ください。",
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
