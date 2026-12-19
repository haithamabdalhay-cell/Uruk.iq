import { FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, CheckCircle2, MessageCircle } from 'lucide-react';
import { Language, TranslationContent } from '../i18n/translations';
import { siteConfig } from '../config/siteConfig';
import { createWhatsAppLeadUrl, isValidIraqPhone, triggerExternalLink } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';
import { Reveal, ScrollParallaxFrame, URUK_EASE } from './MotionPrimitives';

interface BaristaAcademyProps {
  lang: Language;
  t: TranslationContent;
}

export function BaristaAcademy({ lang, t }: BaristaAcademyProps) {
  const [selectedTrack, setSelectedTrack] = useState(t.academy.tracks[0].title);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(t.academy.fields.cities[0]);
  const [attendeeType, setAttendeeType] = useState<'individual' | 'team'>('team');
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setError(t.academy.errors.nameRequired);
      return;
    }
    if (!trimmedPhone) {
      setError(t.academy.errors.phoneRequired);
      return;
    }
    if (!isValidIraqPhone(trimmedPhone)) {
      setError(t.academy.errors.phoneInvalid);
      return;
    }

    setError(null);
    const typeLabel =
      attendeeType === 'team'
        ? t.academy.fields.attendeeTeam
        : t.academy.fields.attendeeIndividual;

    const lines =
      lang === 'ar'
        ? [
            'مرحباً أكاديمية أوروك، أرغب بالتسجيل:',
            `الاسم: ${trimmedName}`,
            `المدينة: ${city}`,
            `المسار: ${selectedTrack}`,
            `النوع: ${typeLabel}`,
            `الهاتف: ${trimmedPhone}`,
          ]
        : [
            'Hello URUK Academy, I would like to book:',
            `Name: ${trimmedName}`,
            `City: ${city}`,
            `Track: ${selectedTrack}`,
            `Type: ${typeLabel}`,
            `Phone: ${trimmedPhone}`,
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

  const handleReset = () => {
    setFullName('');
    setPhone('');
    setError(null);
    setSubmittedUrl(null);
  };

  const activeTrackObj =
    t.academy.tracks.find((tr) => tr.title === selectedTrack) ?? t.academy.tracks[0];

  return (
    <section
      id="academy"
      className="bg-[#16120E] text-[#F5EFE4] py-20 lg:py-28 border-b border-[#C5A059]/20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Upper Half: Parallax Studio Visual + 3 Minimal Expandable Course Rows */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <ScrollParallaxFrame
              parallaxOffset={28}
              zoomFrom={1.09}
              zoomTo={1.0}
              className="rounded-md border border-[#C5A059]/25 aspect-[16/10] bg-[#1E1914]"
            >
              <ResilientImage
                src={siteConfig.images.baristaAcademy}
                alt={t.academy.headline}
                className="w-full h-full object-cover"
                fallbackTitle="URUK ACADEMY"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121110]/70 via-transparent to-transparent pointer-events-none" />
            </ScrollParallaxFrame>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#C5A059]">
                {t.academy.kicker}
              </p>
              <h2
                className={`text-balance text-3xl sm:text-4xl lg:text-[2.85rem] font-bold leading-tight text-[#F5EFE4] ${
                  lang === 'en' ? 'font-display-en' : 'font-arabic'
                }`}
              >
                {t.academy.headline}
              </h2>
              <p className="text-sm sm:text-base text-[#B9AD9A]">{t.academy.subheadline}</p>
            </div>

            {/* Clean Expandable Numbered Rows with Smooth Accordion Animation */}
            <div className="border-t border-[#C5A059]/30 divide-y divide-[#C5A059]/22">
              {t.academy.tracks.map((track, idx) => {
                const isSelected = selectedTrack === track.title;
                const rowNum = String(idx + 1).padStart(2, '0');
                return (
                  <div key={track.id} className="py-1">
                    <button
                      type="button"
                      onClick={() => setSelectedTrack(track.title)}
                      className={`w-full text-start py-3.5 px-1 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                        isSelected ? 'text-[#DBB96B]' : 'text-[#F5EFE4] hover:text-[#DBB96B]'
                      }`}
                    >
                      <span className="flex items-baseline gap-3.5 min-w-0">
                        <span className="text-xs font-bold text-[#C5A059] tabular-nums shrink-0">
                          {rowNum}.
                        </span>
                        <span className="text-base sm:text-lg font-semibold truncate">
                          {track.title}
                        </span>
                      </span>
                      <span className="text-xs text-[#B9AD9A] tabular-nums whitespace-nowrap shrink-0">
                        {track.duration}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: URUK_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pb-4 ps-8 pe-2 space-y-2">
                            <p className="text-sm text-[#B9AD9A]">{track.summary}</p>
                            <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#F5EFE4]/85">
                              {track.outcomes.map((outcome) => (
                                <span key={outcome} className="inline-flex items-center gap-1.5">
                                  <Check className="w-3.5 h-3.5 text-[#C5A059] shrink-0" aria-hidden="true" />
                                  <span>{outcome}</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Compact Streamlined WhatsApp Booking Strip */}
        <Reveal delay={0.08} className="max-w-3xl mx-auto">
          <div
            id="academy-booking"
            className="p-6 sm:p-8 bg-[#1E1914] border border-[#C5A059]/25 rounded-md scroll-mt-24"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <h3 className="text-xl font-bold">{t.academy.formTitle}</h3>
              <p className="text-xs text-[#C5A059] font-semibold">
                {activeTrackObj.title} · {activeTrackObj.duration}
              </p>
            </div>

            {submittedUrl ? (
              <div className="p-5 bg-[#121110] border border-[#C5A059]/35 rounded-md flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C5A059] shrink-0" aria-hidden="true" />
                  <p className="text-sm font-bold text-[#F5EFE4]">
                    {t.academy.successTitle} · {t.academy.successBody}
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
                    <span>{t.academy.reopenWhatsapp}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-3.5 py-2 border border-[#C5A059]/30 text-xs font-semibold text-[#F5EFE4] rounded-[4px] cursor-pointer"
                  >
                    {t.academy.resetBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <input
                    id="acad-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.academy.fields.fullName}
                    className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#DBB96B] focus:outline-none rounded-[4px] text-sm text-[#F5EFE4] placeholder:text-[#B9AD9A]/50"
                    required
                  />
                  <input
                    id="acad-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.academy.fields.phonePlaceholder}
                    className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#DBB96B] focus:outline-none rounded-[4px] text-sm text-[#F5EFE4] placeholder:text-[#B9AD9A]/50 tabular-nums text-start"
                    required
                  />
                  <select
                    id="acad-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#DBB96B] focus:outline-none rounded-[4px] text-sm text-[#F5EFE4]"
                  >
                    {t.academy.fields.cities.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setAttendeeType('team')}
                      className={`py-2.5 px-2 rounded-[4px] text-xs font-semibold border cursor-pointer truncate transition-colors ${
                        attendeeType === 'team'
                          ? 'bg-[#C5A059] text-[#121110] border-[#C5A059]'
                          : 'bg-[#121110] text-[#B9AD9A] border-[#C5A059]/25'
                      }`}
                    >
                      {t.academy.fields.attendeeTeam}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttendeeType('individual')}
                      className={`py-2.5 px-2 rounded-[4px] text-xs font-semibold border cursor-pointer truncate transition-colors ${
                        attendeeType === 'individual'
                          ? 'bg-[#C5A059] text-[#121110] border-[#C5A059]'
                          : 'bg-[#121110] text-[#B9AD9A] border-[#C5A059]/25'
                      }`}
                    >
                      {t.academy.fields.attendeeIndividual}
                    </button>
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-amber-300 bg-amber-950/50 border border-amber-500/40 rounded px-3 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-[#B78F3A] via-[#CAA553] to-[#DBB96B] hover:opacity-95 text-[#121110] font-bold text-sm rounded-[4px] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.academy.submitBtn}</span>
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
