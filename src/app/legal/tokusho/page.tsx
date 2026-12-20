import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { billingLabel, formatPrice, formatYen, plans } from "@/data/plans";

export const metadata: Metadata = {
  title: "特定商取引法に基づく表記",
};

type Row = { label: string; value: React.ReactNode };

// TODO: 【 】内を実際の情報に差し替える
const rows: Row[] = [
  { label: "販売事業者", value: "【氏名または屋号】" },
  { label: "運営責任者", value: "【氏名】" },
  {
    label: "所在地",
    value: "【住所】（請求があった場合は遅滞なく開示します）",
  },
  {
    label: "電話番号",
    value: "【電話番号】（請求があった場合は遅滞なく開示します）",
  },
  { label: "メールアドレス", value: "【連絡用メールアドレス】" },
  {
    label: "販売価格",
    value: (
      <ul className="space-y-1">
        {plans.map((plan) => (
          <li key={plan.id}>
            {plan.name}: {formatPrice(plan)} {billingLabel(plan.billing)}
            {plan.firstTimePriceJpy !== undefined &&
              `（初回のみ ${formatYen(plan.firstTimePriceJpy)}）`}
          </li>
        ))}
      </ul>
    ),
  },
  {
    label: "商品代金以外の必要料金",
    value: "【振込手数料、通信にかかる費用などはお客様のご負担となります】",
  },
  { label: "支払方法", value: "【銀行振込 / クレジットカード決済 など】" },
  {
    label: "支払時期",
    value: "【日程確定後、実施日の前日までにお支払いください】",
  },
  {
    label: "役務の提供時期",
    value: "【お支払い確認後、双方で合意した日時に提供します】",
  },
  {
    label: "キャンセル・返金",
    value:
      "【実施日の前日までのご連絡で日程変更または全額返金に対応します。当日のキャンセルおよび役務提供後の返金はお受けできません】",
  },
  {
    label: "動作環境",
    value: "【Discord（通話・画面共有）が利用できる環境が必要です】",
  },
];

export default function TokushoPage() {
  return (
    <LegalPage eyebrow="LEGAL" title="特定商取引法に基づく表記" updatedAt="【年月日】">
      <dl className="border-t border-line">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid gap-1 border-b border-line py-5 sm:grid-cols-[13rem_1fr] sm:gap-6"
          >
            <dt className="text-sm font-bold">{row.label}</dt>
            <dd className="text-sm text-mist">{row.value}</dd>
          </div>
        ))}
      </dl>
    </LegalPage>
  );
}
