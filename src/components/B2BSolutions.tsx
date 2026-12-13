import { useState } from 'react';
import { Coffee, Droplets, Sparkles, Wrench, ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { B2BCategoryKey, Language, TranslationContent } from '../i18n/translations';
import { siteConfig } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';
import { CuneiformDivider } from './UrukBrandMark';

interface B2BSolutionsProps {
  lang: Language;
  t: TranslationContent;
  onOpenAppModal: () => void;
}

const categoryIcons: Record<B2BCategoryKey, typeof Coffee> = {
  coffee: Coffee,
  syrups: Droplets,
  powders: Sparkles,
  equipment: Wrench,
};

export function B2BSolutions({ lang, t, onOpenAppModal }: B2BSolutionsProps) {
  const [activeCategory, setActiveCategory] = useState<B2BCategoryKey>('coffee');
  const activePillar =
    t.b2b.pillars.find((p) => p.key === activeCategory) ?? t.b2b.pillars[0];
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section id="b2b" className="bg-[#121110] text-[#F5F0E6] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#C5A059] mb-3">
            {t.b2b.kicker}
          </p>
          <h2
            className={`text-balance text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-tight mb-5 ${
              lang === 'en' ? 'font-display-en' : 'font-arabic'
            }`}
          >
            {t.b2b.headline}
          </h2>
          <p className="text-base sm:text-lg text-[#F5F0E6]/78 leading-relaxed">
            {t.b2b.subheadline}
          </p>
        </div>

        {/* Reliability Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[#C5A059]/20 divide-y md:divide-y-0 md:divide-x md:rtl:divide-x-reverse divide-[#C5A059]/20 mb-14">
          {t.b2b.reliabilityItems.map((item) => (
            <div key={item.title} className="py-5 md:px-6 first:md:ps-0 last:md:pe-0">
              <h3 className="text-sm font-bold text-[#C5A059] mb-1">{item.title}</h3>
              <p className="text-sm text-[#F5F0E6]/75 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Asymmetric Split: Visual Showcase + 4 Interactive Solution Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mb-14">
          <div className="lg:col-span-5 flex flex-col justify-between border border-[#C5A059]/20 bg-[#1F1D1A] rounded-lg overflow-hidden">
            <div className="aspect-[4/3] lg:aspect-auto lg:flex-1 overflow-hidden">
              <ResilientImage
                src={siteConfig.images.b2bSolutions}
                alt={
                  lang === 'ar'
                    ? 'بار قهوة مختصة مجهز بحلول أوروك للكوفي شوب'
                    : 'Modern specialty coffee bar supplied by URUK B2B solutions'
                }
                className="w-full h-full object-cover"
                fallbackLabel="URUK B2B SUPPLY"
              />
            </div>
            <div className="p-6 border-t border-[#C5A059]/20 bg-[#1A1816]">
              <p className="text-sm text-[#F5F0E6]/85 leading-relaxed mb-4">
                {t.b2b.noPriceNote}
              </p>
              <button
                type="button"
                onClick={onOpenAppModal}
                className="inline-flex items-center gap-2 text-xs font-bold text-[#C5A059] hover:text-[#D4AF37] transition-colors cursor-pointer"
              >
                <span>{t.b2b.appExclusiveLabel}</span>
                <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 4 Solution Pillar Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.b2b.pillars.map((pillar) => {
              const Icon = categoryIcons[pillar.key];
              const isSelected = pillar.key === activeCategory;
              return (
                <button
                  key={pillar.key}
                  type="button"
                  onClick={() => setActiveCategory(pillar.key)}
                  aria-pressed={isSelected}
                  className={`text-start p-6 rounded-lg border transition-colors duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                    isSelected
                      ? 'bg-[#24211D] border-[#C5A059]'
                      : 'bg-[#1F1D1A] border-[#C5A059]/20 hover:border-[#C5A059]/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="font-inscribed text-xs tracking-[0.18em] text-[#C5A059] tabular-nums">
                        {pillar.number}
                      </span>
                      <Icon
                        className={`w-5 h-5 ${
                          isSelected ? 'text-[#C5A059]' : 'text-[#F5F0E6]/60'
                        }`}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-[#F5F0E6] mb-1.5">{pillar.title}</h3>
                    <p className="text-xs text-[#C5A059]/90 mb-3">{pillar.subtitle}</p>
                    <p className="text-sm text-[#F5F0E6]/75 leading-relaxed mb-4">
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="space-y-1.5 pt-3 border-t border-[#C5A059]/15 text-xs text-[#F5F0E6]/75">
                    {pillar.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#C5A059] shrink-0" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Top Requested B2B Items (Strictly NO Prices) */}
        <div className="bg-[#1A1816] border border-[#C5A059]/25 rounded-lg p-6 sm:p-8 mb-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-[#C5A059]/15 mb-6">
            <div>
              <p className="text-xs font-semibold text-[#C5A059] mb-1">
                {activePillar.number} · {activePillar.title}
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-[#F5F0E6]">
                {t.b2b.featuredHeading}
              </h3>
            </div>

            <div
              role="tablist"
              aria-label={t.b2b.featuredHeading}
              className="flex flex-wrap items-center gap-1.5 bg-[#121110] p-1 rounded-md border border-[#C5A059]/20"
            >
              {t.b2b.pillars.map((pillar) => (
                <button
                  key={pillar.key}
                  role="tab"
                  type="button"
                  aria-selected={pillar.key === activeCategory}
                  onClick={() => setActiveCategory(pillar.key)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    pillar.key === activeCategory
                      ? 'bg-[#C5A059] text-[#121110]'
                      : 'text-[#F5F0E6]/75 hover:text-[#F5F0E6]'
                  }`}
                >
                  {pillar.number}. {pillar.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activePillar.featuredItems.map((item) => (
              <div
                key={item.name}
                className="p-5 bg-[#121110] border border-[#C5A059]/15 rounded-md flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3 mb-1.5">
                    <h4 className="text-base font-bold text-[#F5F0E6]">{item.name}</h4>
                    <span className="text-xs font-medium text-[#C5A059] whitespace-nowrap shrink-0">
                      {item.brand}
                    </span>
                  </div>
                  <p className="text-sm text-[#F5F0E6]/75 leading-relaxed">{item.detail}</p>
                </div>

                <div className="pt-3 border-t border-[#C5A059]/10 flex items-center justify-between gap-3 text-xs">
                  <span className="text-[#F5F0E6]/60">{item.packHint}</span>
                  <button
                    type="button"
                    onClick={onOpenAppModal}
                    className="font-semibold text-[#C5A059] hover:text-[#D4AF37] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.b2b.appExclusiveLabel}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Authorized & Partner Brands Grid */}
        <div className="mb-14">
          <CuneiformDivider />
          <p className="text-center text-xs font-semibold tracking-[0.16em] text-[#C5A059] mb-8">
            {t.b2b.partnersHeading}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {t.b2b.partnersList.map((brand) => (
              <div
                key={brand.name}
                className="px-4 py-4 bg-[#1A1816] border border-[#C5A059]/18 hover:border-[#C5A059]/50 rounded-md text-center transition-colors"
              >
                <p className="font-inscribed text-sm font-semibold text-[#F5F0E6] mb-1">
                  {brand.name}
                </p>
                <p className="text-[11px] text-[#C5A059]/75">{brand.origin}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Funnel Banner */}
        <div className="bg-[#1F1D1A] border border-[#C5A059]/35 rounded-lg p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <p className="text-base sm:text-lg font-medium text-[#F5F0E6] max-w-3xl leading-relaxed">
            {t.b2b.bottomBannerText}
          </p>
          <a
            href="#app"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#C5A059] hover:bg-[#D4AF37] text-[#121110] font-bold text-sm rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t.b2b.bottomBannerCta}</span>
            <ArrowIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
