type Props = {
  /** 英字の小見出し（例: "PRICING"） */
  eyebrow: string;
  title: string;
  lead?: string;
};

export function SectionHeading({ eyebrow, title, lead }: Props) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="mb-3 flex items-center gap-3 font-display text-xs font-bold tracking-[0.3em] text-gold">
        <span aria-hidden className="diamond" />
        {eyebrow}
        <span aria-hidden className="h-px w-16 bg-linear-to-r from-gold to-transparent" />
      </p>
      <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
        {title}
      </h2>
      {lead && <p className="mt-4 text-sm text-mist sm:text-base">{lead}</p>}
    </div>
  );
}
