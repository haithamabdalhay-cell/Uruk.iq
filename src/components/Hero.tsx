import { ArrowDown, ArrowLeft, ArrowRight, GraduationCap, Smartphone } from 'lucide-react';
import { Language, TranslationContent } from '../i18n/translations';
import { siteConfig } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  lang: Language;
  t: TranslationContent;
  onOpenAppModal: () => void;
}

export function Hero({ lang, t, onOpenAppModal }: HeroProps) {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden bg-[#121110]"
    >
      {/* Background Atmospheric Photo & Scrim */}
      <div className="absolute inset-0">
        <ResilientImage
          src={siteConfig.images.heroShowcase}
          alt={
            lang === 'ar'
              ? 'مشروبات أوروك: سيروبات عالمية وآيس تي وماتشا للكوفي شوب'
              : 'URUK specialty syrups, iced tea, and matcha beverage bar'
          }
          className="w-full h-full object-cover object-center opacity-55"
          fallbackLabel="URUK BEVERAGE SOLUTIONS"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#121110]/85 via-[#121110]/65 to-[#121110]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 uruk-hairline-grid pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-16 pb-12 lg:pt-24 lg:pb-16 my-auto">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#C5A059] mb-5">
            {t.hero.kicker}
          </p>

          <h1
            className={`text-balance font-bold text-[#F5F0E6] leading-[1.15] mb-6 ${
              lang === 'en' ? 'font-display-en tracking-tight' : 'font-arabic'
            }`}
            style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)' }}
          >
            {t.hero.headline}
          </h1>

          <p className="text-base sm:text-lg text-[#F5F0E6]/82 leading-relaxed max-w-2xl mb-10">
            {t.hero.subheadline}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              type="button"
              onClick={onOpenAppModal}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#C5A059] hover:bg-[#D4AF37] text-[#121110] font-bold text-sm sm:text-base rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6]"
            >
              <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.hero.primaryCta}</span>
              <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <a
              href="#academy"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 border border-[#C5A059]/45 hover:border-[#C5A059] text-[#F5F0E6] hover:text-[#C5A059] bg-[#1A1816]/60 font-semibold text-sm sm:text-base rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
            >
              <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.hero.secondaryCta}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Trust Strip & Scroll Cue */}
      <div className="relative z-10 border-t border-[#C5A059]/20 bg-[#121110]/85 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#F5F0E6]/80">
            {t.hero.trustItems.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-4">
                <span>{item}</span>
                {idx < t.hero.trustItems.length - 1 && (
                  <span className="text-[#C5A059]/60" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>

          <a
            href="#story"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#C5A059] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>{t.hero.scrollCue}</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
