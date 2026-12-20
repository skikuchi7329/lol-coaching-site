"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/data/site";

const navItems = [
  { href: "/#proof", label: "実績" },
  { href: "/#pricing", label: "料金" },
  { href: "/#flow", label: "流れ" },
  { href: "/#faq", label: "FAQ" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-ink-950/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-[0.18em]"
          onClick={() => setOpen(false)}
        >
          <span aria-hidden className="diamond mr-2 align-middle" />
          {site.siteName}
        </Link>

        <nav aria-label="メインメニュー" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-mist transition hover:text-bone"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/#contact" className="btn-primary px-5 py-2">
            申し込む
          </Link>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 h-0.5 w-5 bg-bone transition ${open ? "top-1.5 rotate-45" : "top-0"}`}
            />
            <span
              className={`absolute left-0 h-0.5 w-5 bg-bone transition ${open ? "top-1.5 -rotate-45" : "top-3"}`}
            />
          </span>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="モバイルメニュー"
          className="border-t border-line bg-ink-950 px-5 pb-6 pt-2 md:hidden"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block border-b border-line/60 py-3.5 text-sm"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="btn-primary mt-5 w-full"
            onClick={() => setOpen(false)}
          >
            申し込む
          </Link>
        </nav>
      )}
    </header>
  );
}
