"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { billingLabel, formatPrice, formatYen, planIds, plans, type PlanId } from "@/data/plans";
import {
  contactSchema,
  ranks,
  roles,
  toFieldErrors,
  type ContactFieldErrors,
  type ContactResponse,
} from "@/lib/contact-schema";

type FormValues = {
  name: string;
  email: string;
  discordId: string;
  riotId: string;
  vodUrl: string;
  rank: string;
  role: string;
  planId: string;
  message: string;
  agree: boolean;
  ageConfirm: boolean;
  website: string;
};

const initialValues: FormValues = {
  name: "",
  email: "",
  discordId: "",
  riotId: "",
  vodUrl: "",
  rank: "",
  role: "",
  // プランが1つしかない場合は最初から選択済みにする
  planId: plans.length === 1 ? plans[0].id : "",
  message: "",
  agree: false,
  ageConfirm: false,
  website: "",
};

type Status =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success" }
  | { type: "error"; message: string };

function isPlanId(value: string | null): value is PlanId {
  return value !== null && (planIds as readonly string[]).includes(value);
}

function Field({
  label,
  required,
  error,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: (props: {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
  }) => ReactNode;
}) {
  const id = useId();
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-center gap-2 text-sm font-bold">
        {label}
        {required ? (
          <span className="bg-gold/15 px-1.5 font-mono text-[10px] font-normal text-gold">
            必須
          </span>
        ) : (
          <span className="font-mono text-[10px] font-normal text-mist">任意</span>
        )}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": describedBy })}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1.5 text-xs text-mist">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export function ContactFormFields() {
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");

  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<Status>({ type: "idle" });

  // 料金カードの「このプランで申し込む」から来たとき、プランを選択済みにする
  useEffect(() => {
    if (isPlanId(planParam)) {
      setValues((prev) => ({ ...prev, planId: planParam }));
    }
  }, [planParam]);

  const set = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.type === "submitting") return;

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(toFieldErrors(parsed.error));
      setStatus({ type: "error", message: "入力内容を確認してください。" });
      return;
    }

    setErrors({});
    setStatus({ type: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json()) as ContactResponse;

      if (data.ok) {
        setStatus({ type: "success" });
        setValues(initialValues);
        return;
      }
      if (data.fieldErrors) setErrors(data.fieldErrors);
      setStatus({ type: "error", message: data.message });
    } catch {
      setStatus({
        type: "error",
        message: "通信に失敗しました。接続を確認して、もう一度お試しください。",
      });
    }
  };

  if (status.type === "success") {
    return (
      <div role="status" className="py-8 text-center">
        <p className="font-mono text-xs tracking-[0.3em] text-gold">REQUEST SENT</p>
        <h3 className="mt-3 font-display text-2xl font-bold">お申し込みを受け付けました</h3>
        <p className="mt-3 text-sm text-mist">
          通常2日以内に、入力いただいたDiscord ID宛にご連絡します。
          <br />
          フレンド申請・メッセージリクエストを受け取れる設定にしてお待ちください。
        </p>
        <button
          type="button"
          className="btn-ghost mt-8"
          onClick={() => setStatus({ type: "idle" })}
        >
          フォームに戻る
        </button>
      </div>
    );
  }

  const submitting = status.type === "submitting";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="お名前" required error={errors.name} hint="ハンドルネーム可">
          {(props) => (
            <input
              {...props}
              type="text"
              className="field"
              autoComplete="nickname"
              value={values.name}
              onChange={(e) => set("name", e.target.value)}
            />
          )}
        </Field>

        <Field label="メールアドレス" required error={errors.email}>
          {(props) => (
            <input
              {...props}
              type="email"
              className="field"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={(e) => set("email", e.target.value)}
            />
          )}
        </Field>

        <Field
          label="Discord ID"
          required
          error={errors.discordId}
          hint="連絡はDiscordで行います"
        >
          {(props) => (
            <input
              {...props}
              type="text"
              className="field"
              autoComplete="off"
              placeholder="username"
              value={values.discordId}
              onChange={(e) => set("discordId", e.target.value)}
            />
          )}
        </Field>

        <Field label="Riot ID" error={errors.riotId} hint="戦績の事前確認に使います">
          {(props) => (
            <input
              {...props}
              type="text"
              className="field"
              autoComplete="off"
              placeholder="ゲーム名#JP1"
              value={values.riotId}
              onChange={(e) => set("riotId", e.target.value)}
            />
          )}
        </Field>

        <Field label="現在のランク" required error={errors.rank}>
          {(props) => (
            <select
              {...props}
              className="field"
              value={values.rank}
              onChange={(e) => set("rank", e.target.value)}
            >
              <option value="">選択してください</option>
              {ranks.map((rank) => (
                <option key={rank} value={rank}>
                  {rank}
                </option>
              ))}
            </select>
          )}
        </Field>

        <Field label="メインロール" required error={errors.role}>
          {(props) => (
            <select
              {...props}
              className="field"
              value={values.role}
              onChange={(e) => set("role", e.target.value)}
            >
              <option value="">選択してください</option>
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          )}
        </Field>
      </div>

      {plans.length === 1 ? (
        <p className="flex flex-wrap items-baseline justify-between gap-2 border border-line bg-ink-800 px-4 py-3 text-sm">
          <span className="font-bold">{plans[0].name}</span>
          <span className="font-mono text-xs text-mist">
            {formatPrice(plans[0])} {billingLabel(plans[0].billing)}
            {plans[0].firstTimePriceJpy !== undefined &&
              ` ／ 初回 ${formatYen(plans[0].firstTimePriceJpy)}`}
          </span>
        </p>
      ) : (
        <Field label="希望プラン" required error={errors.planId}>
          {(props) => (
            <select
              {...props}
              className="field"
              value={values.planId}
              onChange={(e) => set("planId", e.target.value)}
            >
              <option value="">選択してください</option>
              {plans.map((plan) => (
                <option key={plan.id} value={plan.id}>
                  {plan.name}（{formatPrice(plan)} {billingLabel(plan.billing)}
                  {plan.firstTimePriceJpy !== undefined &&
                    ` ／ 初回 ${formatYen(plan.firstTimePriceJpy)}`}
                  ）
                </option>
              ))}
            </select>
          )}
        </Field>
      )}

      <Field
        label="録画のURL"
        error={errors.vodUrl}
        hint="YouTube限定公開 または ギガファイル便のURL。後からDiscordで送っても大丈夫です"
      >
        {(props) => (
          <input
            {...props}
            type="url"
            inputMode="url"
            className="field"
            autoComplete="off"
            placeholder="https://youtu.be/..."
            value={values.vodUrl}
            onChange={(e) => set("vodUrl", e.target.value)}
          />
        )}
      </Field>

      <Field
        label="相談したいこと"
        error={errors.message}
        hint={`困っていること・目標ランク・希望日時など（${values.message.length}/1000）`}
      >
        {(props) => (
          <textarea
            {...props}
            rows={5}
            className="field resize-y"
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
          />
        )}
      </Field>

      {/* ハニーポット: 人間には見えない。ボットが埋めたらサーバー側で破棄する */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => set("website", e.target.value)}
          />
        </label>
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 shrink-0 accent-gold"
            checked={values.agree}
            aria-invalid={Boolean(errors.agree)}
            onChange={(e) => set("agree", e.target.checked)}
          />
          <span>
            <Link href="/legal/terms" target="_blank" className="text-gold underline">
              利用規約
            </Link>
            ・
            <Link href="/legal/privacy" target="_blank" className="text-gold underline">
              プライバシーポリシー
            </Link>
            ・
            <Link href="/legal/tokusho" target="_blank" className="text-gold underline">
              特定商取引法に基づく表記
            </Link>
            を確認し、同意します。
          </span>
        </label>
        {errors.agree && (
          <p role="alert" className="mt-1.5 text-xs text-danger">
            {errors.agree}
          </p>
        )}

        <label className="mt-3 flex cursor-pointer items-start gap-3 text-sm">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 shrink-0 accent-gold"
            checked={values.ageConfirm}
            aria-invalid={Boolean(errors.ageConfirm)}
            onChange={(e) => set("ageConfirm", e.target.checked)}
          />
          <span>18歳以上です。18歳未満の場合は、保護者の同意を得ています。</span>
        </label>
        {errors.ageConfirm && (
          <p role="alert" className="mt-1.5 text-xs text-danger">
            {errors.ageConfirm}
          </p>
        )}
      </div>

      {status.type === "error" && (
        <p
          role="alert"
          className="border border-danger/50 bg-danger/10 px-4 py-3 text-sm text-danger"
        >
          {status.message}
        </p>
      )}

      <button type="submit" className="btn-primary w-full py-4 text-base" disabled={submitting}>
        {submitting ? "送信中…" : "この内容で申し込む"}
      </button>
    </form>
  );
}
