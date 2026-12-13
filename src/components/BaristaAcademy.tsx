import { FormEvent, useState } from 'react';
import { CheckCircle2, GraduationCap, MessageCircle, Users } from 'lucide-react';
import { Language, TranslationContent } from '../i18n/translations';
import { siteConfig } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';
import { createWhatsAppLeadUrl, isValidIraqPhone, triggerExternalLink } from '../utils/whatsapp';

interface BaristaAcademyProps {
  lang: Language;
  t: TranslationContent;
}

export function BaristaAcademy({ lang, t }: BaristaAcademyProps) {
  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState(t.academy.form.cityOptions[0]);
  const [applicantType, setApplicantType] = useState<'individual' | 'cafe_team'>('individual');
  const [preferredTrack, setPreferredTrack] = useState(t.academy.tracks[0].title);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleTrackSelect = (trackTitle: string) => {
    setPreferredTrack(trackTitle);
    const formEl = document.getElementById('academy-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setError(t.academy.form.errors.nameRequired);
      return;
    }
    if (!trimmedPhone) {
      setError(t.academy.form.errors.phoneRequired);
      return;
    }
    if (!isValidIraqPhone(trimmedPhone)) {
      setError(t.academy.form.errors.phoneInvalid);
      return;
    }

    setError(null);
    const applicantLabel =
      t.academy.form.applicantTypes.find((item) => item.value === applicantType)?.label ??
      applicantType;

    const lines =
      lang === 'ar'
        ? [
            'مرحباً أكاديمية أوروك، أود التسجيل في دورة تدريبية:',
            `الاسم: ${trimmedName}`,
            `الصفة: ${applicantLabel}`,
            `المسار: ${preferredTrack}`,
            `المحافظة: ${city}`,
            `رقم التواصل: ${trimmedPhone}`,
          ]
        : [
            'Hello URUK Barista Academy, I would like to enroll:',
            `Name: ${trimmedName}`,
            `Applicant Type: ${applicantLabel}`,
            `Track: ${preferredTrack}`,
            `City: ${city}`,
            `Phone/WhatsApp: ${trimmedPhone}`,
          ];

    const isErbil = city.includes('أربيل') || city.toLowerCase().includes('erbil');
    const targetDigits = isErbil
      ? siteConfig.contact.erbilPhoneDigits
      : siteConfig.contact.baghdadPhoneDigits;

    const whatsappUrl = createWhatsAppLeadUrl(targetDigits, lines);
    setSubmittedUrl(whatsappUrl);
    triggerExternalLink(whatsappUrl);
  };

  const handleReset = () => {
    setFullName('');
    setPhone('');
    setError(null);
    setSubmittedUrl(null);
  };

  return (
    <section
      id="academy"
      className="bg-[#F5F0E6] text-[#1A1816] py-20 lg:py-28 border-b border-[#1A1816]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Split with Training Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#8E6D32] mb-3">
              {t.academy.kicker}
            </p>
            <h2
              className={`text-balance text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-tight mb-5 ${
                lang === 'en' ? 'font-display-en' : 'font-arabic'
              }`}
            >
              {t.academy.headline}
            </h2>
            <p className="text-base sm:text-lg text-[#1A1816]/80 leading-relaxed mb-8 max-w-2xl">
              {t.academy.subheadline}
            </p>

            {/* Dual Audiences */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.academy.audiences.map((aud, index) => (
                <div
                  key={aud.title}
                  className="p-5 bg-[#EFE8DA] border border-[#1A1816]/12 rounded-lg"
                >
                  <div className="flex items-center gap-2 text-[#8E6D32] mb-2">
                    {index === 0 ? (
                      <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <h3 className="text-sm font-bold text-[#1A1816]">{aud.title}</h3>
                  </div>
                  <p className="text-sm text-[#1A1816]/75 leading-relaxed">{aud.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#1A1816]/15 bg-[#1A1816]">
              <ResilientImage
                src={siteConfig.images.baristaAcademy}
                alt={
                  lang === 'ar'
                    ? 'تدريب عملي على فن اللاتيه في أكاديمية أوروك'
                    : 'Barista latte art practical training at URUK Academy'
                }
                className="w-full h-full object-cover"
                fallbackLabel="URUK ACADEMY"
              />
            </div>
          </div>
        </div>

        {/* 3 Training Tracks + Registration Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Tracks List */}
          <div className="lg:col-span-7 space-y-4">
            {t.academy.tracks.map((track) => {
              const isSelected = preferredTrack === track.title;
              return (
                <article
                  key={track.number}
                  className={`p-6 rounded-lg border transition-colors ${
                    isSelected
                      ? 'bg-[#1A1816] text-[#F5F0E6] border-[#C5A059]'
                      : 'bg-[#EFE8DA] text-[#1A1816] border-[#1A1816]/15 hover:border-[#8E6D32]/50'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-inscribed text-sm font-semibold tabular-nums ${
                          isSelected ? 'text-[#C5A059]' : 'text-[#8E6D32]'
                        }`}
                      >
                        {track.number}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold">{track.title}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleTrackSelect(track.title)}
                      className={`text-xs font-semibold underline underline-offset-4 self-start sm:self-auto cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'text-[#C5A059]'
                          : 'text-[#8E6D32] hover:text-[#1A1816]'
                      }`}
                    >
                      {track.audience}
                    </button>
                  </div>

                  <p
                    className={`text-sm leading-relaxed mb-4 ${
                      isSelected ? 'text-[#F5F0E6]/80' : 'text-[#1A1816]/75'
                    }`}
                  >
                    {track.description}
                  </p>

                  <div
                    className={`pt-3 border-t text-xs flex flex-wrap items-center gap-x-3 gap-y-1 ${
                      isSelected
                        ? 'border-[#C5A059]/20 text-[#F5F0E6]/75'
                        : 'border-[#1A1816]/10 text-[#1A1816]/70'
                    }`}
                  >
                    {track.modules.map((mod, idx) => (
                      <span key={mod} className="inline-flex items-center gap-3">
                        <span>{mod}</span>
                        {idx < track.modules.length - 1 && (
                          <span aria-hidden="true">·</span>
                        )}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Interactive Registration Form */}
          <div
            id="academy-form"
            className="lg:col-span-5 bg-[#1A1816] text-[#F5F0E6] border border-[#C5A059]/30 rounded-lg p-6 sm:p-8"
          >
            <h3 className="text-xl font-bold text-[#F5F0E6] mb-2">{t.academy.form.title}</h3>
            <p className="text-sm text-[#F5F0E6]/75 leading-relaxed mb-6">
              {t.academy.form.subtitle}
            </p>

            {submittedUrl ? (
              <div className="p-5 bg-[#121110] border border-[#C5A059]/35 rounded-md space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h4 className="text-base font-bold text-[#F5F0E6]">
                      {t.academy.form.successTitle}
                    </h4>
                    <p className="text-sm text-[#F5F0E6]/75 mt-1">{t.academy.form.successBody}</p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#C5A059] hover:bg-[#D4AF37] text-[#121110] font-bold text-xs rounded-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.academy.form.reopenWhatsapp}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2.5 border border-[#C5A059]/30 hover:border-[#C5A059] text-xs font-semibold text-[#F5F0E6] rounded-md transition-colors cursor-pointer"
                  >
                    {t.academy.form.resetBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <label htmlFor="academy-name" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                    {t.academy.form.fullName}
                  </label>
                  <input
                    id="academy-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.academy.form.fullNamePlaceholder}
                    className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="academy-city" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                      {t.academy.form.city}
                    </label>
                    <select
                      id="academy-city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6]"
                    >
                      {t.academy.form.cityOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="academy-type" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                      {t.academy.form.applicantType}
                    </label>
                    <select
                      id="academy-type"
                      value={applicantType}
                      onChange={(e) =>
                        setApplicantType(e.target.value as 'individual' | 'cafe_team')
                      }
                      className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6]"
                    >
                      {t.academy.form.applicantTypes.map((typeOption) => (
                        <option key={typeOption.value} value={typeOption.value}>
                          {typeOption.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="academy-track" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                    {t.academy.form.preferredTrack}
                  </label>
                  <select
                    id="academy-track"
                    value={preferredTrack}
                    onChange={(e) => setPreferredTrack(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6]"
                  >
                    {t.academy.tracks.map((track) => (
                      <option key={track.number} value={track.title}>
                        {track.number}. {track.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="academy-phone" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
                    {t.academy.form.phone}
                  </label>
                  <input
                    id="academy-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.academy.form.phonePlaceholder}
                    className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35 tabular-nums text-start"
                    required
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-amber-300 bg-amber-950/50 border border-amber-500/40 rounded px-3 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#C5A059] hover:bg-[#D4AF37] text-[#121110] font-bold text-sm rounded-md transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.academy.form.submitBtn}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
