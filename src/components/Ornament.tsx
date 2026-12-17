interface OrnamentProps {
  label: string;
}

/** Thin gold rule with a centred label — used as an elegant eyebrow. */
export function Ornament({ label }: OrnamentProps) {
  return (
    <div className="flex items-center justify-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-gold-300/90 sm:text-xs">
      <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold-400/70 sm:w-14" />
      <span>{label}</span>
      <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold-400/70 sm:w-14" />
    </div>
  );
}
