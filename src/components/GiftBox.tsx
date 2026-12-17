import { Sparkle } from './Sparkle';

interface GiftBoxProps {
  opening?: boolean;
  className?: string;
}

/**
 * Hand-drawn SVG gift box: burgundy wrapping, champagne-gold satin ribbon.
 * While `opening` it shakes, the lid flies off and light bursts out.
 */
export function GiftBox({ opening = false, className = '' }: GiftBoxProps) {
  return (
    <div className={`gift-box relative mx-auto aspect-[240/250] w-56 sm:w-72 ${opening ? 'is-opening' : ''} ${className}`}>
      {/* ambient glow */}
      <div aria-hidden className="gift-glow absolute inset-[-25%] rounded-full bg-[radial-gradient(circle,rgb(212_178_106/0.28),transparent_62%)]" />
      {/* light rays + burst revealed when the lid comes off */}
      <div aria-hidden className="gift-rays absolute inset-[-70%] rounded-full" />
      <div aria-hidden className="gift-burst absolute inset-[-20%] top-[-10%] rounded-full" />

      <Sparkle className="left-[4%] top-[18%]" size={14} delay="0.2s" />
      <Sparkle className="right-[2%] top-[34%]" size={18} delay="1.1s" duration="3s" />
      <Sparkle className="left-[12%] bottom-[14%]" size={10} delay="1.8s" />
      <Sparkle className="right-[14%] top-[2%]" size={11} delay="0.7s" duration="2.8s" />

      <div className="gift-float relative h-full w-full">
        <svg viewBox="0 0 240 250" className="h-full w-full overflow-visible drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]" role="img" aria-label="A wrapped Christmas gift">
          <defs>
            <linearGradient id="wrap" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#9a2e40" />
              <stop offset="0.55" stopColor="#6b1d2a" />
              <stop offset="1" stopColor="#4a1019" />
            </linearGradient>
            <linearGradient id="wrapLid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#a8354a" />
              <stop offset="1" stopColor="#74202f" />
            </linearGradient>
            <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#9c7a38" />
              <stop offset="0.3" stopColor="#f3e4bd" />
              <stop offset="0.55" stopColor="#d4b26a" />
              <stop offset="0.8" stopColor="#f6ead0" />
              <stop offset="1" stopColor="#a8823a" />
            </linearGradient>
            <linearGradient id="goldV" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f3e4bd" />
              <stop offset="0.5" stopColor="#d4b26a" />
              <stop offset="1" stopColor="#9c7a38" />
            </linearGradient>
            <radialGradient id="bowShine" cx="0.35" cy="0.3" r="0.8">
              <stop offset="0" stopColor="#fff6dc" />
              <stop offset="0.45" stopColor="#d9b96f" />
              <stop offset="1" stopColor="#8f6e30" />
            </radialGradient>
            <pattern id="damask" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <path d="M8 2l1.4 4.6L14 8l-4.6 1.4L8 14l-1.4-4.6L2 8l4.6-1.4z" fill="#f3e4bd" opacity="0.07" />
            </pattern>
          </defs>

          {/* floor shadow */}
          <ellipse cx="120" cy="242" rx="92" ry="8" fill="#000" opacity="0.35" />

          {/* body */}
          <g className="gift-body">
            <rect x="32" y="112" width="176" height="128" rx="5" fill="url(#wrap)" />
            <rect x="32" y="112" width="176" height="128" rx="5" fill="url(#damask)" />
            {/* right-side shade for depth */}
            <rect x="150" y="112" width="58" height="128" rx="5" fill="#000" opacity="0.14" />
            <rect x="32" y="112" width="176" height="12" fill="#000" opacity="0.25" />
            <rect x="107" y="112" width="26" height="128" fill="url(#gold)" />
            <rect x="107" y="112" width="26" height="12" fill="#000" opacity="0.2" />
          </g>

          {/* lid + bow */}
          <g className="gift-lid">
            <rect x="22" y="80" width="196" height="38" rx="5" fill="url(#wrapLid)" />
            <rect x="22" y="80" width="196" height="38" rx="5" fill="url(#damask)" />
            <rect x="22" y="80" width="196" height="5" rx="2.5" fill="#fff" opacity="0.12" />
            <rect x="160" y="80" width="58" height="38" rx="5" fill="#000" opacity="0.12" />
            <rect x="105" y="80" width="30" height="38" fill="url(#gold)" />

            {/* ribbon tails */}
            <path d="M116 86 C 108 100, 96 112, 84 126 L 95 124 L 98 135 C 108 118, 116 104, 120 88 Z" fill="url(#goldV)" />
            <path d="M124 86 C 132 100, 144 112, 156 126 L 145 124 L 142 135 C 132 118, 124 104, 120 88 Z" fill="url(#goldV)" opacity="0.92" />

            {/* loops */}
            <path d="M120 82 C 104 46, 58 34, 54 62 C 51 84, 96 90, 120 82 Z" fill="url(#bowShine)" />
            <path d="M120 82 C 100 62, 72 54, 66 66 C 62 76, 92 84, 120 82 Z" fill="#7d6130" opacity="0.45" />
            <path d="M120 82 C 136 46, 182 34, 186 62 C 189 84, 144 90, 120 82 Z" fill="url(#bowShine)" />
            <path d="M120 82 C 140 62, 168 54, 174 66 C 178 76, 148 84, 120 82 Z" fill="#7d6130" opacity="0.45" />
            {/* highlight strokes */}
            <path d="M70 52 C 84 46, 102 56, 112 72" stroke="#fff8e4" strokeWidth="2" fill="none" opacity="0.55" strokeLinecap="round" />
            <path d="M170 52 C 156 46, 138 56, 128 72" stroke="#fff8e4" strokeWidth="2" fill="none" opacity="0.35" strokeLinecap="round" />

            {/* knot */}
            <ellipse cx="120" cy="82" rx="13" ry="10" fill="url(#bowShine)" />
            <ellipse cx="116" cy="78" rx="5" ry="3" fill="#fff8e4" opacity="0.6" />
          </g>
        </svg>
      </div>
    </div>
  );
}
