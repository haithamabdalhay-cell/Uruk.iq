import { FormEvent, useState } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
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
  const [city, setCity] = useState(t.orderModal.cities[0]);
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedCafe = cafeName.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedCafe) {
      setError(t.orderModal.errors.cafeRequired);
      return;
    }
    if (!trimmedPhone) {
      setError(t.orderModal.errors.phoneRequired);
      return;
    }
    if (!isValidIraqPhone(trimmedPhone)) {
      setError(t.orderModal.errors.phoneInvalid);
      return;
    }

    setError(null);
    const lines =
      lang === 'ar'
        ? [
            'مرحباً فريق أوروك، أرغب بتفعيل حساب تطبيق الطلبات التجارية:',
            `اسم الكوفي شوب: ${trimmedCafe}`,
            `المدينة: ${city}`,
            `رقم الواتساب: ${trimmedPhone}`,
            notes.trim() ? `ملاحظات / أصناف مطلوبة: ${notes.trim()}` : '',
          ]
        : [
            'Hello URUK Team, I would like to activate our B2B Ordering App account:',
            `Café / Project: ${trimmedCafe}`,
            `City: ${city}`,
            `WhatsApp: ${trimmedPhone}`,
            notes.trim() ? `Preferred Items / Notes: ${notes.trim()}` : '',
          ];

    const isErbil =
      city.includes('أربيل') ||
      city.includes('السليمانية') ||
      city.toLowerCase().includes('erbil') ||
      city.toLowerCase().includes('sulaymaniyah');

    const targetDigits = isErbil
      ? siteConfig.contact.erbilPhoneDigits
      : siteConfig.contact.baghdadPhoneDigits;

    const url = createWhatsAppLeadUrl(targetDigits, lines);
    setSubmittedUrl(url);
    triggerExternalLink(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121110]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-app-modal-title"
    >
      <div className="w-full max-w-md bg-[#1F1D1A] border border-[#C5A059]/35 rounded-xl p-6 sm:p-8 shadow-2xl space-y-5">
        <div className="flex items-start justify-between gap-4 border-b border-[#C5A059]/15 pb-4">
          <div>
            <h3 id="order-app-modal-title" className="text-xl font-bold text-[#F5F0E6]">
              {t.orderModal.title}
            </h3>
            <p className="text-xs text-[#F5F0E6]/70 mt-1 leading-relaxed">
              {t.orderModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.orderModal.closeLabel}
            className="p-2 text-[#F5F0E6]/70 hover:text-[#F5F0E6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedUrl ? (
          <div className="p-5 bg-[#121110] border border-[#C5A059]/30 rounded-md space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h4 className="text-base font-bold text-[#F5F0E6]">{t.orderModal.successTitle}</h4>
                <p className="text-xs text-[#F5F0E6]/75 mt-1">{t.orderModal.successBody}</p>
              </div>
            </div>
            <a
              href={submittedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#C5A059] hover:bg-[#D4AF37] text-[#121110] font-bold text-xs rounded-md"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.orderModal.reopenWhatsapp}</span>
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="modal-cafe" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                {t.orderModal.cafeName}
              </label>
              <input
                id="modal-cafe"
                type="text"
                value={cafeName}
                onChange={(e) => setCafeName(e.target.value)}
                placeholder={t.orderModal.cafeNamePlaceholder}
                className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35"
                required
              />
            </div>

            <div>
              <label htmlFor="modal-city" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                {t.orderModal.city}
              </label>
              <select
                id="modal-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6]"
              >
                {t.orderModal.cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="modal-phone" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                {t.orderModal.phone}
              </label>
              <input
                id="modal-phone"
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.orderModal.phonePlaceholder}
                className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35 tabular-nums text-start"
                required
              />
            </div>

            <div>
              <label htmlFor="modal-notes" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                {t.orderModal.notes}
              </label>
              <textarea
                id="modal-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.orderModal.notesPlaceholder}
                className="w-full px-3.5 py-2 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35 resize-y"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-amber-300 bg-amber-950/50 border border-amber-500/40 rounded px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#C5A059] hover:bg-[#D4AF37] text-[#121110] font-bold text-sm rounded-md cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.orderModal.submitBtn}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
