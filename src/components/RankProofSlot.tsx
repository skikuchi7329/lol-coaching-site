import Image from "next/image";
import type { ProofImage } from "@/data/site";

/**
 * ランク証明スクリーンショットの枠。
 * src が null の間はプレースホルダーを表示する。
 * 差し替え方法: public/proof/ に画像を置き、src/data/site.ts の proofImages[].src を設定する。
 */
export function RankProofSlot({ image }: { image: ProofImage }) {
  return (
    <figure className="border border-line bg-ink-900">
      <div className="relative aspect-video overflow-hidden bg-ink-800">
        {image.src ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-3 flex flex-col items-center justify-center gap-2 border border-dashed border-line text-center">
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="h-7 w-7 text-mist/60"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="3" y="5" width="18" height="14" />
              <path d="m3 16 5-5 4 4 3-3 6 6" />
              <circle cx="15.5" cy="9.5" r="1.5" />
            </svg>
            <p className="font-mono text-[11px] tracking-[0.2em] text-mist">
              SCREENSHOT 16:9
            </p>
            <p className="px-4 font-mono text-[10px] leading-relaxed text-mist/60">
              public/proof/ に画像を置き
              <br />
              site.ts の src を設定
            </p>
          </div>
        )}
      </div>
      <figcaption className="border-t border-line px-4 py-3">
        <p className="text-sm font-bold">{image.title}</p>
        <p className="text-xs text-mist">{image.caption}</p>
      </figcaption>
    </figure>
  );
}
