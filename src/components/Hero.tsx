import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Language, TranslationContent } from '../i18n/translations';
import { siteConfig } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';
import { UrukBrandMark } from './UrukBrandMark';
import { Reveal, URUK_EASE } from './MotionPrimitives';

interface HeroProps {
  lang: Language;
  t: TranslationContent;
  introFinished: boolean;
  onOpenAppModal: () => void;
}

export function Hero({ lang, t, introFinished, onOpenAppModal }: HeroProps) {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const heroRef = useRef<HTMLElement>(null);

  // Continuous scroll-linked depth parallax & gentle zoom on hero photography
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.1]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);

  return (
    <section ref={heroRef} id="top" className="relative bg-[#121110] overflow-hidden">
      {/* Ultra-minimal gallery split Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Narrative Column — Crisp & Quiet */}
          <motion.div
            style={{ y: copyY }}
            className="lg:col-span-5 flex flex-col justify-center space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={introFinished ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.65, delay: 0.05, ease: URUK_EASE }}
            >
              <UrukBrandMark lang={lang} showTagline />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={introFinished ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.6, delay: 0.14, ease: URUK_EASE }}
              className="text-xs font-semibold tracking-[0.18em] text-[#C5A059]"
            >
              {t.hero.kicker}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={introFinished ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
              transition={{ duration: 0.78, delay: 0.2, ease: URUK_EASE }}
              className={`text-balance text-[clamp(2.4rem,4.6vw,4.15rem)] font-bold leading-[1.12] text-[#F5EFE4] ${
                lang === 'en' ? 'font-display-en' : 'font-arabic'
              }`}
            >
              {t.hero.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={introFinished ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.68, delay: 0.3, ease: URUK_EASE }}
              className="text-base sm:text-lg text-[#B9AD9A]"
            >
              {t.hero.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={introFinished ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.65, delay: 0.38, ease: URUK_EASE }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <a
                href="#live-catalog"
                className="group inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#B78F3A] via-[#CAA553] to-[#DBB96B] text-[#121110] font-bold text-sm rounded-[4px] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowIcon
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                    lang === 'ar'
                      ? 'group-hover:-translate-x-1'
                      : 'group-hover:translate-x-1'
                  }`}
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={onOpenAppModal}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-transparent hover:bg-[#1E1914] border border-[#C5A059]/45 hover:border-[#DBB96B] text-[#F5EFE4] font-semibold text-sm rounded-[4px] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
              >
                {t.hero.primaryCta}
              </button>
            </motion.div>
          </motion.div>

          {/* Dominant Studio Visual with Zoom-Reveal & Scroll Parallax */}
          <div className="lg:col-span-7 flex">
            <motion.div
              initial={{ opacity: 0, scale: 1.06 }}
              animate={introFinished ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.06 }}
              transition={{ duration: 1.0, delay: 0.08, ease: URUK_EASE }}
              className="relative w-full min-h-[380px] lg:min-h-[540px] rounded-md overflow-hidden border border-[#C5A059]/25 bg-[#1E1914]"
            >
              <motion.div
                style={{ y: imageY, scale: imageScale }}
                className="w-full h-full will-change-transform"
              >
                <ResilientImage
                  src={siteConfig.images.heroShowcase}
                  alt={t.hero.visualCaptionTitle}
                  className="w-full h-full object-cover"
                  fallbackTitle="URUK"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#121110]/85 via-[#121110]/10 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                <div>
                  <p className="font-inscribed text-xs sm:text-sm tracking-[0.2em] text-[#DBB96B]">
                    {t.hero.visualCaptionTitle}
                  </p>
                  <p className="text-sm sm:text-base font-medium text-[#F5EFE4]/90 mt-1">
                    {t.hero.visualCaptionSubtitle}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Warm Ivory Metrics Strip with Staggered Reveal */}
      <div className="bg-[#F5EFE4] text-[#1C1712] border-y border-[#1C1712]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3">
            {t.hero.metrics.map((metric, idx) => (
              <Reveal
                key={metric.label}
                delay={idx * 0.08}
                y={18}
                className={`flex items-baseline justify-center gap-3 py-3 sm:py-1 ${
                  idx < t.hero.metrics.length - 1
                    ? 'border-b sm:border-b-0 sm:border-e border-[#1C1712]/14'
                    : ''
                } sm:px-6`}
              >
                <span className="font-display-en text-4xl sm:text-5xl font-bold text-[#1C1712] tabular-nums">
                  {metric.value}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#5A4E3F]">
                  {metric.label}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
