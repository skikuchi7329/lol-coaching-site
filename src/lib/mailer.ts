import { getPlan } from "@/data/plans";
import { site } from "@/data/site";
import type { ContactInput } from "@/lib/contact-schema";

export type SendResult =
  | { ok: true; mode: "resend" | "mock" }
  | { ok: false; mode: "resend"; error: string };

function buildBody(input: ContactInput): string {
  const plan = getPlan(input.planId);
  return [
    `【${site.siteName}】コーチングの申し込みがありました`,
    "",
    `お名前: ${input.name}`,
    `メール: ${input.email}`,
    `Discord ID: ${input.discordId}`,
    `Riot ID: ${input.riotId || "（未入力）"}`,
    `録画URL: ${input.vodUrl || "（未入力・後送）"}`,
    `現在のランク: ${input.rank}`,
    `メインロール: ${input.role}`,
    `希望プラン: ${plan?.name ?? input.planId}`,
    "",
    "--- 相談内容 ---",
    input.message || "（未入力）",
  ].join("\n");
}

/**
 * 申込内容を通知する。
 * RESEND_API_KEY が設定されていれば Resend で送信し、なければモックとしてログ出力のみ行う。
 */
export async function sendContactMail(input: ContactInput): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const text = buildBody(input);

  if (!apiKey) {
    console.info("[contact:mock] RESEND_API_KEY 未設定のため送信をスキップしました\n" + text);
    return { ok: true, mode: "mock" };
  }

  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";
  if (!to) {
    return { ok: false, mode: "resend", error: "CONTACT_TO_EMAIL が設定されていません" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `${site.siteName} <${from}>`,
        to: [to],
        reply_to: input.email,
        subject: `[申込] ${input.name} さん / ${getPlan(input.planId)?.name ?? input.planId}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      return { ok: false, mode: "resend", error: `Resend API ${res.status}: ${detail}` };
    }
    return { ok: true, mode: "resend" };
  } catch (error) {
    return {
      ok: false,
      mode: "resend",
      error: error instanceof Error ? error.message : String(error),
    };
  }
}
