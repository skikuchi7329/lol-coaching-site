import { getPlan } from "@/data/plans";
import { site } from "@/data/site";
import type { ContactInput } from "@/lib/contact-schema";

export type NotifyResult =
  | { ok: true; mode: "discord" | "mock" }
  | { ok: false; mode: "discord"; error: string };

type Field = { name: string; value: string; inline?: boolean };

/** Discordの埋め込みフィールドは空文字不可・1024文字までなので整える */
function field(name: string, value: string, inline = true): Field {
  const text = value.trim() || "（未入力）";
  return { name, value: text.length > 1024 ? `${text.slice(0, 1021)}...` : text, inline };
}

function buildFields(input: ContactInput): Field[] {
  const plan = getPlan(input.planId);
  return [
    field("お名前", input.name),
    field("Discord ID", input.discordId),
    field("希望プラン", plan?.name ?? input.planId),
    field("現在のランク", input.rank),
    field("メインロール", input.role),
    field("Riot ID", input.riotId),
    field("メール", input.email, false),
    field("録画URL", input.vodUrl || "（未入力・後送）", false),
    field("相談内容", input.message, false),
  ];
}

/**
 * 申込内容を通知する。
 * DISCORD_WEBHOOK_URL が設定されていれば Discord のチャンネルに投稿し、
 * なければモックとしてサーバーログに出力するだけにする。
 */
export async function notifyContact(input: ContactInput): Promise<NotifyResult> {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  const fields = buildFields(input);

  if (!webhookUrl) {
    console.info(
      "[contact:mock] DISCORD_WEBHOOK_URL 未設定のため通知をスキップしました\n" +
        fields.map((f) => `${f.name}: ${f.value}`).join("\n"),
    );
    return { ok: true, mode: "mock" };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: site.siteName,
        content: "📩 新しい申し込みがありました",
        embeds: [{ title: `${input.name} さん`, color: 0xc8aa6e, fields }],
        // 入力内容に @everyone などが含まれていてもメンションを発生させない
        allowed_mentions: { parse: [] },
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      return { ok: false, mode: "discord", error: `Discord Webhook ${res.status}: ${detail}` };
    }
    return { ok: true, mode: "discord" };
  } catch (error) {
    return {
      ok: false,
      mode: "discord",
      error: error instanceof Error ? error.message : String(error),
    };
  }
}
