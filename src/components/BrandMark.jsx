import { siteConfig } from '../config/siteConfig';

/**
 * Architectural Colonnade Monogram & Wordmark.
 * Flat geometric strokes using a single solid ink (zero gradients or decorative glow dots).
 */
export function BrandMark({ tone = 'dark', compact = false }) {
  const isLight = tone === 'light';
  const size = compact ? 28 : 34;
  const strokeMain = isLight ? '#FFFFFF' : '#111817';
  const accentStroke = isLight ? '#D4A96A' : '#0F6E66';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="4"
          stroke={isLight ? 'rgba(255,255,255,0.28)' : '#DDE2E0'}
          strokeWidth="1.25"
        />
        <path
          d="M9.5 26V16.5C9.5 11.8056 13.3056 8 18 8C22.6944 8 26.5 11.8056 26.5 16.5V26"
          stroke={strokeMain}
          strokeWidth="1.8"
          strokeLinecap="square"
        />
        <path
          d="M14 26V17C14 14.7909 15.7909 13 18 13C20.2091 13 22 14.7909 22 17V26"
          stroke={accentStroke}
          strokeWidth="1.5"
          strokeLinecap="square"
        />
        <line
          x1="7.5"
          y1="26"
          x2="28.5"
          y2="26"
          stroke={strokeMain}
          strokeWidth="1.5"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif tracking-[0.12em] uppercase ${
            compact ? 'text-[15px]' : 'text-lg'
          } font-medium ${isLight ? 'text-white' : 'text-[#111817]'}`}
        >
          {siteConfig.brandWordmarkPrimary}
        </span>
        <span
          className={`font-sans text-[10px] font-medium tracking-[0.22em] uppercase mt-0.5 ${
            isLight ? 'text-[#D4A96A]' : 'text-[#626E6B]'
          }`}
        >
          {siteConfig.brandWordmarkSecondary}
        </span>
      </span>
    </span>
  );
}
