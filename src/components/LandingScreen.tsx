import { Gift } from 'lucide-react';
import { GiftBox } from './GiftBox';
import { Ornament } from './Ornament';

interface LandingScreenProps {
  year: number;
  opening: boolean;
  onUnwrap: () => void;
}

export function LandingScreen({ year, opening, onUnwrap }: LandingScreenProps) {
  return (
    <section className="flex w-full max-w-xl flex-col items-center text-center">
      <div className={opening ? 'fade-out' : 'fade-up'}>
        <Ornament label={`Secret Santa · ${year}`} />
        <h1 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-cream sm:text-6xl">
          A Little Christmas <span className="gold-text italic">Surprise!</span> <span className="not-italic">🎄</span>
        </h1>
        <p className="mt-4 font-display text-xl italic text-gold-100/80 sm:text-2xl">
          Someone has a little something for you...
        </p>
      </div>

      <div className="fade-up my-10 sm:my-12" style={{ '--delay': '0.25s' } as React.CSSProperties}>
        <GiftBox opening={opening} />
      </div>

      <div className={opening ? 'fade-out' : 'fade-up'} style={{ '--delay': '0.5s' } as React.CSSProperties}>
        <button
          type="button"
          onClick={onUnwrap}
          disabled={opening}
          className="btn-gold inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-base font-semibold tracking-wide sm:text-lg"
        >
          <Gift className="h-5 w-5" strokeWidth={2.2} />
          Ready to unwrap?
        </button>
        <p className="mt-4 text-xs tracking-wide text-cream/45">Tap the button to open your gift</p>
      </div>
    </section>
  );
}
