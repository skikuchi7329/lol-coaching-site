import { NextResponse } from "next/server";
import {
  contactSchema,
  toFieldErrors,
  type ContactResponse,
} from "@/lib/contact-schema";
import { sendContactMail } from "@/lib/mailer";

export const runtime = "nodejs";

function json(body: ContactResponse, status: number) {
  return NextResponse.json(body, { status });
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, message: "リクエストの形式が正しくありません。" }, 400);
  }

  // ハニーポットに値が入っていたらボットとみなし、成功を装って破棄する
  if (
    typeof payload === "object" &&
    payload !== null &&
    "website" in payload &&
    payload.website
  ) {
    return json({ ok: true }, 200);
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return json(
      {
        ok: false,
        message: "入力内容を確認してください。",
        fieldErrors: toFieldErrors(parsed.error),
      },
      400,
    );
  }

  const result = await sendContactMail(parsed.data);
  if (!result.ok) {
    console.error("[contact] 送信に失敗しました:", result.error);
    return json(
      {
        ok: false,
        message:
          "送信に失敗しました。時間をおいて再度お試しいただくか、Discordから直接ご連絡ください。",
      },
      502,
    );
  }

  return json({ ok: true }, 200);
}
