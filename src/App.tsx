import { useEffect, useState } from 'react';
import { Language, translations } from './i18n/translations';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandStory } from './components/BrandStory';
import { B2BSolutions } from './components/B2BSolutions';
import { AppShowcase } from './components/AppShowcase';
import { BaristaAcademy } from './components/BaristaAcademy';
import { LocationsContact } from './components/LocationsContact';
import { Footer } from './components/Footer';
import { OrderAppModal } from './components/OrderAppModal';

const STORAGE_KEY = 'uruk_lang';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'ar' || saved === 'en') {
        return saved;
      }
    } catch {
      // Ignore storage access errors in restricted frames
    }
    return 'ar';
  });

  const [isAppModalOpen, setIsAppModalOpen] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    document.title =
      lang === 'ar'
        ? 'أوروك — محمصة قهوة مختصة وحلول الكوفي شوب | URUK'
        : 'URUK — Specialty Coffee Roastery & B2B Café Solutions';

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang, t.dir]);

  return (
    <div dir={t.dir} className="min-h-screen bg-[#121110] text-[#F5F0E6]">
      <Navbar
        lang={lang}
        t={t}
        onToggleLanguage={setLang}
        onOpenAppModal={() => setIsAppModalOpen(true)}
      />

      <main>
        <Hero lang={lang} t={t} onOpenAppModal={() => setIsAppModalOpen(true)} />
        <BrandStory lang={lang} t={t} />
        <B2BSolutions lang={lang} t={t} onOpenAppModal={() => setIsAppModalOpen(true)} />
        <AppShowcase lang={lang} t={t} onOpenAppModal={() => setIsAppModalOpen(true)} />
        <BaristaAcademy key={`academy-${lang}`} lang={lang} t={t} />
        <LocationsContact key={`contact-${lang}`} lang={lang} t={t} />
      </main>

      <Footer lang={lang} t={t} onOpenAppModal={() => setIsAppModalOpen(true)} />

      <OrderAppModal
        key={lang}
        isOpen={isAppModalOpen}
        onClose={() => setIsAppModalOpen(false)}
        lang={lang}
        t={t}
      />
    </div>
  );
}
