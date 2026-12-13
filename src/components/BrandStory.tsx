import { Flame } from 'lucide-react';
import { Language, TranslationContent } from '../i18n/translations';
import { siteConfig } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';
import { CuneiformDivider } from './UrukBrandMark';

interface BrandStoryProps {
  lang: Language;
  t: TranslationContent;
}

export function BrandStory({ lang, t }: BrandStoryProps) {
  return (
    <section
      id="story"
      className="bg-[#F5F0E6] text-[#1A1816] py-20 lg:py-28 border-y border-[#1A1816]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#8E6D32] mb-3">
                {t.story.kicker}
              </p>
              <h2
                className={`text-balance text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-tight text-[#1A1816] mb-6 ${
                  lang === 'en' ? 'font-display-en' : 'font-arabic'
                }`}
              >
                {t.story.headline}
              </h2>

              <div className="space-y-4 text-base sm:text-[17px] text-[#1A1816]/82 leading-relaxed">
                {t.story.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Roastery Craft Visual */}
          <div className="lg:col-span-6">
            <div className="border border-[#1A1816]/15 bg-[#EFE8DA] overflow-hidden rounded-lg">
              <div className="aspect-[4/3] overflow-hidden">
                <ResilientImage
                  src={siteConfig.images.storyVisual}
                  alt={
                    lang === 'ar'
                      ? 'زجاجات سيروب فاخرة وتوابل طبيعية ومسحوق الماتشا من أوروك'
                      : 'Botanical syrups, spices, and pure matcha ingredients by URUK'
                  }
                  className="w-full h-full object-cover"
                  fallbackLabel="URUK SYRUPS & TEA"
                />
              </div>
              <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-[#1A1816]/10">
                <div className="flex items-center gap-2 text-xs font-bold text-[#8E6D32]">
                  <Flame className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.story.craftLabel}</span>
                </div>
                <p className="text-xs text-[#1A1816]/75">{t.story.craftCaption}</p>
              </div>
            </div>
          </div>
        </div>

        <CuneiformDivider light />
      </div>
    </section>
  );
}
