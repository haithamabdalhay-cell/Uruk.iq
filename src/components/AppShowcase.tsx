import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Smartphone,
  Globe,
  RotateCcw,
  Truck,
  Package,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { Language, TranslationContent } from '../i18n/translations';
import { siteConfig } from '../config/siteConfig';
import { Reveal, URUK_EASE } from './MotionPrimitives';

interface AppShowcaseProps {
  lang: Language;
  t: TranslationContent;
  onOpenAppModal: () => void;
}

type MockupTab = 'catalog' | 'reorder' | 'delivery';

export function AppShowcase({ lang, t, onOpenAppModal }: AppShowcaseProps) {
  const [activeTab, setActiveTab] = useState<MockupTab>('catalog');
  const [reorderTriggered, setReorderTriggered] = useState(false);

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const { iosAppUrl, androidAppUrl, webPortalUrl } = siteConfig.appLinks;

  const renderStoreButton = (label: string, url: string, IconComponent: typeof Smartphone) => {
    if (url) {
      return (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-w-0 overflow-hidden inline-flex items-center justify-between gap-2 px-4 py-3 bg-[#121110] hover:bg-[#24211D] border border-[#C5A059]/35 rounded-[4px] text-sm font-semibold text-[#F5F0E6] transition-colors"
        >
          <span className="inline-flex items-center gap-2 min-w-0">
            <IconComponent className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
            <span className="truncate">{label}</span>
          </span>
          <ArrowIcon className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={onOpenAppModal}
        className="w-full min-w-0 overflow-hidden inline-flex items-center justify-between gap-3 px-4 py-3 bg-[#121110] hover:bg-[#24211D] border border-[#C5A059]/25 hover:border-[#C5A059]/55 rounded-[4px] text-sm font-semibold text-[#F5F0E6] transition-colors cursor-pointer"
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          <IconComponent className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
          <span className="truncate">{label}</span>
        </span>
        <span className="text-[11px] font-semibold text-[#C5A059] shrink-0 max-w-[45%] truncate">
          {t.appShowcase.comingSoonBadge}
        </span>
      </button>
    );
  };

  const tabItems: Array<{ key: MockupTab; label: string; Icon: typeof Package }> = [
    { key: 'catalog', label: t.appShowcase.mockup.tabs.catalog, Icon: Package },
    { key: 'reorder', label: t.appShowcase.mockup.tabs.reorder, Icon: RotateCcw },
    { key: 'delivery', label: t.appShowcase.mockup.tabs.delivery, Icon: Truck },
  ];

  return (
    <section
      id="app"
      className="bg-[#1A1816] text-[#F5F0E6] py-20 lg:py-28 border-b border-[#C5A059]/20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Minimal Narrative & Non-Clipping Store Buttons */}
          <Reveal className="lg:col-span-6 space-y-7">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#C5A059]">
                {t.appShowcase.kicker}
              </p>
              <h2
                className={`text-balance text-3xl sm:text-4xl lg:text-[2.95rem] font-bold leading-tight ${
                  lang === 'en' ? 'font-display-en' : 'font-arabic'
                }`}
              >
                {t.appShowcase.headline}
              </h2>
              <p className="text-base text-[#B9AD9A]">{t.appShowcase.subheadline}</p>
            </div>

            <ul className="space-y-2.5 border-y border-[#C5A059]/20 py-5">
              {t.appShowcase.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-3 text-sm sm:text-base text-[#F5F0E6]/88"
                >
                  <Check className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {renderStoreButton(t.appShowcase.iosBtn, iosAppUrl, Smartphone)}
                {renderStoreButton(t.appShowcase.androidBtn, androidAppUrl, Smartphone)}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {renderStoreButton(t.appShowcase.webBtn, webPortalUrl, Globe)}
                <button
                  type="button"
                  onClick={onOpenAppModal}
                  className="w-full min-w-0 inline-flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-[#B78F3A] via-[#CAA553] to-[#DBB96B] hover:opacity-95 text-[#121110] font-bold text-sm rounded-[4px] transition-all duration-200 hover:-translate-y-0.5 text-center leading-tight cursor-pointer"
                >
                  <span>{t.appShowcase.requestAccountBtn}</span>
                </button>
              </div>
            </div>
          </Reveal>

          {/* Animated Mobile Device Preview with Shared-Element Tabs */}
          <Reveal delay={0.12} y={32} className="lg:col-span-6 flex justify-center">
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: URUK_EASE }}
              className="w-full max-w-md bg-[#121110] border border-[#C5A059]/35 rounded-2xl p-4 shadow-2xl"
            >
              <div className="bg-[#1A1816] border border-[#C5A059]/20 rounded-xl overflow-hidden">
                <div className="px-5 py-4 bg-[#121110] border-b border-[#C5A059]/20 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-inscribed text-sm font-semibold text-[#C5A059]">
                      {t.appShowcase.mockup.headerTitle}
                    </p>
                    <p className="text-xs text-[#F5F0E6]/65">{t.appShowcase.mockup.headerCity}</p>
                  </div>
                  <span className="font-inscribed text-xs tracking-[0.2em] text-[#C5A059]">
                    URUK
                  </span>
                </div>

                {/* Sliding Tab Segmented Control */}
                <div className="p-2.5 bg-[#151311] border-b border-[#C5A059]/15 grid grid-cols-3 gap-1">
                  {tabItems.map(({ key, label, Icon }) => {
                    const active = activeTab === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActiveTab(key)}
                        className={`relative py-2 px-2 text-xs font-semibold rounded-[4px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                          active ? 'text-[#121110]' : 'text-[#F5F0E6]/70 hover:text-[#F5F0E6]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="app-mockup-active-tab"
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                            className="absolute inset-0 bg-[#C5A059] rounded-[4px]"
                          />
                        )}
                        <Icon className="w-3.5 h-3.5 shrink-0 relative z-10" aria-hidden="true" />
                        <span className="relative z-10">{label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="p-5 min-h-[260px] flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    {activeTab === 'catalog' && (
                      <motion.div
                        key="tab-catalog"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25, ease: URUK_EASE }}
                        className="space-y-2.5"
                      >
                        {t.appShowcase.mockup.catalogItems.map((item) => (
                          <div
                            key={item.name}
                            className="p-3.5 bg-[#121110] border border-[#C5A059]/15 rounded-md flex items-center justify-between gap-3"
                          >
                            <div>
                              <p className="text-sm font-bold text-[#F5F0E6]">{item.name}</p>
                              <p className="text-xs text-[#F5F0E6]/65 mt-0.5">
                                {item.brand} · {item.unit}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={onOpenAppModal}
                              className="text-sm font-bold text-[#C5A059] hover:text-[#DBB96B] px-2 cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        ))}
                      </motion.div>
                    )}

                    {activeTab === 'reorder' && (
                      <motion.div
                        key="tab-reorder"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25, ease: URUK_EASE }}
                        className="space-y-3.5"
                      >
                        <p className="text-xs font-semibold text-[#C5A059]">
                          {t.appShowcase.mockup.reorderTitle}
                        </p>
                        <div className="space-y-2">
                          {t.appShowcase.mockup.reorderItems.map((line) => (
                            <div
                              key={line}
                              className="p-3 bg-[#121110] border border-[#C5A059]/15 rounded-md text-xs sm:text-sm text-[#F5F0E6]/88 tabular-nums"
                            >
                              {line}
                            </div>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => setReorderTriggered(true)}
                          className="w-full py-2.5 px-4 bg-[#C5A059] hover:bg-[#DBB96B] text-[#121110] font-bold text-xs rounded-[4px] transition-colors cursor-pointer"
                        >
                          {reorderTriggered
                            ? t.appShowcase.mockup.reorderConfirmed
                            : t.appShowcase.mockup.reorderAction}
                        </button>
                      </motion.div>
                    )}

                    {activeTab === 'delivery' && (
                      <motion.div
                        key="tab-delivery"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25, ease: URUK_EASE }}
                        className="space-y-2.5"
                      >
                        <p className="text-xs font-semibold text-[#C5A059]">
                          {t.appShowcase.mockup.deliveryTitle}
                        </p>
                        {t.appShowcase.mockup.deliverySteps.map((step) => (
                          <div
                            key={step.place}
                            className="p-3.5 bg-[#121110] border border-[#C5A059]/15 rounded-md flex items-center justify-between gap-2"
                          >
                            <p className="text-sm font-semibold text-[#F5F0E6]">{step.place}</p>
                            <p className="text-xs text-[#C5A059]/90">{step.window}</p>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
