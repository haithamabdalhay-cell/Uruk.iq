import { ExternalLink, MessageCircle } from 'lucide-react';
import { Language, TranslationContent } from '../i18n/translations';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { UrukBrandMark } from './UrukBrandMark';

interface FooterProps {
  lang: Language;
  t: TranslationContent;
  onOpenAppModal: () => void;
}

export function Footer({ lang, t, onOpenAppModal }: FooterProps) {
  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#story', label: t.nav.story },
    { href: '#b2b', label: t.nav.solutions },
    { href: '#app', label: t.nav.app },
    { href: '#academy', label: t.nav.academy },
    { href: '#contact', label: t.nav.contact },
  ];

  const floatingWhatsappHref = buildWhatsAppUrl(
    siteConfig.contact.baghdadPhoneDigits,
    lang === 'ar'
      ? 'مرحباً فريق أوروك، أود الاستفسار عن السيروبات ومنتجات الكوفي شوب.'
      : 'Hello URUK team, I would like to inquire about syrups and café beverage supplies.'
  );

  return (
    <>
      <footer className="bg-[#0C0B0A] text-[#F5F0E6] border-t border-[#C5A059]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <UrukBrandMark lang={lang} showTagline />
              <p className="text-xs font-medium tracking-[0.12em] text-[#C5A059]">
                {t.brandTagline}
              </p>
              <p className="text-sm text-[#F5F0E6]/70 leading-relaxed max-w-sm">
                {t.footer.description}
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.14em] text-[#C5A059] mb-4">
                {t.footer.quickLinksTitle}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F5F0E6]/75">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-[#C5A059] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Baghdad & Erbil Numbers (No Email) */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold tracking-[0.14em] text-[#C5A059]">
                {t.footer.coverageTitle}
              </h3>
              <p className="text-sm text-[#F5F0E6]/75 leading-relaxed">
                {t.footer.coverageText}
              </p>
              <div className="pt-2 space-y-2 text-sm tabular-nums">
                <div className="flex items-center justify-between gap-2 max-w-xs">
                  <span className="text-xs font-semibold text-[#C5A059]">
                    {t.footer.baghdadLabel}
                  </span>
                  <a
                    dir="ltr"
                    href={siteConfig.contact.baghdadTel}
                    className="text-[#F5F0E6]/90 hover:text-[#C5A059] transition-colors"
                  >
                    {siteConfig.contact.baghdadPhoneDisplay}
                  </a>
                </div>
                <div className="flex items-center justify-between gap-2 max-w-xs">
                  <span className="text-xs font-semibold text-[#C5A059]">
                    {t.footer.erbilLabel}
                  </span>
                  <a
                    dir="ltr"
                    href={siteConfig.contact.erbilTel}
                    className="text-[#F5F0E6]/90 hover:text-[#C5A059] transition-colors"
                  >
                    {siteConfig.contact.erbilPhoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* App & Socials */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs font-semibold tracking-[0.14em] text-[#C5A059]">
                {t.footer.appTitle}
              </h3>
              <div className="space-y-2">
                {siteConfig.appLinks.iosAppUrl ? (
                  <a
                    href={siteConfig.appLinks.iosAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm text-[#F5F0E6]/80 hover:text-[#C5A059]"
                  >
                    {t.appShowcase.iosBtn}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenAppModal}
                    className="block text-sm text-[#F5F0E6]/80 hover:text-[#C5A059] cursor-pointer text-start"
                  >
                    {t.appShowcase.iosBtn}
                  </button>
                )}

                {siteConfig.appLinks.androidAppUrl ? (
                  <a
                    href={siteConfig.appLinks.androidAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm text-[#F5F0E6]/80 hover:text-[#C5A059]"
                  >
                    {t.appShowcase.androidBtn}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenAppModal}
                    className="block text-sm text-[#F5F0E6]/80 hover:text-[#C5A059] cursor-pointer text-start"
                  >
                    {t.appShowcase.androidBtn}
                  </button>
                )}
              </div>

              <div className="pt-3 border-t border-[#C5A059]/15 space-y-2 text-xs text-[#F5F0E6]/70">
                <div className="flex flex-wrap gap-3">
                  <a
                    href={siteConfig.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C5A059] transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href={siteConfig.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C5A059] transition-colors"
                  >
                    Facebook
                  </a>
                  <a
                    href={siteConfig.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C5A059] transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
                <a
                  href={siteConfig.socialLinks.digitalBusinessCard}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#C5A059] hover:text-[#D4AF37] transition-colors pt-1"
                >
                  <span>{t.footer.digitalCardLabel}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#C5A059]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5F0E6]/55">
            <p>{t.footer.copyright}</p>
            <p className="font-inscribed tracking-[0.18em] text-[#C5A059]/75">
              BORN IN MESOPOTAMIA
            </p>
          </div>
        </div>
      </footer>

      {/* Compact Floating WhatsApp Action */}
      <a
        href={floatingWhatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floatingWhatsappLabel}
        className="fixed bottom-4 end-4 z-30 inline-flex items-center gap-2 px-4 py-2.5 bg-[#C5A059] hover:bg-[#D4AF37] text-[#121110] font-bold text-xs rounded-md shadow-lg transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6]"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">{t.floatingWhatsappLabel}</span>
      </a>
    </>
  );
}
