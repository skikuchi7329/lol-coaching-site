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
  /** OP.GG などの戦績ページ。ランクの裏付けとしてリンクする */
  opggUrl: string;
  /** Riot ID（ゲーム名#タグ） */
  riotId: string;
  /** LoLを始めた年。LoL歴はこの年から自動計算される */
  lolStartYear: number;
  /** LoLを始めたシーズンの表記 */
  lolStartSeason: string;
  peakRank: string;
  currentRank: string;
  mainRoles: string;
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
  tags: ["JP サーバー", "メインロール: ADC / SUP", "対象: 初心者〜エメラルド"],

  opggUrl:
    "https://op.gg/lol/summoners/jp/%E5%83%95%E3%81%8C%E5%90%9B%E3%82%92%E5%AE%88%E3%82%8B%E3%81%8B%E3%82%89-%E5%BF%A0%E7%8A%AC%E3%82%A8%E3%82%BA",
  riotId: "僕が君を守るから#忠犬エズ",
  lolStartYear: 2014,
  lolStartSeason: "シーズン4",
  peakRank: "Master",
  currentRank: "Master",
  mainRoles: "ADC / SUP",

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

/** 日本時間での現在の年 */
function currentYearJst(now: Date): number {
  return new Date(now.getTime() + 9 * 60 * 60 * 1000).getUTCFullYear();
}

/** 実績の数値。LoL歴は開始年から毎年自動で増える */
export function getStats(now: Date = new Date()): ProofStat[] {
  const years = currentYearJst(now) - site.lolStartYear;
  return [
    { label: "最高ランク", value: site.peakRank, note: "ソロ/デュオ・JP" },
    { label: "現在ランク", value: site.currentRank, note: "ソロ/デュオ・JP" },
    { label: "LoL歴", value: `${years}年`, note: `${site.lolStartSeason}〜` },
    { label: "メインロール", value: site.mainRoles, note: "ボットレーン" },
  ];
}
