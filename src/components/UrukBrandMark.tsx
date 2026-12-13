import { siteConfig } from '../config/siteConfig';

interface UrukBrandMarkProps {
  lang: 'ar' | 'en';
  compact?: boolean;
}

export function UrukBrandMark({ lang, compact = false }: UrukBrandMarkProps) {
  if (siteConfig.brand.logoUrl) {
    return (
      <img
        src={siteConfig.brand.logoUrl}
        alt={lang === 'ar' ? 'أوروك' : 'URUK'}
        referrerPolicy="no-referrer"
        className="h-8 w-auto object-contain shrink-0"
      />
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 36 36"
        className="w-7 h-7 text-[#C5A059] shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeOpacity="0.45"
        />
        {/* Cuneiform-inspired wedge triad forming an architectural vessel */}
        <path
          d="M11 10L18 15.5L25 10M18 15.5V26M11 10V21.5C11 24.5 14 26.5 18 26.5C22 26.5 25 24.5 25 21.5V10"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="square"
        />
      </svg>
      <span
        className={
          compact
            ? 'font-inscribed text-lg font-semibold tracking-[0.18em] text-[#F5F0E6]'
            : 'font-inscribed text-xl font-semibold tracking-[0.2em] text-[#F5F0E6]'
        }
      >
        {lang === 'ar' ? 'URUK · أوروك' : 'URUK'}
      </span>
    </span>
  );
}

export function CuneiformDivider({ light = false }: { light?: boolean }) {
  const strokeColor = light ? 'rgba(26, 24, 22, 0.22)' : 'rgba(197, 160, 89, 0.28)';
  const accentColor = light ? '#8E6D32' : '#C5A059';

  return (
    <div className="flex items-center justify-center gap-4 my-6" aria-hidden="true">
      <span className="h-px flex-1 max-w-[120px]" style={{ backgroundColor: strokeColor }} />
      <svg width="28" height="14" viewBox="0 0 28 14" fill="none">
        <path d="M2 7L8 2L14 7L8 12L2 7Z" stroke={accentColor} strokeWidth="1.2" />
        <path d="M14 7L20 2L26 7L20 12L14 7Z" stroke={accentColor} strokeWidth="1.2" />
      </svg>
      <span className="h-px flex-1 max-w-[120px]" style={{ backgroundColor: strokeColor }} />
    </div>
  );
}
