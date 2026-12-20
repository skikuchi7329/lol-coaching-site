import type { Metadata, Viewport } from "next";
import { site } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.siteName} | LoL VODレビュー`,
    template: `%s | ${site.siteName}`,
  },
  description: site.description,
  robots: site.noindex ? { index: false, follow: false } : undefined,
  openGraph: {
    title: `${site.siteName} | LoL VODレビュー`,
    description: site.description,
    type: "website",
    locale: "ja_JP",
  },
};

export const viewport: Viewport = {
  themeColor: "#010a13",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
