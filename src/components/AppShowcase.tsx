import { useState } from 'react';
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
          className="min-w-0 inline-flex items-center justify-between gap-2 px-4 py-3 bg-[#121110] hover:bg-[#24211D] border border-[#C5A059]/35 rounded-md text-sm font-semibold text-[#F5F0E6] transition-colors"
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
        className="min-w-0 inline-flex items-center justify-between gap-2 px-4 py-3 bg-[#121110] hover:bg-[#24211D] border border-[#C5A059]/25 hover:border-[#C5A059]/55 rounded-md text-sm font-semibold text-[#F5F0E6] transition-colors cursor-pointer"
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          <IconComponent className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
          <span className="truncate">{label}</span>
        </span>
        <span className="text-[11px] font-semibold text-[#C5A059] whitespace-nowrap shrink-0">
          {t.appShowcase.comingSoonBadge}
        </span>
      </button>
    );
  };

  return (
    <section
      id="app"
      className="bg-[#1A1816] text-[#F5F0E6] py-20 lg:py-28 border-y border-[#C5A059]/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Narrative & Store Actions */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#C5A059] mb-3">
                {t.appShowcase.kicker}
              </p>
              <h2
                className={`text-balance text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-tight mb-5 ${
                  lang === 'en' ? 'font-display-en' : 'font-arabic'
                }`}
              >
                {t.appShowcase.headline}
              </h2>
              <p className="text-base sm:text-lg text-[#F5F0E6]/78 leading-relaxed">
                {t.appShowcase.subheadline}
              </p>
            </div>

            <ul className="space-y-3.5 border-y border-[#C5A059]/20 py-6">
              {t.appShowcase.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm sm:text-base text-[#F5F0E6]/88">
                  <Check className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" aria-hidden="true" />
                  <span className="leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {renderStoreButton(t.appShowcase.iosBtn, iosAppUrl, Smartphone)}
                {renderStoreButton(t.appShowcase.androidBtn, androidAppUrl, Smartphone)}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {renderStoreButton(t.appShowcase.webBtn, webPortalUrl, Globe)}
                <button
                  type="button"
                  onClick={onOpenAppModal}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#C5A059] hover:bg-[#D4AF37] text-[#121110] font-bold text-sm rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6]"
                >
                  <span>{t.appShowcase.requestAccountBtn}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Mobile Device Preview */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-md bg-[#121110] border border-[#C5A059]/35 rounded-2xl p-4 shadow-2xl">
              {/* App Frame Inner */}
              <div className="bg-[#1A1816] border border-[#C5A059]/20 rounded-xl overflow-hidden">
                {/* App Top Bar */}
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

                {/* App Navigation Segmented Control */}
                <div className="p-3 bg-[#151311] border-b border-[#C5A059]/15 grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveTab('catalog')}
                    className={`py-2 px-2 text-xs font-semibold rounded flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                      activeTab === 'catalog'
                        ? 'bg-[#C5A059] text-[#121110]'
                        : 'text-[#F5F0E6]/70 hover:text-[#F5F0E6]'
                    }`}
                  >
                    <Package className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.appShowcase.mockup.tabs.catalog}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('reorder')}
                    className={`py-2 px-2 text-xs font-semibold rounded flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                      activeTab === 'reorder'
                        ? 'bg-[#C5A059] text-[#121110]'
                        : 'text-[#F5F0E6]/70 hover:text-[#F5F0E6]'
                    }`}
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.appShowcase.mockup.tabs.reorder}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('delivery')}
                    className={`py-2 px-2 text-xs font-semibold rounded flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                      activeTab === 'delivery'
                        ? 'bg-[#C5A059] text-[#121110]'
                        : 'text-[#F5F0E6]/70 hover:text-[#F5F0E6]'
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.appShowcase.mockup.tabs.delivery}</span>
                  </button>
                </div>

                {/* Interactive App Screen Body */}
                <div className="p-5 min-h-[290px] flex flex-col justify-between">
                  {activeTab === 'catalog' && (
                    <div className="space-y-3">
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
                            className="text-xs font-semibold text-[#C5A059] hover:text-[#D4AF37] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'reorder' && (
                    <div className="space-y-4">
                      <p className="text-xs font-semibold text-[#C5A059]">
                        {t.appShowcase.mockup.reorderTitle}
                      </p>
                      <div className="space-y-2.5">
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
                        className="w-full py-2.5 px-4 bg-[#C5A059] hover:bg-[#D4AF37] text-[#121110] font-bold text-xs rounded-md transition-colors cursor-pointer"
                      >
                        {reorderTriggered
                          ? t.appShowcase.mockup.reorderConfirmed
                          : t.appShowcase.mockup.reorderAction}
                      </button>
                    </div>
                  )}

                  {activeTab === 'delivery' && (
                    <div className="space-y-3">
                      <p className="text-xs font-semibold text-[#C5A059] mb-1">
                        {t.appShowcase.mockup.deliveryTitle}
                      </p>
                      {t.appShowcase.mockup.deliverySteps.map((step) => (
                        <div
                          key={step.place}
                          className="p-3.5 bg-[#121110] border border-[#C5A059]/15 rounded-md"
                        >
                          <p className="text-sm font-semibold text-[#F5F0E6] mb-1">{step.place}</p>
                          <p className="text-xs text-[#C5A059]/90">{step.window}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
