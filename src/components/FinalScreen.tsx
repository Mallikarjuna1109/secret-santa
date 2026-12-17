import { ExternalLink, Mail, RotateCcw } from 'lucide-react';
import { GiftCard } from './GiftCard';
import { Ornament } from './Ornament';
import type { GiftConfig } from '../config';

interface FinalScreenProps {
  config: GiftConfig;
  onReplay: () => void;
}

const isSafeUrl = (url: string) => {
  try {
    return ['https:', 'http:', 'mailto:'].includes(new URL(url).protocol);
  } catch {
    return false;
  }
};

export function FinalScreen({ config, onReplay }: FinalScreenProps) {
  const hasUrl = isSafeUrl(config.claimUrl);

  return (
    <section className="flex w-full max-w-xl flex-col items-center text-center">
      <div className="fade-up">
        <Ornament label="Unwrapped" />
        <h2 className="mt-5 font-display text-[2.5rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          Your Gift Is <span className="gold-text italic">Ready!</span> 🎁
        </h2>
      </div>

      <div className="fade-up mt-9 flex w-full justify-center" style={{ '--delay': '0.25s' } as React.CSSProperties}>
        <GiftCard
          brand={config.giftCardBrand}
          label={config.giftCardLabel}
          recipientName={config.recipientName === 'there' ? 'You' : config.recipientName}
          amount={config.giftAmount}
        />
      </div>

      <p
        className="fade-up mt-9 inline-flex items-center gap-2 font-display text-xl italic text-gold-100/85 sm:text-2xl"
        style={{ '--delay': '0.5s' } as React.CSSProperties}
      >
        <Mail aria-hidden className="h-5 w-5 not-italic text-gold-300" />
        Your actual gift is waiting in your inbox!
      </p>

      <div className="fade-up mt-8 flex w-full flex-col items-center gap-4" style={{ '--delay': '0.7s' } as React.CSSProperties}>
        {hasUrl ? (
          <a
            href={config.claimUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex w-full max-w-xs items-center justify-center gap-2.5 rounded-full px-8 py-4 text-lg font-bold tracking-wide sm:max-w-sm"
          >
            Claim Your Gift 🎁
            <ExternalLink aria-hidden className="h-4 w-4 opacity-70" strokeWidth={2.4} />
          </a>
        ) : (
          <p className="rounded-full border border-gold-400/30 px-6 py-3 text-sm text-cream/60">
            Your gift link will appear here soon ✨
          </p>
        )}

        <button
          type="button"
          onClick={onReplay}
          className="btn-ghost inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
        >
          <RotateCcw aria-hidden className="h-4 w-4" />
          Unwrap it again
        </button>
      </div>
    </section>
  );
}
