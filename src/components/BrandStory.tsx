import { Flame, Compass } from 'lucide-react';
import { Language, TranslationContent } from '../i18n/translations';
import { siteConfig } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';
import { CuneiformDivider } from './UrukBrandMark';

interface BrandStoryProps {
  lang: Language;
  t: TranslationContent;
}

export function BrandStory({ lang, t }: BrandStoryProps) {
  const { signature } = t.story;

  return (
    <section
      id="story"
      className="bg-[#F5F0E6] text-[#1A1816] py-20 lg:py-28 border-y border-[#1A1816]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left / Editorial Narrative + Roastery Craft Image */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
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

            <div className="border border-[#1A1816]/15 bg-[#EFE8DA] overflow-hidden rounded-lg">
              <div className="aspect-[4/3] overflow-hidden">
                <ResilientImage
                  src={siteConfig.images.roasteryCraft}
                  alt={
                    lang === 'ar'
                      ? 'حبوب القهوة المختصة أثناء التحميص في محمصة أوروك'
                      : 'Freshly roasted specialty coffee beans cooling in URUK roastery'
                  }
                  className="w-full h-full object-cover"
                  fallbackLabel="URUK ROASTERY"
                />
              </div>
              <div className="px-5 py-4 flex items-center justify-between gap-4 border-t border-[#1A1816]/10">
                <div className="flex items-center gap-2 text-xs font-bold text-[#8E6D32]">
                  <Flame className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.story.craftLabel}</span>
                </div>
                <p className="text-xs text-[#1A1816]/70">{t.story.craftCaption}</p>
              </div>
            </div>
          </div>

          {/* Right / Signature Roast Showcase (NO Prices, NO Cart) */}
          <div className="lg:col-span-6 flex">
            <article className="w-full bg-[#1A1816] text-[#F5F0E6] border border-[#C5A059]/30 rounded-lg overflow-hidden flex flex-col justify-between">
              <div className="grid grid-cols-1 sm:grid-cols-12 border-b border-[#C5A059]/20">
                <div className="sm:col-span-5 aspect-[3/4] sm:aspect-auto bg-[#121110]">
                  <ResilientImage
                    src={siteConfig.images.signatureBlend}
                    alt="URUK Espresso Blend"
                    className="w-full h-full object-cover"
                    fallbackLabel="URUK BLEND"
                  />
                </div>
                <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#C5A059] mb-2">
                    {signature.kicker}
                  </p>
                  <h3 className="font-inscribed text-2xl sm:text-3xl font-semibold text-[#F5F0E6] mb-1">
                    {signature.name}
                  </h3>
                  <p className="text-sm text-[#C5A059]/90 font-medium mb-4 tabular-nums">
                    {signature.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#F5F0E6]/75 leading-relaxed">
                    {signature.note}
                  </p>
                </div>
              </div>

              {/* Specification Table */}
              <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                <dl className="divide-y divide-[#C5A059]/15 border-y border-[#C5A059]/15">
                  {signature.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-3 flex items-center justify-between gap-4 text-sm"
                    >
                      <dt className="text-[#F5F0E6]/65">{spec.label}</dt>
                      <dd className="font-semibold text-[#F5F0E6] tabular-nums text-end">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#C5A059] mb-1.5">
                      <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{signature.tastingLabel}</span>
                    </div>
                    <p className="text-sm sm:text-base font-medium text-[#F5F0E6]">
                      {signature.tastingNotes.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#C5A059]/15">
                    <p className="text-xs font-semibold text-[#C5A059] mb-1.5">
                      {signature.brewLabel}
                    </p>
                    <p className="text-sm text-[#F5F0E6]/85 font-medium">
                      {signature.brewMethods.join(' / ')}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        <CuneiformDivider light />
      </div>
    </section>
  );
}
