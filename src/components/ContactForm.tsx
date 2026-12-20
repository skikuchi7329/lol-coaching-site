import { Suspense } from "react";
import { ContactFormFields } from "@/components/ContactFormFields";
import { CopyDiscordButton } from "@/components/CopyDiscordButton";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";

export function ContactForm() {
  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-6xl gap-x-16 gap-y-4 px-5 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionHeading
            eyebrow="CONTACT"
            title="VODレビューを申し込む"
            lead="送信後、通常2日以内にDiscordでご連絡します。この時点では料金は発生しません。"
          />
          <div className="mb-10 lg:mb-0">
            <p className="mb-3 text-sm text-mist">
              フォームの前に質問したい場合は、Discordで直接どうぞ。
            </p>
            <CopyDiscordButton discordId={site.discordId} />
          </div>
        </div>

        <div className="clip-corner bg-line p-px">
          <div className="clip-corner bg-ink-900 p-6 sm:p-8">
            {/* useSearchParams を使うため Suspense で囲む */}
            <Suspense fallback={<p className="text-sm text-mist">読み込み中…</p>}>
              <ContactFormFields />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
