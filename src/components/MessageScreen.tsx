import { ArrowRight, Gift } from 'lucide-react';
import { Confetti } from './Confetti';
import { Sparkle } from './Sparkle';

interface MessageScreenProps {
  recipientName: string;
  message: string[];
  signature: string;
  signatureNote?: string;
  onContinue: () => void;
}

export function MessageScreen({ recipientName, message, signature, signatureNote, onContinue }: MessageScreenProps) {
  return (
    <section className="flex w-full max-w-lg flex-col items-center [perspective:1200px]">
      <Confetti />

      <article className="letter-in relative w-full rounded-[1.75rem] bg-cream px-7 pb-9 pt-11 text-pine-900 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] sm:px-12 sm:pb-12 sm:pt-14">
        {/* inset gold frame */}
        <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[1.25rem] border border-gold-400/60" />
        <div aria-hidden className="pointer-events-none absolute inset-[18px] rounded-[1.05rem] border border-gold-400/25" />
        {/* wax-seal style medallion */}
        <div aria-hidden className="absolute -top-7 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-wine-500 to-wine-900 text-2xl shadow-lg ring-4 ring-cream">
          <Gift className="h-6 w-6 text-gold-200" strokeWidth={1.8} />
        </div>
        <Sparkle className="-right-2 -top-3" size={22} delay="0.4s" />
        <Sparkle className="-left-3 bottom-10" size={16} delay="1.3s" />

        <h2 className="text-center font-display text-4xl font-semibold leading-tight text-wine-700 sm:text-5xl">
          Hey {recipientName}!
        </h2>
        <div className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

        <div className="mt-6 space-y-4 text-center text-[1.02rem] leading-relaxed text-pine-800 sm:text-lg">
          {message.map((p, i) => (
            <p key={i} className="fade-up" style={{ '--delay': `${0.7 + i * 0.35}s` } as React.CSSProperties}>
              {p}
            </p>
          ))}
        </div>

        <p
          className="fade-up mt-8 text-center font-script text-3xl text-wine-700 sm:text-4xl"
          style={{ '--delay': `${0.8 + message.length * 0.35}s` } as React.CSSProperties}
        >
          — {signature}
        </p>
        {signatureNote && (
          <p
            className="fade-up mt-1 text-center font-display text-base italic text-pine-700/70"
            style={{ '--delay': `${0.9 + message.length * 0.35}s` } as React.CSSProperties}
          >
            ({signatureNote})
          </p>
        )}
      </article>

      <button
        type="button"
        onClick={onContinue}
        className="btn-gold fade-up mt-10 inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-base font-semibold tracking-wide sm:text-lg"
        style={{ '--delay': `${1.2 + message.length * 0.35}s` } as React.CSSProperties}
      >
        See your gift
        <ArrowRight className="h-5 w-5" strokeWidth={2.2} />
      </button>
    </section>
  );
}
