import { siteConfig } from '../config/siteConfig';

interface UrukBrandMarkProps {
  lang: 'ar' | 'en';
  compact?: boolean;
  showTagline?: boolean;
}

export function UrukBrandMark({
  lang,
  compact = false,
  showTagline = false,
}: UrukBrandMarkProps) {
  if (siteConfig.brand.logoUrl) {
    return (
      <img
        src={siteConfig.brand.logoUrl}
        alt={lang === 'ar' ? 'أوروك' : 'URUK'}
        referrerPolicy="no-referrer"
        className={compact ? 'h-7 w-auto object-contain shrink-0' : 'h-10 w-auto object-contain shrink-0'}
      />
    );
  }

  return (
    <span className="inline-flex flex-col items-start whitespace-nowrap shrink-0 select-none">
      {/* Vector stencil gold URUK logotype matching the attached official brand mark */}
      <svg
        viewBox="0 0 260 66"
        className={compact ? 'h-7 w-auto' : showTagline ? 'h-12 w-auto' : 'h-8 w-auto'}
        fill="none"
        role="img"
        aria-label={lang === 'ar' ? 'أوروك — URUK' : 'URUK — Born in Mesopotamia'}
      >
        <defs>
          <linearGradient id="urukGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E4C67D" />
            <stop offset="50%" stopColor="#C5A059" />
            <stop offset="100%" stopColor="#A6823E" />
          </linearGradient>
        </defs>

        {/* Stencil URUK Letterforms */}
        <g fill="url(#urukGoldGrad)">
          {/* U */}
          <path d="M4 6H20L17 11V42C17 50 22 55 30 55C32.5 55 34.5 54.5 36.2 53.5L37.5 57.5C35 59 31.8 60 28 60C14 60 7 52 7 40V11L4 6Z" />
          <path d="M42 6H58L55 11V40C55 47.5 52 53 45.5 56.5L43.5 52.5C47.2 50.2 48.5 46 48.5 41V11L42 6Z" />

          {/* R */}
          <path d="M68 6H86L83 11V55L86 60H68L71 55V11L68 6Z" />
          <path d="M87 6H104C116 6 123 12 123 21.5C123 29.5 117.5 35 108 37L124 60H111L95.5 37.5C93.5 37.2 91.5 36.5 89.5 35.5L91 31.5C94 33 98 33.5 101.5 33C109 32 113 27.5 113 21.5C113 14.5 108 10.5 99.5 10.5H87V6Z" />

          {/* U */}
          <path d="M132 6H148L145 11V42C145 50 150 55 158 55C160.5 55 162.5 54.5 164.2 53.5L165.5 57.5C163 59 159.8 60 156 60C142 60 135 52 135 40V11L132 6Z" />
          <path d="M170 6H186L183 11V40C183 47.5 180 53 173.5 56.5L171.5 52.5C175.2 50.2 176.5 46 176.5 41V11L170 6Z" />

          {/* K */}
          <path d="M196 6H214L211 11V55L214 60H196L199 55V11L196 6Z" />
          <path d="M242 6H256L227 33L257 60H242L216 35.5L218 31L242 6Z" />
        </g>
      </svg>

      {showTagline && (
        <span className="font-inscribed text-[10px] sm:text-[11px] tracking-[0.26em] text-[#E6D4A7] mt-1">
          BORN IN MESOPOTAMIA
        </span>
      )}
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
