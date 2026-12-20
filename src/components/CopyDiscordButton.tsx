"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  discordId: string;
  className?: string;
};

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // 非HTTPS環境や権限拒否時のフォールバック
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  }
}

export function CopyDiscordButton({ discordId, className = "" }: Props) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const handleClick = async () => {
    const ok = await copyText(discordId);
    setStatus(ok ? "copied" : "failed");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`group inline-flex items-center gap-3 border border-line bg-ink-900 py-2 pl-4 pr-2 text-left transition hover:border-gold ${className}`}
      aria-label={`Discord ID ${discordId} をコピー`}
    >
      <span className="min-w-0">
        <span className="block font-mono text-[10px] tracking-[0.25em] text-mist">
          DISCORD
        </span>
        <span className="block truncate font-mono text-sm text-bone">{discordId}</span>
      </span>
      <span
        aria-live="polite"
        className={`shrink-0 px-3 py-1.5 font-mono text-xs font-bold transition ${
          status === "copied"
            ? "bg-gold text-ink-950"
            : status === "failed"
              ? "bg-danger text-ink-950"
              : "bg-ink-700 text-bone group-hover:bg-line"
        }`}
      >
        {status === "copied" ? "コピーしました" : status === "failed" ? "コピー失敗" : "コピー"}
      </span>
    </button>
  );
}
