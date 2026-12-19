import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { Language, TranslationContent } from '../i18n/translations';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { createWhatsAppLeadUrl, isValidIraqPhone, triggerExternalLink } from '../utils/whatsapp';
import { Reveal, URUK_EASE } from './MotionPrimitives';

interface LocationsContactProps {
  lang: Language;
  t: TranslationContent;
}

export function LocationsContact({ lang, t }: LocationsContactProps) {
  const [cafeName, setCafeName] = useState('');
  const [governorate, setGovernorate] = useState(t.locations.form.governorates[0]);
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState(t.locations.form.inquiryTypes[0]);
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedCafe = cafeName.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedCafe) {
      setError(t.locations.form.errors.nameRequired);
      return;
    }
    if (!trimmedPhone) {
      setError(t.locations.form.errors.phoneRequired);
      return;
    }
    if (!isValidIraqPhone(trimmedPhone)) {
      setError(t.locations.form.errors.phoneInvalid);
      return;
    }

    setError(null);
    const lines =
      lang === 'ar'
        ? [
            'مرحباً فريق أوروك، استفسار توريد B2B:',
            `المشروع: ${trimmedCafe}`,
            `المحافظة: ${governorate}`,
            `الطلب: ${inquiryType}`,
            `واتساب: ${trimmedPhone}`,
          ]
        : [
            'Hello URUK B2B Team, supply inquiry:',
            `Café: ${trimmedCafe}`,
            `Governorate: ${governorate}`,
            `Inquiry: ${inquiryType}`,
            `WhatsApp: ${trimmedPhone}`,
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

  const handleReset = () => {
    setCafeName('');
    setPhone('');
    setError(null);
    setSubmittedUrl(null);
  };

  return (
    <section
      id="contact"
      className="relative bg-[#1E1914] text-[#F5EFE4] py-20 lg:py-28 overflow-hidden"
    >
      {/* Subtle geometric Iraq coverage motif */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M120 520L280 420L460 360L620 260L790 190L980 120"
          stroke="rgba(219, 185, 107, 0.08)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle cx="620" cy="260" r="90" stroke="rgba(219, 185, 107, 0.06)" strokeWidth="1" />
        <circle cx="790" cy="190" r="56" stroke="rgba(219, 185, 107, 0.06)" strokeWidth="1" />
      </svg>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Reveal className="text-center space-y-2">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#C5A059]">
            {t.locations.kicker}
          </p>
          <h2
            className={`text-balance text-3xl sm:text-4xl lg:text-[2.95rem] font-bold leading-tight text-[#F5EFE4] ${
              lang === 'en' ? 'font-display-en' : 'font-arabic'
            }`}
          >
            {t.locations.headline}
          </h2>
          <p className="text-sm sm:text-base text-[#B9AD9A]">{t.locations.subheadline}</p>
        </Reveal>

        {/* Direct Baghdad & Erbil Call + WhatsApp Desk Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            {
              title: t.locations.directContact.baghdadTitle,
              display: siteConfig.contact.baghdadPhoneDisplay,
              tel: siteConfig.contact.baghdadTel,
              digits: siteConfig.contact.baghdadPhoneDigits,
              sub: t.locations.hqCard.address,
            },
            {
              title: t.locations.directContact.erbilTitle,
              display: siteConfig.contact.erbilPhoneDisplay,
              tel: siteConfig.contact.erbilTel,
              digits: siteConfig.contact.erbilPhoneDigits,
              sub: t.locations.coverageCard.description,
            },
          ].map((desk, idx) => (
            <Reveal key={desk.title} delay={idx * 0.1} y={24}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.24, ease: URUK_EASE }}
                className="p-6 sm:p-7 bg-[#121110]/90 border border-[#C5A059]/25 hover:border-[#DBB96B]/60 rounded-md space-y-5 transition-colors"
              >
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#C5A059]">
                    {desk.title} · <span className="text-[#B9AD9A] font-normal">{desk.sub}</span>
                  </p>
                  <p dir="ltr" className="text-2xl font-bold text-[#F5EFE4] tabular-nums">
                    {desk.display}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={desk.tel}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F5EFE4] hover:bg-white text-[#121110] rounded-[4px] text-xs font-bold transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.locations.directContact.callAction}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(desk.digits, '')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-transparent hover:bg-[#1E1914] border border-[#C5A059]/55 text-[#F5EFE4] rounded-[4px] text-xs font-semibold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#DBB96B] shrink-0" aria-hidden="true" />
                    <span>{t.locations.directContact.whatsappAction}</span>
                  </a>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Ultra-Compact Quick B2B Inquiry Form */}
        <Reveal delay={0.12}>
          <div className="bg-[#121110]/90 border border-[#C5A059]/25 rounded-md p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <h3 className="text-xl font-bold text-[#F5EFE4]">{t.locations.form.title}</h3>
              <p className="text-xs text-[#B9AD9A]">{t.locations.form.subtitle}</p>
            </div>

            {submittedUrl ? (
              <div className="p-5 bg-[#1E1914] border border-[#C5A059]/35 rounded-md flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C5A059] shrink-0" aria-hidden="true" />
                  <p className="text-sm font-bold text-[#F5EFE4]">
                    {t.locations.form.successTitle} · {t.locations.form.successBody}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#C5A059] hover:bg-[#DBB96B] text-[#121110] font-bold text-xs rounded-[4px]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.locations.form.reopenWhatsapp}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-3.5 py-2 border border-[#C5A059]/30 text-xs font-semibold text-[#F5EFE4] rounded-[4px] cursor-pointer"
                  >
                    {t.locations.form.resetBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <input
                    id="b2b-cafe"
                    type="text"
                    value={cafeName}
                    onChange={(e) => setCafeName(e.target.value)}
                    placeholder={t.locations.form.cafeName}
                    className="w-full px-3.5 py-2.5 bg-[#1E1914] border border-[#C5A059]/25 focus:border-[#DBB96B] focus:outline-none rounded-[4px] text-sm text-[#F5EFE4] placeholder:text-[#B9AD9A]/50"
                  />
                  <input
                    id="b2b-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.locations.form.phonePlaceholder}
                    className="w-full px-3.5 py-2.5 bg-[#1E1914] border border-[#C5A059]/25 focus:border-[#DBB96B] focus:outline-none rounded-[4px] text-sm text-[#F5EFE4] placeholder:text-[#B9AD9A]/50 tabular-nums text-start"
                    required
                  />
                  <select
                    id="b2b-gov"
                    value={governorate}
                    onChange={(e) => setGovernorate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#1E1914] border border-[#C5A059]/25 focus:border-[#DBB96B] focus:outline-none rounded-[4px] text-sm text-[#F5EFE4]"
                  >
                    {t.locations.form.governorates.map((gov) => (
                      <option key={gov} value={gov}>
                        {gov}
                      </option>
                    ))}
                  </select>
                  <select
                    id="b2b-inquiry"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#1E1914] border border-[#C5A059]/25 focus:border-[#DBB96B] focus:outline-none rounded-[4px] text-sm text-[#F5EFE4]"
                  >
                    {t.locations.form.inquiryTypes.map((typeOption) => (
                      <option key={typeOption} value={typeOption}>
                        {typeOption}
                      </option>
                    ))}
                  </select>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-amber-300 bg-amber-950/50 border border-amber-500/40 rounded px-3 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-gradient-to-r from-[#B78F3A] via-[#CAA553] to-[#DBB96B] hover:opacity-95 text-[#121110] font-bold text-sm rounded-[4px] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.locations.form.submitBtn}</span>
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
