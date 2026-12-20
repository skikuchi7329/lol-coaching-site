import { z } from "zod";
import { planIds } from "@/data/plans";

export const ranks = [
  "アンランク",
  "アイアン",
  "ブロンズ",
  "シルバー",
  "ゴールド",
  "プラチナ",
  "エメラルド",
  "ダイヤモンド",
  "マスター以上",
] as const;

export const roles = ["TOP", "JUNGLE", "MID", "ADC", "SUPPORT"] as const;

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

/** クライアント・サーバー共用の申込フォームスキーマ */
export const contactSchema = z.object({
  name: z
    .string("入力してください")
    .trim()
    .min(1, "お名前（ハンドルネーム可）を入力してください")
    .max(50, "50文字以内で入力してください"),
  email: z
    .string("入力してください")
    .trim()
    .min(1, "メールアドレスを入力してください")
    .max(254, "メールアドレスが長すぎます")
    .pipe(z.email("メールアドレスの形式が正しくありません")),
  discordId: z
    .string("入力してください")
    .trim()
    .min(2, "Discord IDを入力してください")
    .max(40, "40文字以内で入力してください"),
  riotId: z
    .string("入力してください")
    .trim()
    .max(40, "40文字以内で入力してください")
    .refine((v) => v === "" || /^.{3,16}#[\p{L}\p{N}]{3,5}$/u.test(v), {
      message: "「ゲーム名#タグ」の形式で入力してください（例: Summoner#JP1）",
    }),
  vodUrl: z
    .string("入力してください")
    .trim()
    .max(300, "300文字以内で入力してください")
    .refine((v) => v === "" || isHttpUrl(v), {
      message: "https:// から始まるURLを入力してください",
    }),
  rank: z.enum(ranks, "現在のランクを選択してください"),
  role: z.enum(roles, "メインロールを選択してください"),
  planId: z.enum(planIds, "希望プランを選択してください"),
  message: z
    .string("入力してください")
    .trim()
    .max(1000, "1000文字以内で入力してください"),
  agree: z.literal(true, "利用規約などへの同意が必要です"),
  ageConfirm: z.literal(true, "確認のうえチェックを入れてください"),
  /** ハニーポット。人間には見えない項目で、値が入っていたらボットとみなす */
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactFieldErrors = Partial<Record<keyof ContactInput, string>>;

/** Zodのエラーを「フィールド名 → 最初のメッセージ」に変換する */
export function toFieldErrors(error: z.ZodError): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof ContactInput | undefined;
    if (key && !errors[key]) errors[key] = issue.message;
  }
  return errors;
}

export type ContactResponse =
  | { ok: true }
  | { ok: false; message: string; fieldErrors?: ContactFieldErrors };
