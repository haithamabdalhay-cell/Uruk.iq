import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, TranslationContent } from '../i18n/translations';
import { UrukBrandMark } from './UrukBrandMark';

interface NavbarProps {
  lang: Language;
  t: TranslationContent;
  onToggleLanguage: (next: Language) => void;
  onOpenAppModal: () => void;
}

export function Navbar({ lang, t, onToggleLanguage, onOpenAppModal }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '#b2b', label: t.nav.b2b },
    { href: '#brands', label: t.nav.brands },
    { href: '#academy', label: t.nav.academy },
    { href: '#app', label: t.nav.app },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleToggleLang = () => {
    onToggleLanguage(lang === 'ar' ? 'en' : 'ar');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#121110]/95 backdrop-blur-md border-b border-[#C5A059]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark only */}
        <a
          href="#top"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded"
          aria-label={lang === 'ar' ? 'أوروك — الرئيسية' : 'URUK Home'}
        >
          <UrukBrandMark lang={lang} compact />
        </a>

        {/* Zone 2: 5 concise single-line links with sliding gold underlines */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#F5EFE4]/82">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="uruk-nav-link hover:text-[#F5EFE4] transition-colors whitespace-nowrap shrink-0 py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language toggle + Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleToggleLang}
            className="px-3 py-1.5 text-xs font-bold text-[#DBB96B] hover:text-[#F5EFE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.switchLang}
          </button>

          <button
            type="button"
            onClick={onOpenAppModal}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-xs font-semibold text-[#F5EFE4] border border-[#C5A059]/60 hover:border-[#DBB96B] hover:bg-[#1E1914] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.orderAppCta}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#C5A059]/30 rounded-md text-[#F5EFE4] cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="lg:hidden bg-[#1E1914] border-t border-[#C5A059]/20 px-5 py-5 space-y-4">
          <nav className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-2.5 text-sm font-semibold text-[#F5EFE4]/90 hover:text-[#DBB96B] border-b border-[#C5A059]/10"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenAppModal();
            }}
            className="w-full py-3 bg-[#C5A059] hover:bg-[#DBB96B] text-[#121110] font-bold text-sm rounded-md cursor-pointer"
          >
            {t.nav.orderAppCta}
          </button>
        </div>
      )}
    </header>
  );
}
