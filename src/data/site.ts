/**
 * サイト全体で使う基本情報。
 * ★ ここの値はすべて仮のサンプルです。公開前に必ず実際の内容へ差し替えてください。
 */

export type ProofStat = {
  label: string;
  value: string;
  /** 値の補足（シーズン名など） */
  note?: string;
};

export type ProofImage = {
  id: string;
  /** 枠の見出し */
  title: string;
  /** 補足説明 */
  caption: string;
  /**
   * 画像パス。public/ 配下に置いたファイルを "/proof/xxx.png" の形で指定する。
   * null の間はプレースホルダー枠が表示される。
   */
  src: string | null;
  alt: string;
};

export type VodMethod = {
  id: string;
  name: string;
  description: string;
  /** 推奨する方法に付けるラベル */
  recommended?: boolean;
};

export type SiteConfig = {
  siteName: string;
  coachName: string;
  description: string;
  /** 本番URL（OGPなどに使用） */
  url: string;
  /** true の間は検索エンジンに載らない（noindex）。公開準備ができたら false にする */
  noindex: boolean;
  discordId: string;
  /** メインロール・サーバーなどHeroに出す短いタグ */
  tags: string[];
  stats: ProofStat[];
  proofImages: ProofImage[];
  /** 録画（VOD）の受け取り方法 */
  vodMethods: VodMethod[];
};

export const site: SiteConfig = {
  siteName: "RIFT COACHING",
  coachName: "YOUR NAME", // TODO: コーチ名
  description:
    "League of Legends のVODレビュー専門コーチング。あなたの試合の録画から、「次の1試合で変えること」を具体的に持ち帰ってもらいます。テキストと通話の2形式。",
  url: "https://example.com", // TODO: 本番URL
  noindex: true, // TODO: 仮の内容を差し替え終わったら false にする
  discordId: "your_discord_id", // TODO: Discord ID
  tags: ["JP サーバー", "メインロール: MID", "全ロール対応"], // TODO

  // TODO: 実際の実績に差し替え（証明できる数値だけを載せる）
  stats: [
    { label: "最高ランク", value: "Master", note: "S00 / JP" },
    { label: "現在ランク", value: "Diamond I", note: "ソロ/デュオ" },
    { label: "LoL歴", value: "0年", note: "S0〜" },
    { label: "コーチング実施", value: "0回", note: "累計" },
  ],

  proofImages: [
    {
      id: "current",
      title: "現在のランク",
      caption: "クライアントのプロフィール画面",
      src: null, // 例: "/proof/rank-current.png"
      alt: "現在のランクが分かるプロフィール画面のスクリーンショット",
    },
    {
      id: "peak",
      title: "最高到達ランク",
      caption: "シーズン終了時のランク表示",
      src: null,
      alt: "最高到達ランクが分かるスクリーンショット",
    },
    {
      id: "history",
      title: "戦績サイト",
      caption: "OP.GG などのシーズン履歴",
      src: null,
      alt: "戦績サイトのシーズン履歴スクリーンショット",
    },
  ],

  vodMethods: [
    {
      id: "youtube",
      name: "YouTube 限定公開",
      description:
        "録画をYouTubeに「限定公開」でアップロードし、URLを送ってください。URLを知っている人だけが視聴できます。",
      recommended: true,
    },
    {
      id: "gigafile",
      name: "ギガファイル便",
      description:
        "動画ファイルをギガファイル便にアップロードし、ダウンロードURLを送ってください。保持期限は7日以上に設定してください。",
    },
  ],
};
