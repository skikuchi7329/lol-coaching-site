/**
 * 料金プランとFAQのデータ。
 * ★ 価格・内容は仮のサンプルです。公開前に実際の内容へ差し替えてください。
 */

export type PlanId = "vod-review" | "live-coaching" | "monthly";

export type BillingType = "one-time" | "monthly";

export type Plan = {
  id: PlanId;
  name: string;
  /** 一言での説明 */
  summary: string;
  /** 税込価格（円） */
  priceJpy: number;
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
    priceJpy: 5000,
    billing: "one-time",
    duration: "60分 / 1試合",
    features: [
      "リプレイ1試合を通しでレビュー",
      "レーン戦・ウェーブ管理のチェック",
      "改善ポイントをまとめたメモを送付",
    ],
  },
  {
    id: "live-coaching",
    name: "ライブコーチング",
    summary: "実際のランク戦を観戦しながら、判断をその場でフィードバック。",
    priceJpy: 8000,
    billing: "one-time",
    duration: "90分 / 1〜2試合",
    features: [
      "ランク戦をリアルタイムで観戦・解説",
      "試合後にリプレイで要点を振り返り",
      "チャンピオンプール・ルーンの相談",
      "改善ポイントをまとめたメモを送付",
    ],
    recommended: true,
  },
  {
    id: "monthly",
    name: "月額継続プラン",
    summary: "目標ランクを決めて、1か月単位で伴走します。",
    priceJpy: 28000,
    billing: "monthly",
    duration: "月4回 / 各90分",
    features: [
      "ライブコーチング or VODレビューを月4回",
      "Discordでの質問対応（テキスト）",
      "毎回の課題設定と進捗の振り返り",
      "日程の優先予約",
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
      "Discord（通話・画面共有）と、レビュー対象の試合のリプレイがあれば受講できます。マイクがない場合はテキストでの受講も可能です。",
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

export function billingLabel(billing: BillingType): string {
  return billing === "monthly" ? "/ 月（税込）" : "/ 回（税込）";
}
