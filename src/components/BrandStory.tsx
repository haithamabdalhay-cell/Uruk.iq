import { Language, TranslationContent } from '../i18n/translations';
import { siteConfig } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';
import { CuneiformDivider } from './UrukBrandMark';
import { Reveal, ScrollParallaxFrame } from './MotionPrimitives';

interface BrandStoryProps {
  lang: Language;
  t: TranslationContent;
}

export function BrandStory({ lang, t }: BrandStoryProps) {
  return (
    <section
      id="story"
      className="bg-[#16120E] text-[#F5EFE4] py-20 lg:py-28 border-b border-[#C5A059]/18 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Minimal Editorial Copy */}
          <Reveal className="lg:col-span-5 space-y-5">
            <p className="text-xs font-bold tracking-[0.18em] text-[#C5A059]">
              {t.story.kicker}
            </p>
            <h2
              className={`text-balance text-3xl sm:text-4xl lg:text-[2.95rem] font-bold leading-[1.15] text-[#F5EFE4] ${
                lang === 'en' ? 'font-display-en' : 'font-arabic'
              }`}
            >
              {t.story.headline}
            </h2>
            <p className="text-base sm:text-lg text-[#B9AD9A] leading-relaxed">
              {t.story.body[0]}
            </p>
          </Reveal>

          {/* Botanical & Syrups Image with Continuous Scroll Depth & Zoom */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <ScrollParallaxFrame
              parallaxOffset={30}
              zoomFrom={1.1}
              zoomTo={1.0}
              className="rounded-md border border-[#C5A059]/25 bg-[#1E1914] aspect-[16/10]"
            >
              <ResilientImage
                src={siteConfig.images.storyVisual}
                alt={t.story.visualCaption}
                className="w-full h-full object-cover"
                fallbackTitle="URUK"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121110]/80 via-transparent to-transparent pointer-events-none" />
              <p className="absolute bottom-0 inset-x-0 p-5 text-xs sm:text-sm font-medium text-[#F5EFE4]/90 pointer-events-none">
                {t.story.visualCaption}
              </p>
            </ScrollParallaxFrame>
          </Reveal>
        </div>

        <Reveal delay={0.08} y={12} className="my-6">
          <CuneiformDivider />
        </Reveal>

        {/* Three Ultra-Minimal Numbered Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
          {t.story.pillars.map((pillar, idx) => (
            <Reveal
              key={pillar.number}
              delay={idx * 0.08}
              y={22}
              className="space-y-2 border-t border-[#C5A059]/25 pt-5 group"
            >
              <span className="text-xs font-bold text-[#C5A059] tabular-nums">
                {pillar.number}
              </span>
              <h3 className="text-xl font-bold text-[#F5EFE4] transition-colors group-hover:text-[#DBB96B]">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#B9AD9A]">{pillar.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
