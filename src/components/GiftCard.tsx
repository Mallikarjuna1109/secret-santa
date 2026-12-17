import { useRef, type PointerEvent } from 'react';
import { Snowflake } from 'lucide-react';

interface GiftCardProps {
  brand: string;
  label: string;
  recipientName: string;
  amount?: string;
}

/**
 * Elegant gift-card illustration with a gentle 3D tilt on hover.
 * The voucher code is deliberately never shown — it lives in the recipient's inbox.
 */
export function GiftCard({ brand, label, recipientName, amount }: GiftCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty('--ry', `${x * 14}deg`);
    ref.current.style.setProperty('--rx', `${-y * 14}deg`);
  };
  const onLeave = () => {
    ref.current?.style.setProperty('--ry', '0deg');
    ref.current?.style.setProperty('--rx', '0deg');
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      role="img"
      aria-label={`${brand} ${label} for ${recipientName}`}
      className="gift-card relative aspect-[1.586] w-full max-w-[22rem] overflow-hidden rounded-[1.1rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7),0_0_0_1px_rgba(212,178,106,0.45)] sm:max-w-[26rem]"
    >
      {/* fine foil frame */}
      <div aria-hidden className="absolute inset-2.5 rounded-[0.8rem] border border-gold-400/35" />

      {/* vertical ribbon with bow */}
      <div aria-hidden className="absolute inset-y-0 right-[18%] w-7 bg-gradient-to-r from-gold-700 via-gold-200 to-gold-500 opacity-95 shadow-[0_0_12px_rgba(0,0,0,0.4)]" />
      <svg aria-hidden viewBox="0 0 80 50" className="absolute right-[calc(18%-1.65rem)] top-[14%] w-[4.75rem]">
        <path d="M40 25 C 30 4, 6 2, 6 18 C 6 32, 28 30, 40 25 Z" fill="#e6cc8f" />
        <path d="M40 25 C 50 4, 74 2, 74 18 C 74 32, 52 30, 40 25 Z" fill="#d4b26a" />
        <path d="M37 27 L 28 48 L 34 45 L 37 50 L 41 28 Z M43 27 L 52 48 L 46 45 L 43 50 L 39 28 Z" fill="#b8924a" />
        <ellipse cx="40" cy="25" rx="6.5" ry="5.5" fill="#f3e4bd" />
      </svg>

      <div className="relative flex h-full flex-col justify-between p-5 text-left sm:p-6">
        <div>
          <p className="font-sans text-lg font-bold tracking-tight text-cream sm:text-xl">{brand}</p>
          <p className="mt-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-gold-300 sm:text-[0.68rem]">{label}</p>
        </div>

        <p className="pr-[26%] font-script text-[1.9rem] leading-none text-gold-200 sm:text-[2.3rem]">Merry Christmas</p>

        <div className="flex items-end justify-between pr-[22%]">
          <div>
            <p className="text-[0.58rem] uppercase tracking-[0.25em] text-cream/45">Specially for</p>
            <p className="font-display text-lg font-semibold text-cream sm:text-xl">{recipientName}</p>
          </div>
          {amount ? (
            <p className="font-display text-2xl font-semibold text-gold-200">{amount}</p>
          ) : (
            <Snowflake aria-hidden className="h-5 w-5 text-gold-300/70" />
          )}
        </div>
      </div>

      <div aria-hidden className="gift-card-sheen pointer-events-none absolute inset-0" />
    </div>
  );
}
