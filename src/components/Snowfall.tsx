import { useMemo, type CSSProperties } from 'react';

interface SnowfallProps {
  count?: number;
}

/** Soft, CSS-only falling snow. Hidden automatically under prefers-reduced-motion. */
export function Snowfall({ count = 48 }: SnowfallProps) {
  const flakes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const size = 2 + Math.random() * 6;
        return {
          id: i,
          style: {
            left: `${Math.random() * 100}%`,
            width: size,
            height: size,
            filter: size > 6 ? 'blur(1px)' : undefined,
            '--dur': `${9 + Math.random() * 12}s`,
            '--delay': `${-Math.random() * 20}s`,
            '--drift': `${-40 + Math.random() * 80}px`,
            '--alpha': `${0.35 + Math.random() * 0.55}`,
          } as CSSProperties,
        };
      }),
    [count],
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {flakes.map((f) => (
        <span key={f.id} className="flake" style={f.style} />
      ))}
    </div>
  );
}
