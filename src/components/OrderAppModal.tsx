import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Smartphone, X } from 'lucide-react';
import { Language, TranslationContent } from '../i18n/translations';
import { siteConfig } from '../config/siteConfig';
import { createWhatsAppLeadUrl, isValidIraqPhone, triggerExternalLink } from '../utils/whatsapp';

interface OrderAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  t: TranslationContent;
}

export function OrderAppModal({ isOpen, onClose, lang, t }: OrderAppModalProps) {
  const [cafeName, setCafeName] = useState('');
  const [governorate, setGovernorate] = useState(t.modal.governorates[0]);
  const [phone, setPhone] = useState('');
  const [monthlyVolume, setMonthlyVolume] = useState(t.modal.volumeOptions[0]);
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedCafe = cafeName.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedCafe) {
      setError(t.modal.errors.cafeRequired);
      return;
    }
    if (!trimmedPhone) {
      setError(t.modal.errors.phoneRequired);
      return;
    }
    if (!isValidIraqPhone(trimmedPhone)) {
      setError(t.modal.errors.phoneInvalid);
      return;
    }

    setError(null);
    const lines =
      lang === 'ar'
        ? [
            'مرحباً فريق أوروك، أرغب بتفعيل حساب كوفي شوب في تطبيق الطلب:',
            `اسم الكوفي شوب: ${trimmedCafe}`,
            `المحافظة: ${governorate}`,
            `رقم الواتساب: ${trimmedPhone}`,
            `الاستهلاك الشهري التقديري: ${monthlyVolume}`,
          ]
        : [
            'Hello URUK Team, please activate our Café Account for the B2B Ordering App:',
            `Café / Business: ${trimmedCafe}`,
            `Governorate: ${governorate}`,
            `WhatsApp: ${trimmedPhone}`,
            `Estimated Monthly Volume: ${monthlyVolume}`,
          ];

    const isErbil =
      governorate.includes('أربيل') ||
      governorate.includes('السليمانية') ||
      governorate.toLowerCase().includes('erbil') ||
      governorate.toLowerCase().includes('sulaymaniyah');
    const targetDigits = isErbil
      ? siteConfig.contact.erbilPhoneDigits
      : siteConfig.contact.baghdadPhoneDigits;

    const whatsappUrl = createWhatsAppLeadUrl(targetDigits, lines);
    setSubmittedUrl(whatsappUrl);
    triggerExternalLink(whatsappUrl);
  };

  const handleClose = () => {
    setError(null);
    setSubmittedUrl(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="uruk-app-modal-title"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-lg bg-[#1A1816] text-[#F5F0E6] border border-[#C5A059]/35 rounded-lg overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-[#121110] border-b border-[#C5A059]/20 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <Smartphone className="w-5 h-5 text-[#C5A059] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <h2 id="uruk-app-modal-title" className="text-lg font-bold text-[#F5F0E6]">
                {t.modal.title}
              </h2>
              <p className="text-xs text-[#F5F0E6]/70 mt-1">{t.modal.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={t.modal.closeBtn}
            className="p-1.5 text-[#F5F0E6]/65 hover:text-[#F5F0E6] rounded transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {!siteConfig.appLinks.iosAppUrl && !siteConfig.appLinks.androidAppUrl && (
            <p className="text-xs text-[#C5A059] bg-[#121110] border border-[#C5A059]/25 rounded-md px-4 py-3 leading-relaxed">
              {t.modal.comingSoonNotice}
            </p>
          )}

          {submittedUrl ? (
            <div className="p-5 bg-[#121110] border border-[#C5A059]/30 rounded-md space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-base font-bold text-[#F5F0E6]">{t.modal.successTitle}</h3>
                  <p className="text-sm text-[#F5F0E6]/75 mt-1">{t.modal.successBody}</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#C5A059] hover:bg-[#D4AF37] text-[#121110] font-bold text-xs rounded-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.modal.reopenWhatsapp}</span>
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2.5 border border-[#C5A059]/30 hover:border-[#C5A059] text-xs font-semibold text-[#F5F0E6] rounded-md transition-colors cursor-pointer"
                >
                  {t.modal.closeBtn}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="modal-cafe-name" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                  {t.modal.cafeName}
                </label>
                <input
                  id="modal-cafe-name"
                  type="text"
                  value={cafeName}
                  onChange={(e) => setCafeName(e.target.value)}
                  placeholder={t.modal.cafeNamePlaceholder}
                  className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-governorate" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                    {t.modal.governorate}
                  </label>
                  <select
                    id="modal-governorate"
                    value={governorate}
                    onChange={(e) => setGovernorate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6]"
                  >
                    {t.modal.governorates.map((gov) => (
                      <option key={gov} value={gov}>
                        {gov}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="modal-phone" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                    {t.modal.phone}
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.modal.phonePlaceholder}
                    className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35 tabular-nums text-start"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="modal-volume" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                  {t.modal.monthlyVolume}
                </label>
                <select
                  id="modal-volume"
                  value={monthlyVolume}
                  onChange={(e) => setMonthlyVolume(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6]"
                >
                  {t.modal.volumeOptions.map((vol) => (
                    <option key={vol} value={vol}>
                      {vol}
                    </option>
                  ))}
                </select>
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-amber-300 bg-amber-950/50 border border-amber-500/40 rounded px-3 py-2">
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#C5A059] hover:bg-[#D4AF37] text-[#121110] font-bold text-sm rounded-md transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.modal.submitBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-5 py-3 border border-[#C5A059]/25 hover:border-[#C5A059]/60 text-sm font-medium text-[#F5F0E6]/80 rounded-md transition-colors cursor-pointer"
                >
                  {t.modal.cancelBtn}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
