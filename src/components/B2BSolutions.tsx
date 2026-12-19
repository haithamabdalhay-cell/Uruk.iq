import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Coffee,
  Droplets,
  Leaf,
  RefreshCw,
  Search,
  Settings2,
  Sparkles,
} from 'lucide-react';
import {
  B2BCategoryKey,
  Language,
  TranslationContent,
} from '../i18n/translations';
import { siteConfig } from '../config/siteConfig';
import { SheetSyncState } from '../utils/sheetCatalog';
import { ResilientImage } from './ResilientImage';
import { Reveal, ScrollParallaxFrame, URUK_EASE } from './MotionPrimitives';

interface B2BSolutionsProps {
  lang: Language;
  t: TranslationContent;
  sheetState: SheetSyncState;
  isSyncingSheet: boolean;
  onSyncNow: () => void;
  onOpenSheetModal: () => void;
  onOpenAppModal: () => void;
}

const categoryIcons: Record<B2BCategoryKey, typeof Droplets> = {
  syrups: Droplets,
  iced_tea: Leaf,
  il_doge: Sparkles,
  chai_matcha: Coffee,
};

type StatusFilter = 'all' | 'available' | 'unavailable';

export function B2BSolutions({
  lang,
  t,
  sheetState,
  isSyncingSheet,
  onSyncNow,
  onOpenSheetModal,
  onOpenAppModal,
}: B2BSolutionsProps) {
  const [activeCategory, setActiveCategory] = useState<B2BCategoryKey>('syrups');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [sheetCategoryFilter, setSheetCategoryFilter] = useState<string>('all');

  const currentCategory =
    t.b2b.categories.find((cat) => cat.key === activeCategory) ?? t.b2b.categories[0];

  const sheetCategories = useMemo(() => {
    const unique = new Set<string>();
    for (const p of sheetState.products) {
      if (p.sheetCategory) unique.add(p.sheetCategory);
    }
    return Array.from(unique);
  }, [sheetState.products]);

  const availableCount = useMemo(
    () => sheetState.products.filter((p) => p.available).length,
    [sheetState.products]
  );
  const unavailableCount = sheetState.products.length - availableCount;

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sheetState.products.filter((product) => {
      if (statusFilter === 'available' && !product.available) return false;
      if (statusFilter === 'unavailable' && product.available) return false;
      if (sheetCategoryFilter !== 'all' && product.sheetCategory !== sheetCategoryFilter) {
        return false;
      }
      if (q) {
        const hay = `${product.name} ${product.sheetCategory}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [sheetState.products, searchQuery, statusFilter, sheetCategoryFilter]);

  return (
    <section
      id="b2b"
      className="bg-[#F5EFE4] text-[#1C1712] py-20 lg:py-28 border-b border-[#1C1712]/12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Global Partners Portfolio Band — Quiet Luxury Wordmarks */}
        <div id="brands" className="space-y-10 scroll-mt-24">
          <Reveal className="text-center max-w-xl mx-auto space-y-2">
            <p className="text-xs font-bold tracking-[0.18em] text-[#8E6D32]">
              {t.partners.kicker}
            </p>
            <h2
              className={`text-balance text-3xl sm:text-4xl lg:text-[2.95rem] font-bold leading-tight text-[#1C1712] ${
                lang === 'en' ? 'font-display-en' : 'font-arabic'
              }`}
            >
              {t.partners.headline}
            </h2>
            <p className="text-sm text-[#5A4E3F]">{t.partners.subheadline}</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.partners.items.map((partner, idx) => (
              <Reveal key={partner.name} delay={idx * 0.08} y={24}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.22, ease: URUK_EASE }}
                  className="px-6 py-8 bg-white/60 border border-[#1C1712]/18 hover:border-[#8E6D32] rounded-[4px] text-center space-y-1.5 transition-colors"
                >
                  <p
                    dir="ltr"
                    className="font-display-en text-2xl sm:text-3xl font-bold tracking-[0.06em] text-[#1C1712]"
                  >
                    {partner.name}
                  </p>
                  <p dir="ltr" className="italic text-xs text-[#8E6D32]">
                    {partner.origin}
                  </p>
                  <p className="text-xs text-[#5A4E3F] pt-1">{partner.specialty}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Interactive 4-Pillar Beverage Showcase with Sliding layoutId Tabs */}
        <div className="space-y-8 pt-12 border-t border-[#1C1712]/12">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-bold tracking-[0.18em] text-[#8E6D32]">
                {t.b2b.kicker}
              </p>
              <h3
                className={`text-balance text-2xl sm:text-4xl font-bold text-[#1C1712] ${
                  lang === 'en' ? 'font-display-en' : 'font-arabic'
                }`}
              >
                {t.b2b.headline}
              </h3>
            </div>
            <p className="text-xs font-semibold text-[#8E6D32]">{t.b2b.noPriceNotice}</p>
          </Reveal>

          {/* Animated Sliding Tab Bar */}
          <div className="flex flex-wrap gap-2" role="tablist">
            {t.b2b.categories.map((cat) => {
              const Icon = categoryIcons[cat.key];
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`relative inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer border transition-colors ${
                    isActive
                      ? 'text-[#F5EFE4] border-[#1C1712]'
                      : 'bg-white/55 text-[#1C1712]/80 border-[#1C1712]/18 hover:border-[#8E6D32] hover:text-[#1C1712]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="b2b-active-tab-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#1C1712] rounded-[3px] -z-0"
                    />
                  )}
                  <Icon className="w-4 h-4 shrink-0 relative z-10" aria-hidden="true" />
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 p-6 sm:p-9 bg-white/70 border border-[#1C1712]/15 rounded-md flex flex-col justify-between min-h-[280px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${lang}-${currentCategory.key}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.32, ease: URUK_EASE }}
                  className="space-y-5 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-[#8E6D32]">
                      {currentCategory.label} · {currentCategory.originTag}
                    </p>
                    <h4 className="text-2xl sm:text-3xl font-bold text-[#1C1712]">
                      {currentCategory.headline}
                    </h4>
                    <p className="text-sm sm:text-base text-[#5A4E3F]">
                      {currentCategory.description}
                    </p>

                    <ul className="space-y-2 pt-3 border-t border-[#1C1712]/10">
                      {currentCategory.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#1C1712]/85"
                        >
                          <Check
                            className="w-4 h-4 text-[#8E6D32] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-[#1C1712]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs font-semibold text-[#5A4E3F]">
                      {currentCategory.recommendedBrands.join(' · ')}
                    </p>
                    <button
                      type="button"
                      onClick={onOpenAppModal}
                      className="inline-flex items-center justify-center px-5 py-2.5 bg-[#1C1712] hover:bg-[#8E6D32] text-[#F5EFE4] font-bold text-xs rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {t.b2b.requestCatalogBtn}
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-6 flex">
              <ScrollParallaxFrame
                parallaxOffset={26}
                zoomFrom={1.08}
                zoomTo={1.0}
                className="w-full min-h-[280px] rounded-md border border-[#1C1712]/15 bg-[#1E1914]"
              >
                <ResilientImage
                  src={siteConfig.images.b2bSolutions}
                  alt={currentCategory.headline}
                  className="w-full h-full object-cover"
                  fallbackTitle="URUK"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121110]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-0 inset-x-0 p-6 pointer-events-none">
                  <p className="text-xs font-semibold text-[#DBB96B]">{currentCategory.originTag}</p>
                  <p className="text-base font-bold text-[#F5EFE4] mt-0.5">{currentCategory.label}</p>
                </div>
              </ScrollParallaxFrame>
            </div>
          </div>
        </div>

        {/* Live Connected Google Sheet Catalog Browser (Zero Prices) */}
        <Reveal className="scroll-mt-24">
          <div
            id="live-catalog"
            className="p-6 sm:p-8 bg-white/75 border border-[#1C1712]/18 rounded-md space-y-5 scroll-mt-24"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1C1712]/12 pb-4">
              <div>
                <p className="text-xs font-bold text-[#8E6D32]">
                  {sheetState.source === 'google_sheet'
                    ? t.b2b.sheetBrowser.sourceGoogle
                    : t.b2b.sheetBrowser.sourceDefault}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1C1712]">
                  {t.b2b.sheetBrowser.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onSyncNow}
                  disabled={isSyncingSheet}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#F5EFE4] hover:bg-[#EAE1D0] border border-[#1C1712]/20 rounded-[4px] text-xs font-semibold text-[#1C1712] disabled:opacity-60 cursor-pointer transition-colors"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 text-[#8E6D32] ${isSyncingSheet ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>
                    {isSyncingSheet
                      ? t.b2b.sheetBrowser.syncingBtn
                      : t.b2b.sheetBrowser.syncNowBtn}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onOpenSheetModal}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#1C1712] hover:bg-[#8E6D32] text-[#F5EFE4] rounded-[4px] text-xs font-bold cursor-pointer transition-colors"
                >
                  <Settings2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.b2b.sheetBrowser.configureBtn}</span>
                </button>
              </div>
            </div>

            {/* Compact Counts & Search */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              <div className="md:col-span-5 relative">
                <Search
                  className="w-4 h-4 text-[#8E6D32] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.b2b.sheetBrowser.searchPlaceholder}
                  className="w-full ps-10 pe-4 py-2.5 bg-[#F5EFE4]/70 border border-[#1C1712]/20 focus:border-[#8E6D32] focus:outline-none rounded-[4px] text-xs sm:text-sm text-[#1C1712] placeholder:text-[#5A4E3F]/65"
                />
              </div>

              <div className="md:col-span-3">
                <select
                  value={sheetCategoryFilter}
                  onChange={(e) => setSheetCategoryFilter(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F5EFE4]/70 border border-[#1C1712]/20 focus:border-[#8E6D32] focus:outline-none rounded-[4px] text-xs sm:text-sm text-[#1C1712]"
                >
                  <option value="all">{t.b2b.sheetBrowser.statusAll}</option>
                  {sheetCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-4 grid grid-cols-3 gap-1 bg-[#EAE1D0]/70 p-1 rounded-[4px] border border-[#1C1712]/15">
                {(['all', 'available', 'unavailable'] as StatusFilter[]).map((key) => {
                  const count =
                    key === 'all'
                      ? sheetState.products.length
                      : key === 'available'
                        ? availableCount
                        : unavailableCount;
                  const label =
                    key === 'all'
                      ? `${t.b2b.sheetBrowser.statusAll} (${count})`
                      : key === 'available'
                        ? `${t.b2b.sheetBrowser.statusAvailable} (${count})`
                        : `${t.b2b.sheetBrowser.statusUnavailable} (${count})`;
                  const active = statusFilter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setStatusFilter(key)}
                      className={`py-1.5 px-1.5 text-[11px] font-semibold rounded-[3px] transition-colors truncate cursor-pointer tabular-nums ${
                        active
                          ? 'bg-[#1C1712] text-[#F5EFE4]'
                          : 'text-[#5A4E3F] hover:text-[#1C1712]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Minimalist Product Availability Grid (Zero Prices) */}
            {filteredProducts.length === 0 ? (
              <div className="p-8 text-center bg-[#F5EFE4]/50 border border-[#1C1712]/12 rounded-[4px] text-sm text-[#5A4E3F]">
                {t.b2b.sheetBrowser.emptyState}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[480px] overflow-y-auto pe-1">
                {filteredProducts.map((product) => (
                  <motion.div
                    layout
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25, ease: URUK_EASE }}
                    whileHover={{ y: -2 }}
                    className={`p-4 rounded-[4px] border flex flex-col justify-between gap-2.5 transition-colors ${
                      product.available
                        ? 'bg-white border-[#1C1712]/18 hover:border-[#8E6D32]'
                        : 'bg-[#F5EFE4]/60 border-[#1C1712]/10 opacity-75'
                    }`}
                  >
                    <div>
                      <p className="text-[11px] font-medium text-[#5A4E3F]">
                        {product.sheetCategory}
                      </p>
                      <h4 className="text-sm font-bold text-[#1C1712] leading-snug mt-0.5">
                        {product.name}
                      </h4>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#1C1712]/10 text-[11px]">
                      <span className="text-[#5A4E3F] tabular-nums truncate">
                        {product.variants.map((v) => `${v.unit} (${v.packQuantity})`).join(' · ')}
                      </span>
                      <span
                        className={`font-bold whitespace-nowrap shrink-0 ${
                          product.available ? 'text-[#8E6D32]' : 'text-[#7D7468]'
                        }`}
                      >
                        {product.available
                          ? t.b2b.sheetBrowser.availableBadge
                          : t.b2b.sheetBrowser.unavailableBadge}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            <p className="text-xs text-[#5A4E3F] pt-2 border-t border-[#1C1712]/10">
              {t.b2b.sheetBrowser.orderNotice}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
