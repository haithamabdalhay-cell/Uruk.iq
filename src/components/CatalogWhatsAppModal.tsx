import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpLeft, ArrowUpRight, MapPin, MessageCircle, X } from 'lucide-react';
import { Language, TranslationContent } from '../i18n/translations';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { URUK_EASE } from './MotionPrimitives';

interface CatalogWhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  t: TranslationContent;
  selectedBrand: string | null;
}

export function CatalogWhatsAppModal({
  isOpen,
  onClose,
  lang,
  t,
  selectedBrand,
}: CatalogWhatsAppModalProps) {
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const buildMessage = (cityLabel: string) => {
    if (lang === 'ar') {
      if (selectedBrand) {
        return `مرحباً فريق أوروك (${cityLabel})، أرغب في طلب كتالوج علامة ${selectedBrand} وتفاصيل الجملة للمقاهي.`;
      }
      return `مرحباً فريق أوروك (${cityLabel})، أرغب في طلب الكتالوج الكامل لعلامات Sweetbird وIL DOGE وZUMA وتفاصيل الجملة.`;
    }
    if (selectedBrand) {
      return `Hello URUK Team (${cityLabel}), I would like to request the ${selectedBrand} catalog and wholesale details for our café.`;
    }
    return `Hello URUK Team (${cityLabel}), I would like to request the full catalog for Sweetbird, IL DOGE, and ZUMA along with wholesale details.`;
  };

  const baghdadUrl = buildWhatsAppUrl(
    siteConfig.contact.baghdadPhoneDigits,
    buildMessage(t.catalogModal.baghdadCity)
  );
  const erbilUrl = buildWhatsAppUrl(
    siteConfig.contact.erbilPhoneDigits,
    buildMessage(t.catalogModal.erbilCity)
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: URUK_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0A09]/85 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="catalog-whatsapp-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.3, ease: URUK_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-[#161310] border border-[#C5A059]/35 rounded-xl p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.65)] space-y-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#C5A059]/18 pb-4">
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold tracking-[0.18em] text-[#C5A059]">
                  {selectedBrand ? selectedBrand : t.catalogModal.allBrandsLabel}
                </p>
                <h3
                  id="catalog-whatsapp-modal-title"
                  className={`text-xl sm:text-2xl font-bold text-[#F5EFE4] leading-snug ${
                    lang === 'en' ? 'font-display-en' : 'font-arabic'
                  }`}
                >
                  {t.catalogModal.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#B9AD9A]">
                  {t.catalogModal.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.catalogModal.closeLabel}
                className="p-2 text-[#B9AD9A] hover:text-[#F5EFE4] hover:bg-white/5 rounded-md transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* City Routing Buttons */}
            <div className="space-y-3">
              <a
                href={baghdadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="group flex items-center justify-between gap-4 w-full p-4 bg-[#1E1A16] hover:bg-[#251F19] border border-[#C5A059]/30 hover:border-[#DBB96B] rounded-lg transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/35 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#DBB96B]" aria-hidden="true" />
                  </div>
                  <div className="text-start min-w-0">
                    <p className="text-sm sm:text-base font-bold text-[#F5EFE4]">
                      {t.catalogModal.baghdadTitle}
                    </p>
                    <p dir="ltr" className="text-xs text-[#C5A059] tabular-nums mt-0.5">
                      {siteConfig.contact.baghdadPhoneDisplay}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[#DBB96B] shrink-0">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <ArrowIcon
                    className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </a>

              <a
                href={erbilUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="group flex items-center justify-between gap-4 w-full p-4 bg-[#1E1A16] hover:bg-[#251F19] border border-[#C5A059]/30 hover:border-[#DBB96B] rounded-lg transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/35 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#DBB96B]" aria-hidden="true" />
                  </div>
                  <div className="text-start min-w-0">
                    <p className="text-sm sm:text-base font-bold text-[#F5EFE4]">
                      {t.catalogModal.erbilTitle}
                    </p>
                    <p dir="ltr" className="text-xs text-[#C5A059] tabular-nums mt-0.5">
                      {siteConfig.contact.erbilPhoneDisplay}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[#DBB96B] shrink-0">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <ArrowIcon
                    className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </a>
            </div>

            <p className="text-[11px] text-center text-[#B9AD9A]/75 pt-1">
              {t.catalogModal.note}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
