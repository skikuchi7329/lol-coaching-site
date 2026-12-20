import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
};

type Section = { title: string; body: string[] };

// TODO: 【 】内を含め、実際の運用に合わせて内容を見直す
const sections: Section[] = [
  {
    title: "1. 取得する情報",
    body: [
      `${site.siteName}（以下「当サービス」）は、申込フォームおよびDiscordでのやり取りを通じて、次の情報を取得します。`,
      "・お名前（ハンドルネーム可）、メールアドレス、Discord ID",
      "・Riot ID、現在のランク、メインロール",
      "・レビュー対象の試合の録画（YouTubeやギガファイル便のURLを含む）",
      "・相談内容その他、利用者が任意に送信した内容",
      "お支払いは決済代行会社（Stripe）の画面で行われます。クレジットカード番号などの決済情報を当サービスが取得・保存することはありません。",
    ],
  },
  {
    title: "2. 利用目的",
    body: [
      "取得した情報は、次の目的の範囲内で利用します。",
      "・お申し込みへの返信、日程調整その他の連絡",
      "・レビューの実施およびフィードバックの送付",
      "・料金の請求およびお支払いの確認",
      "・お問い合わせへの対応、不正利用の防止",
    ],
  },
  {
    title: "3. 第三者への提供",
    body: [
      "法令に基づく場合を除き、本人の同意なく個人情報を第三者に提供しません。",
      "利用者から受け取った試合の録画やレビューの内容を、本人の同意なく公開または他の目的に利用することはありません。",
    ],
  },
  {
    title: "4. 業務の委託と外部サービスの利用",
    body: [
      "当サービスは、運営に必要な範囲で次の外部サービスを利用しており、これらの事業者に情報の取扱いを委託することがあります。これらの事業者には、日本国外に所在する事業者が含まれます。",
      "・決済: Stripe",
      "・申込通知メールの送信: Resend",
      "・連絡手段: Discord",
      "・【ウェブサイトのホスティング: 利用するサービス名】",
    ],
  },
  {
    title: "5. 保管期間と安全管理",
    body: [
      "取得した情報は、利用目的の達成に必要な期間に限り保管し、【最後のお取引から1年】を目安に削除します。法令により保存が必要なものは、その期間保管します。",
      "情報への不正アクセス、紛失、漏えいを防ぐため、アクセスできる端末・アカウントを限定するなど、必要かつ適切な措置を講じます。",
    ],
  },
  {
    title: "6. 開示・訂正・削除の請求",
    body: [
      "ご本人から、ご自身の個人情報の開示、訂正、利用停止、削除のご請求があった場合は、ご本人であることを確認のうえ、法令に従って速やかに対応します。下記の窓口までご連絡ください。",
    ],
  },
  {
    title: "7. お問い合わせ窓口",
    body: ["【運営者名】", "【連絡用メールアドレス】"],
  },
  {
    title: "8. 改定",
    body: [
      "本ポリシーは、必要に応じて改定することがあります。改定後の内容は、当サイトに掲載した時点から適用します。",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage eyebrow="LEGAL" title="プライバシーポリシー" updatedAt="【年月日】">
      <div className="space-y-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="border-l-2 border-gold pl-3 text-base font-bold">{section.title}</h2>
            <div className="mt-3 space-y-2 text-sm text-mist">
              {section.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </LegalPage>
  );
}
