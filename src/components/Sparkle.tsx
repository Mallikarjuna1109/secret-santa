import type { CSSProperties } from 'react';

interface SparkleProps {
  className?: string;
  size?: number;
  delay?: string;
  duration?: string;
}

/** Four-point gold star that twinkles. */
export function Sparkle({ className = '', size = 14, delay = '0s', duration = '2.4s' }: SparkleProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`sparkle absolute ${className}`}
      style={{ '--delay': delay, '--dur': duration } as CSSProperties}
    >
      <path d="M12 0c.8 6.4 4.8 10.6 12 12-7.2 1.4-11.2 5.6-12 12-.8-6.4-4.8-10.6-12-12C7.2 10.6 11.2 6.4 12 0z" fill="#f3e4bd" />
    </svg>
  );
}
