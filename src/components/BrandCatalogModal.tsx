import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  MessageCircle,
  Search,
  Smartphone,
  X,
} from 'lucide-react';
import { Language, TranslationContent } from '../i18n/translations';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import {
  BRAND_CATALOG_LIST,
  BRAND_CATALOGS,
  BrandCatalogKey,
} from '../data/brandCatalogs';
import { ResilientImage } from './ResilientImage';
import { URUK_EASE } from './MotionPrimitives';

interface BrandCatalogModalProps {
  isOpen: boolean;
  initialBrand: BrandCatalogKey;
  onClose: () => void;
  onOpenAppModal: () => void;
  lang: Language;
  t: TranslationContent;
}

const brandImages: Record<BrandCatalogKey, string> = {
  sweetbird: siteConfig.images.brandSweetbird,
  il_doge: siteConfig.images.brandIlDoge,
  zuma: siteConfig.images.brandZuma,
  moreno: siteConfig.images.brandMoreno,
};

const brandStageBg: Record<BrandCatalogKey, string> = {
  sweetbird: 'bg-[#F3E8D3]',
  il_doge: 'bg-white',
  zuma: 'bg-[#1B1E23]',
  moreno: 'bg-[#0B2240]',
};

export function BrandCatalogModal({
  isOpen,
  initialBrand,
  onClose,
  onOpenAppModal,
  lang,
  t,
}: BrandCatalogModalProps) {
  const [activeBrand, setActiveBrand] = useState<BrandCatalogKey>(initialBrand);
  const [activeGroup, setActiveGroup] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (isOpen) {
      setActiveBrand(initialBrand);
      setActiveGroup('all');
      setSearchQuery('');
    }
  }, [isOpen, initialBrand]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const catalog = BRAND_CATALOGS[activeBrand];

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalog.items.filter((item) => {
      if (activeGroup !== 'all' && item.groupKey !== activeGroup) return false;
      if (q && !item.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [catalog.items, activeGroup, searchQuery]);

  const orderingAppUrl =
    siteConfig.appLinks.webPortalUrl ||
    siteConfig.appLinks.iosAppUrl ||
    siteConfig.appLinks.androidAppUrl;

  const waMessage =
    lang === 'ar'
      ? `مرحباً فريق أوروك، تصفحت كتالوج ${catalog.title} وأرغب في طلب أسعار الجملة.`
      : `Hello URUK Team, I browsed the ${catalog.title} catalog and would like wholesale pricing.`;

  const baghdadWaUrl = buildWhatsAppUrl(siteConfig.contact.baghdadPhoneDigits, waMessage);
  const erbilWaUrl = buildWhatsAppUrl(siteConfig.contact.erbilPhoneDigits, waMessage);

  const handleBrandSwitch = (key: BrandCatalogKey) => {
    setActiveBrand(key);
    setActiveGroup('all');
    setSearchQuery('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: URUK_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#0A0908]/88 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="brand-catalog-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: URUK_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] flex flex-col bg-[#161310] border border-[#C5A059]/35 rounded-xl shadow-[0_28px_90px_rgba(0,0,0,0.75)] overflow-hidden"
          >
            {/* Top Brand Switcher & Close */}
            <div className="px-4 sm:px-6 py-3.5 bg-[#12100E] border-b border-[#C5A059]/18 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {BRAND_CATALOG_LIST.map((b) => {
                  const isActive = b.key === activeBrand;
                  return (
                    <button
                      key={b.key}
                      type="button"
                      onClick={() => handleBrandSwitch(b.key)}
                      dir="ltr"
                      className={`relative px-3.5 py-2 rounded-[4px] text-xs font-display-en font-bold tracking-[0.08em] whitespace-nowrap cursor-pointer transition-colors ${
                        isActive
                          ? 'text-[#121110]'
                          : 'text-[#B9AD9A] hover:text-[#F5EFE4]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="catalog-brand-tab-pill"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 bg-gradient-to-r from-[#B78F3A] via-[#CAA553] to-[#DBB96B] rounded-[4px]"
                        />
                      )}
                      <span className="relative z-10">{b.title}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.catalogViewer.closeLabel}
                className="p-2 text-[#B9AD9A] hover:text-[#F5EFE4] hover:bg-white/5 rounded-md transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Brand Hero Strip + Official PDF / Website Link */}
            <div className="px-4 sm:px-6 py-4 bg-[#191613] border-b border-[#C5A059]/14 flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
              <div
                className={`w-24 h-20 rounded-md overflow-hidden border border-[#C5A059]/25 shrink-0 ${brandStageBg[activeBrand]}`}
              >
                <ResilientImage
                  src={brandImages[activeBrand]}
                  alt={catalog.title}
                  className={`w-full h-full ${
                    activeBrand === 'il_doge' ? 'object-contain p-1' : 'object-cover'
                  }`}
                  fallbackTitle={catalog.title}
                />
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <h3
                    id="brand-catalog-modal-title"
                    dir="ltr"
                    className="font-display-en text-xl sm:text-2xl font-bold tracking-[0.06em] text-[#F5EFE4]"
                  >
                    {catalog.title}
                  </h3>
                  <span dir="ltr" className="italic text-xs text-[#C5A059]">
                    {catalog.origin}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#B9AD9A] leading-relaxed">
                  {lang === 'ar' ? catalog.subtitleAr : catalog.subtitleEn}
                </p>
              </div>
            </div>

            {/* Filter Pills & Fast Search */}
            <div className="px-4 sm:px-6 py-3 bg-[#15120F] border-b border-[#C5A059]/12 flex flex-col md:flex-row md:items-center justify-between gap-3 shrink-0">
              <div className="flex flex-wrap gap-1.5">
                {catalog.groups.map((grp) => {
                  const isActive = grp.key === activeGroup;
                  return (
                    <button
                      key={grp.key}
                      type="button"
                      onClick={() => setActiveGroup(grp.key)}
                      className={`px-3 py-1.5 rounded-[4px] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border ${
                        isActive
                          ? 'bg-[#C5A059]/18 border-[#DBB96B] text-[#F5EFE4]'
                          : 'bg-transparent border-[#C5A059]/16 text-[#B9AD9A] hover:border-[#C5A059]/45 hover:text-[#F5EFE4]'
                      }`}
                    >
                      {lang === 'ar' ? grp.labelAr : grp.labelEn}
                    </button>
                  );
                })}
              </div>

              <div className="relative md:w-60 shrink-0">
                <Search
                  className="w-3.5 h-3.5 text-[#C5A059] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.catalogViewer.searchPlaceholder}
                  className="w-full ps-9 pe-3 py-1.5 bg-[#0F0D0B] border border-[#C5A059]/22 focus:border-[#DBB96B] focus:outline-none rounded-[4px] text-xs text-[#F5EFE4] placeholder:text-[#B9AD9A]/55"
                />
              </div>
            </div>

            {/* Clean Zero-Price Flavor Grid */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4">
              {filteredItems.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#B9AD9A]">
                  {t.catalogViewer.emptyState}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {filteredItems.map((item) => (
                    <div
                      key={item.id}
                      className="px-3.5 py-3 bg-[#1D1915] border border-[#C5A059]/14 hover:border-[#C5A059]/40 rounded-[6px] flex items-center justify-between gap-2.5 transition-colors"
                    >
                      <div className="min-w-0">
                        <p dir="ltr" className="text-xs sm:text-sm font-semibold text-[#F5EFE4] truncate text-start">
                          {item.name}
                        </p>
                        <p dir="ltr" className="text-[11px] text-[#C5A059]/85 tabular-nums mt-0.5 text-start">
                          {item.pack}
                        </p>
                      </div>
                      {item.sugarFree && (
                        <span className="text-[10px] font-bold text-[#DBB96B] border border-[#C5A059]/35 px-1.5 py-0.5 rounded-[3px] shrink-0 whitespace-nowrap">
                          {t.catalogViewer.sugarFreeTag}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Actions: Ordering App (Primary) + Quiet Baghdad / Erbil WhatsApp */}
            <div className="px-4 sm:px-6 py-4 bg-[#12100E] border-t border-[#C5A059]/18 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#B9AD9A]">
                <span className="font-semibold text-[#F5EFE4]/80">
                  {t.catalogViewer.whatsappLabel}:
                </span>
                <a
                  href={baghdadWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#1B1713] hover:bg-[#241E19] border border-[#C5A059]/22 hover:border-[#DBB96B] rounded-[4px] text-[#F5EFE4] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#DBB96B]" aria-hidden="true" />
                  <span>{t.catalogViewer.baghdadShort}</span>
                </a>
                <a
                  href={erbilWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#1B1713] hover:bg-[#241E19] border border-[#C5A059]/22 hover:border-[#DBB96B] rounded-[4px] text-[#F5EFE4] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#DBB96B]" aria-hidden="true" />
                  <span>{t.catalogViewer.erbilShort}</span>
                </a>
              </div>

              {orderingAppUrl ? (
                <a
                  href={orderingAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#B78F3A] via-[#CAA553] to-[#DBB96B] text-[#121110] font-bold text-xs sm:text-sm rounded-[4px] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.catalogViewer.openOrderingApp}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAppModal();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#B78F3A] via-[#CAA553] to-[#DBB96B] text-[#121110] font-bold text-xs sm:text-sm rounded-[4px] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.catalogViewer.openOrderingApp}</span>
                  <span className="text-[10px] font-bold bg-[#121110]/15 px-1.5 py-0.5 rounded-[3px]">
                    {t.appShowcase.comingSoonBadge}
                  </span>
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
