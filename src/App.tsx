import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Language, translations } from './i18n/translations';
import { siteConfig } from './config/siteConfig';
import {
  fetchGoogleSheetCatalog,
  loadStoredSheetState,
  saveStoredSheetState,
  SheetSyncState,
} from './utils/sheetCatalog';
import { IntroSplash } from './components/IntroSplash';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandStory } from './components/BrandStory';
import { B2BSolutions } from './components/B2BSolutions';
import { AppShowcase } from './components/AppShowcase';
import { BaristaAcademy } from './components/BaristaAcademy';
import { LocationsContact } from './components/LocationsContact';
import { Footer } from './components/Footer';
import { OrderAppModal } from './components/OrderAppModal';
import { SheetSyncModal } from './components/SheetSyncModal';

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

  // Plays the creative golden wave intro on every fresh load and refresh
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [introFinished, setIntroFinished] = useState<boolean>(false);

  const [isAppModalOpen, setIsAppModalOpen] = useState(false);
  const [isSheetModalOpen, setIsSheetModalOpen] = useState(false);
  const [isSyncingSheet, setIsSyncingSheet] = useState(false);
  const [sheetState, setSheetState] = useState<SheetSyncState>(() =>
    loadStoredSheetState(siteConfig.catalog.googleSheetUrl)
  );

  const t = translations[lang];

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setIntroFinished(true);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroFinished(false);
    setShowIntro(true);
  }, []);

  const handleSyncSheet = useCallback(async (urlToFetch?: string) => {
    const targetUrl = urlToFetch ?? sheetState.sheetUrl;
    if (!targetUrl) {
      setIsSheetModalOpen(true);
      return;
    }
    setIsSyncingSheet(true);
    try {
      const products = await fetchGoogleSheetCatalog(targetUrl);
      const syncedAt = saveStoredSheetState(targetUrl, products);
      setSheetState({
        sheetUrl: targetUrl,
        lastSyncedAt: syncedAt,
        source: 'google_sheet',
        products,
      });
    } catch {
      // Keep existing cached or default products if offline / unreachable
    } finally {
      setIsSyncingSheet(false);
    }
  }, [sheetState.sheetUrl]);

  // Auto-sync on mount if a Google Sheet URL is already saved or configured
  useEffect(() => {
    const initialUrl = sheetState.sheetUrl || siteConfig.catalog.googleSheetUrl;
    if (initialUrl) {
      void handleSyncSheet(initialUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    document.title =
      lang === 'ar'
        ? 'أوروك — حلول السيروبات والمشروبات للكوفي شوب | URUK'
        : 'URUK — Syrups, Iced Tea, Chai & Matcha B2B Solutions';

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang, t.dir]);

  return (
    <MotionConfig reducedMotion="never">
      <div dir={t.dir} className="min-h-screen bg-[#121110] text-[#F5EFE4] overflow-x-clip">
        <ScrollProgressBar />

        <IntroSplash
          lang={lang}
          greeting={t.intro.greeting}
          skipLabel={t.intro.skip}
          visible={showIntro}
          onComplete={handleIntroComplete}
        />

        <Navbar
          lang={lang}
          t={t}
          onToggleLanguage={setLang}
          onOpenAppModal={() => setIsAppModalOpen(true)}
        />

        <main>
          <Hero
            lang={lang}
            t={t}
            introFinished={introFinished}
            onOpenAppModal={() => setIsAppModalOpen(true)}
          />
          <BrandStory lang={lang} t={t} />
          <B2BSolutions
            lang={lang}
            t={t}
            sheetState={sheetState}
            isSyncingSheet={isSyncingSheet}
            onSyncNow={() => void handleSyncSheet()}
            onOpenSheetModal={() => setIsSheetModalOpen(true)}
            onOpenAppModal={() => setIsAppModalOpen(true)}
          />
          <AppShowcase lang={lang} t={t} onOpenAppModal={() => setIsAppModalOpen(true)} />
          <BaristaAcademy key={`academy-${lang}`} lang={lang} t={t} />
          <LocationsContact key={`contact-${lang}`} lang={lang} t={t} />
        </main>

        <Footer
          lang={lang}
          t={t}
          onOpenAppModal={() => setIsAppModalOpen(true)}
          onReplayIntro={handleReplayIntro}
        />

        <OrderAppModal
          key={`order-${lang}`}
          isOpen={isAppModalOpen}
          onClose={() => setIsAppModalOpen(false)}
          lang={lang}
          t={t}
        />

        <SheetSyncModal
          key={`sheet-${lang}`}
          isOpen={isSheetModalOpen}
          onClose={() => setIsSheetModalOpen(false)}
          t={t}
          sheetState={sheetState}
          onSyncComplete={(nextState) => setSheetState(nextState)}
        />
      </div>
    </MotionConfig>
  );
}
