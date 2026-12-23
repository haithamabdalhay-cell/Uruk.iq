import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { Language, TranslationContent } from '../i18n/translations';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { UrukBrandMark } from './UrukBrandMark';

interface FooterProps {
  lang: Language;
  t: TranslationContent;
  onOpenAppModal: () => void;
  onReplayIntro: () => void;
}

export function Footer({ lang, t, onOpenAppModal, onReplayIntro }: FooterProps) {
  return (
    <footer id="contact" className="bg-[#0D0C0B] text-[#F5EFE4]/75 border-t border-[#C5A059]/20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <UrukBrandMark lang={lang} showTagline />
            <p className="text-sm leading-relaxed text-[#B9AD9A] max-w-sm">
              {t.footer.tagline}
            </p>
            <button
              type="button"
              onClick={onOpenAppModal}
              className="inline-flex items-center px-4 py-2 bg-[#C5A059] hover:bg-[#DBB96B] text-[#121110] font-bold text-xs rounded-[4px] transition-colors cursor-pointer"
            >
              {t.footer.appCta}
            </button>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold tracking-[0.14em] text-[#C5A059]">
              {t.footer.navHeading}
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#story" className="hover:text-[#DBB96B] transition-colors">
                  {t.nav.story}
                </a>
              </li>
              <li>
                <a href="#brands" className="hover:text-[#DBB96B] transition-colors">
                  {t.nav.brands}
                </a>
              </li>
              <li>
                <a href="#b2b" className="hover:text-[#DBB96B] transition-colors">
                  {t.nav.b2b}
                </a>
              </li>
              <li>
                <a href="#app" className="hover:text-[#DBB96B] transition-colors">
                  {t.nav.app}
                </a>
              </li>
              <li>
                <a href="#academy" className="hover:text-[#DBB96B] transition-colors">
                  {t.nav.academy}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#DBB96B] transition-colors">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Baghdad & Erbil Call + WhatsApp Column (Zero Email) */}
          <div className="md:col-span-5 space-y-3">
            <p className="text-xs font-bold tracking-[0.14em] text-[#C5A059]">
              {t.footer.contactHeading}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 bg-[#16120E] border border-[#C5A059]/20 rounded-[4px] space-y-2">
                <p className="text-xs font-semibold text-[#C5A059]">{t.footer.baghdadLabel}</p>
                <p dir="ltr" className="font-bold text-[#F5EFE4] tabular-nums">
                  {siteConfig.contact.baghdadPhoneDisplay}
                </p>
                <div className="flex items-center gap-3 pt-1 text-xs">
                  <a
                    href={siteConfig.contact.baghdadTel}
                    className="inline-flex items-center gap-1 hover:text-[#DBB96B] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                    <span>{t.footer.callLabel}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(siteConfig.contact.baghdadPhoneDigits, '')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#C5A059] hover:text-[#DBB96B] font-semibold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.footer.whatsappLabel}</span>
                  </a>
                </div>
              </div>

              <div className="p-4 bg-[#16120E] border border-[#C5A059]/20 rounded-[4px] space-y-2">
                <p className="text-xs font-semibold text-[#C5A059]">{t.footer.erbilLabel}</p>
                <p dir="ltr" className="font-bold text-[#F5EFE4] tabular-nums">
                  {siteConfig.contact.erbilPhoneDisplay}
                </p>
                <div className="flex items-center gap-3 pt-1 text-xs">
                  <a
                    href={siteConfig.contact.erbilTel}
                    className="inline-flex items-center gap-1 hover:text-[#DBB96B] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                    <span>{t.footer.callLabel}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(siteConfig.contact.erbilPhoneDigits, '')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#C5A059] hover:text-[#DBB96B] font-semibold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.footer.whatsappLabel}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs">
              {siteConfig.socialLinks.instagram && (
                <a
                  href={siteConfig.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.footer.instagramLabel}
                  className="inline-flex items-center gap-2 px-3 py-2 bg-[#16120E] border border-[#C5A059]/25 hover:border-[#C5A059]/60 rounded-[4px] text-[#F5EFE4] hover:text-[#DBB96B] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-3.5 h-3.5 text-[#C5A059]"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span dir="ltr">{siteConfig.socialLinks.instagramHandle}</span>
                </a>
              )}

              {siteConfig.socialLinks.facebook && (
                <a
                  href={siteConfig.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-2 bg-[#16120E] border border-[#C5A059]/25 hover:border-[#C5A059]/60 rounded-[4px] text-[#F5EFE4] hover:text-[#DBB96B] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-3.5 h-3.5 text-[#C5A059]"
                    aria-hidden="true"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                  <span>{t.footer.facebookLabel}</span>
                </a>
              )}

              {siteConfig.socialLinks.location && (
                <a
                  href={siteConfig.socialLinks.location}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-2 bg-[#16120E] border border-[#C5A059]/25 hover:border-[#C5A059]/60 rounded-[4px] text-[#F5EFE4] hover:text-[#DBB96B] transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                  <span>{t.footer.locationLabel}</span>
                </a>
              )}
            </div>

            {siteConfig.socialLinks.digitalBusinessCard && (
              <div className="pt-1">
                <a
                  href={siteConfig.socialLinks.digitalBusinessCard}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#C5A059] hover:underline"
                >
                  {t.footer.digitalCard}
                </a>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#C5A059]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B9AD9A]/75">
          <p>{t.footer.copyright}</p>
          <button
            type="button"
            onClick={onReplayIntro}
            className="text-[#C5A059] hover:text-[#DBB96B] underline underline-offset-4 cursor-pointer transition-colors"
          >
            {t.intro.replay}
          </button>
        </div>
      </div>
    </footer>
  );
}
