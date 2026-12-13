import { FormEvent, useState } from 'react';
import { Building2, CheckCircle2, MapPin, MessageCircle, Phone, Truck } from 'lucide-react';
import { Language, TranslationContent } from '../i18n/translations';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { createWhatsAppLeadUrl, isValidIraqPhone, triggerExternalLink } from '../utils/whatsapp';

interface LocationsContactProps {
  lang: Language;
  t: TranslationContent;
}

export function LocationsContact({ lang, t }: LocationsContactProps) {
  const [cafeName, setCafeName] = useState('');
  const [contactName, setContactName] = useState('');
  const [governorate, setGovernorate] = useState(t.locations.form.governorates[0]);
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState(t.locations.form.inquiryTypes[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedCafe = cafeName.trim();
    const trimmedContact = contactName.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedCafe && !trimmedContact) {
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
            'مرحباً فريق أوروك، لدينا استفسار شراكة / توريد B2B:',
            `اسم المشروع: ${trimmedCafe || '-'}`,
            `المسؤول: ${trimmedContact || '-'}`,
            `المحافظة: ${governorate}`,
            `نوع الطلب: ${inquiryType}`,
            `رقم الواتساب: ${trimmedPhone}`,
            message.trim() ? `ملاحظات: ${message.trim()}` : '',
          ]
        : [
            'Hello URUK B2B Team, we have a wholesale / partnership inquiry:',
            `Café / Business: ${trimmedCafe || '-'}`,
            `Contact Person: ${trimmedContact || '-'}`,
            `Governorate: ${governorate}`,
            `Inquiry Type: ${inquiryType}`,
            `WhatsApp: ${trimmedPhone}`,
            message.trim() ? `Notes: ${message.trim()}` : '',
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
    setContactName('');
    setPhone('');
    setMessage('');
    setError(null);
    setSubmittedUrl(null);
  };

  return (
    <section id="contact" className="bg-[#121110] text-[#F5F0E6] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#C5A059] mb-3">
            {t.locations.kicker}
          </p>
          <h2
            className={`text-balance text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-tight mb-5 ${
              lang === 'en' ? 'font-display-en' : 'font-arabic'
            }`}
          >
            {t.locations.headline}
          </h2>
          <p className="text-base sm:text-lg text-[#F5F0E6]/78 leading-relaxed">
            {t.locations.subheadline}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Baghdad HQ + Erbil & Governorates Coverage + Direct Baghdad & Erbil Call/WhatsApp */}
          <div className="lg:col-span-6 space-y-6">
            {/* Baghdad HQ Card */}
            <article className="p-6 sm:p-8 bg-[#1F1D1A] border border-[#C5A059]/25 rounded-lg">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C5A059] mb-2">
                <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.locations.hqCard.label}</span>
              </div>
              <h3 className="text-2xl font-bold text-[#F5F0E6] mb-2">
                {t.locations.hqCard.title}
              </h3>
              <p className="text-sm text-[#C5A059]/90 mb-5 flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.locations.hqCard.address}</span>
              </p>
              <ul className="space-y-2 pt-4 border-t border-[#C5A059]/15 text-sm text-[#F5F0E6]/80">
                {t.locations.hqCard.services.map((service) => (
                  <li key={service}>· {service}</li>
                ))}
              </ul>
            </article>

            {/* Erbil & Nationwide Coverage Card */}
            <article className="p-6 sm:p-8 bg-[#1A1816] border border-[#C5A059]/20 rounded-lg">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C5A059] mb-2">
                <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.locations.coverageCard.label}</span>
              </div>
              <h3 className="text-xl font-bold text-[#F5F0E6] mb-3">
                {t.locations.coverageCard.title}
              </h3>
              <p className="text-sm text-[#F5F0E6]/75 leading-relaxed mb-5">
                {t.locations.coverageCard.description}
              </p>
              <p className="pt-4 border-t border-[#C5A059]/15 text-xs sm:text-sm text-[#C5A059]/90 leading-relaxed">
                {t.locations.coverageCard.governorates.join(' · ')}
              </p>
            </article>

            {/* Direct Baghdad & Erbil Call + WhatsApp Contacts (No Email) */}
            <div className="p-6 bg-[#1A1816] border border-[#C5A059]/20 rounded-lg space-y-4">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#C5A059]">
                {t.locations.directContact.label}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Baghdad Number Card */}
                <div className="p-4 bg-[#121110] border border-[#C5A059]/25 rounded-md space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-[#C5A059] mb-1">
                      {t.locations.directContact.baghdadTitle}
                    </p>
                    <p dir="ltr" className="text-base font-bold text-[#F5F0E6] tabular-nums">
                      {siteConfig.contact.baghdadPhoneDisplay}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={siteConfig.contact.baghdadTel}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#1F1D1A] hover:bg-[#2A2622] border border-[#C5A059]/30 rounded text-xs font-semibold text-[#F5F0E6] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#C5A059] shrink-0" aria-hidden="true" />
                      <span>{t.locations.directContact.callAction}</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl(siteConfig.contact.baghdadPhoneDigits, '')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#C5A059] hover:bg-[#D4AF37] rounded text-xs font-bold text-[#121110] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.locations.directContact.whatsappAction}</span>
                    </a>
                  </div>
                </div>

                {/* Erbil Number Card */}
                <div className="p-4 bg-[#121110] border border-[#C5A059]/25 rounded-md space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-[#C5A059] mb-1">
                      {t.locations.directContact.erbilTitle}
                    </p>
                    <p dir="ltr" className="text-base font-bold text-[#F5F0E6] tabular-nums">
                      {siteConfig.contact.erbilPhoneDisplay}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={siteConfig.contact.erbilTel}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#1F1D1A] hover:bg-[#2A2622] border border-[#C5A059]/30 rounded text-xs font-semibold text-[#F5F0E6] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#C5A059] shrink-0" aria-hidden="true" />
                      <span>{t.locations.directContact.callAction}</span>
                    </a>
                    <a
                      href={buildWhatsAppUrl(siteConfig.contact.erbilPhoneDigits, '')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#C5A059] hover:bg-[#D4AF37] rounded text-xs font-bold text-[#121110] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.locations.directContact.whatsappAction}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive B2B Inquiry Form */}
          <div className="lg:col-span-6 bg-[#1F1D1A] border border-[#C5A059]/30 rounded-lg p-6 sm:p-8">
            <h3 className="text-xl sm:text-2xl font-bold text-[#F5F0E6] mb-2">
              {t.locations.form.title}
            </h3>
            <p className="text-sm text-[#F5F0E6]/75 leading-relaxed mb-6">
              {t.locations.form.subtitle}
            </p>

            {submittedUrl ? (
              <div className="p-6 bg-[#121110] border border-[#C5A059]/35 rounded-md space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h4 className="text-base font-bold text-[#F5F0E6]">
                      {t.locations.form.successTitle}
                    </h4>
                    <p className="text-sm text-[#F5F0E6]/75 mt-1">
                      {t.locations.form.successBody}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#C5A059] hover:bg-[#D4AF37] text-[#121110] font-bold text-xs rounded-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.locations.form.reopenWhatsapp}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-3 border border-[#C5A059]/30 hover:border-[#C5A059] text-xs font-semibold text-[#F5F0E6] rounded-md transition-colors cursor-pointer"
                  >
                    {t.locations.form.resetBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="b2b-cafe" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                      {t.locations.form.cafeName}
                    </label>
                    <input
                      id="b2b-cafe"
                      type="text"
                      value={cafeName}
                      onChange={(e) => setCafeName(e.target.value)}
                      placeholder={t.locations.form.cafeNamePlaceholder}
                      className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35"
                    />
                  </div>
                  <div>
                    <label htmlFor="b2b-contact" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                      {t.locations.form.contactName}
                    </label>
                    <input
                      id="b2b-contact"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder={t.locations.form.contactNamePlaceholder}
                      className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="b2b-gov" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                      {t.locations.form.governorate}
                    </label>
                    <select
                      id="b2b-gov"
                      value={governorate}
                      onChange={(e) => setGovernorate(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6]"
                    >
                      {t.locations.form.governorates.map((gov) => (
                        <option key={gov} value={gov}>
                          {gov}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="b2b-phone" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                      {t.locations.form.phone}
                    </label>
                    <input
                      id="b2b-phone"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.locations.form.phonePlaceholder}
                      className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35 tabular-nums text-start"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="b2b-inquiry" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                    {t.locations.form.inquiryType}
                  </label>
                  <select
                    id="b2b-inquiry"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6]"
                  >
                    {t.locations.form.inquiryTypes.map((typeOption) => (
                      <option key={typeOption} value={typeOption}>
                        {typeOption}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="b2b-message" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                    {t.locations.form.message}
                  </label>
                  <textarea
                    id="b2b-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.locations.form.messagePlaceholder}
                    className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35 resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-amber-300 bg-amber-950/50 border border-amber-500/40 rounded px-3 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#C5A059] hover:bg-[#D4AF37] text-[#121110] font-bold text-sm rounded-md transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.locations.form.submitBtn}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
