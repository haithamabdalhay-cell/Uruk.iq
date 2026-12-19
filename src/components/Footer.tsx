import { MessageCircle, Phone } from 'lucide-react';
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
