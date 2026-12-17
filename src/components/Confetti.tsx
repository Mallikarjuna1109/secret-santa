import { useMemo, type CSSProperties } from 'react';

const COLORS = ['#d4b26a', '#f3e4bd', '#b8924a', '#8f2a3b', '#fbf6ec', '#1a4a35'];

interface ConfettiProps {
  pieces?: number;
}

/** One-shot festive confetti burst. Renders nothing under prefers-reduced-motion (via CSS). */
export function Confetti({ pieces = 90 }: ConfettiProps) {
  const items = useMemo(
    () =>
      Array.from({ length: pieces }, (_, i) => {
        const w = 5 + Math.random() * 7;
        const shape = i % 3;
        return {
          id: i,
          style: {
            left: `${Math.random() * 100}%`,
            width: w,
            height: shape === 0 ? w : w * (1.6 + Math.random()),
            borderRadius: shape === 0 ? '9999px' : '2px',
            background: COLORS[i % COLORS.length],
            '--dur': `${2.6 + Math.random() * 2.4}s`,
            '--delay': `${Math.random() * 0.9}s`,
            '--drift': `${-120 + Math.random() * 240}px`,
            '--spin': `${360 + Math.random() * 720}deg`,
          } as CSSProperties,
        };
      }),
    [pieces],
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {items.map((c) => (
        <span key={c.id} className="confetti-piece" style={c.style} />
      ))}
    </div>
  );
}
