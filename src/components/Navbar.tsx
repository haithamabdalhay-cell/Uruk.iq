import { useState, useEffect } from 'react';
import { Menu, X, Smartphone } from 'lucide-react';
import { Language, TranslationContent } from '../i18n/translations';
import { UrukBrandMark } from './UrukBrandMark';

interface NavbarProps {
  lang: Language;
  t: TranslationContent;
  onToggleLanguage: (nextLang: Language) => void;
  onOpenAppModal: () => void;
}

export function Navbar({ lang, t, onToggleLanguage, onOpenAppModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#home', label: t.nav.home },
    { href: '#story', label: t.nav.story },
    { href: '#b2b', label: t.nav.solutions },
    { href: '#app', label: t.nav.app },
    { href: '#academy', label: t.nav.academy },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#121110]/95 backdrop-blur-md border-[#C5A059]/25'
          : 'bg-[#121110]/85 backdrop-blur-sm border-[#C5A059]/15'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
          aria-label="URUK Home"
        >
          <UrukBrandMark lang={lang} compact />
        </a>

        {/* Zone 2: Single-line Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#F5F0E6]/80 hover:text-[#C5A059] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C5A059]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center bg-[#1F1D1A] border border-[#C5A059]/25 p-0.5 rounded-md"
          >
            <button
              type="button"
              onClick={() => onToggleLanguage('ar')}
              aria-pressed={lang === 'ar'}
              className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'ar'
                  ? 'bg-[#C5A059] text-[#121110]'
                  : 'text-[#F5F0E6]/70 hover:text-[#F5F0E6]'
              }`}
            >
              AR
            </button>
            <button
              type="button"
              onClick={() => onToggleLanguage('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#C5A059] text-[#121110]'
                  : 'text-[#F5F0E6]/70 hover:text-[#F5F0E6]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenAppModal}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-[#C5A059] hover:bg-[#D4AF37] text-[#121110] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6]"
          >
            <Smartphone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t.nav.orderViaApp}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#F5F0E6] border border-[#C5A059]/25 rounded-md hover:border-[#C5A059] transition-colors cursor-pointer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#171513] border-t border-[#C5A059]/20 px-4 py-5 space-y-3">
          <nav className="flex flex-col space-y-2" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="py-2.5 px-3 text-base font-medium text-[#F5F0E6] hover:text-[#C5A059] border-b border-[#C5A059]/10 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAppModal();
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold bg-[#C5A059] hover:bg-[#D4AF37] text-[#121110] rounded-md transition-colors cursor-pointer"
          >
            <Smartphone className="w-4 h-4" aria-hidden="true" />
            <span>{t.nav.orderViaApp}</span>
          </button>
        </div>
      )}
    </header>
  );
}
