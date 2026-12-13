import { useCallback, useEffect, useState } from 'react';
import { Language, translations } from './i18n/translations';
import { siteConfig } from './config/siteConfig';
import {
  fetchGoogleSheetCatalog,
  loadStoredSheetState,
  saveStoredSheetState,
  SheetSyncState,
} from './utils/sheetCatalog';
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

  const [isAppModalOpen, setIsAppModalOpen] = useState(false);
  const [isSheetModalOpen, setIsSheetModalOpen] = useState(false);
  const [isSyncingSheet, setIsSyncingSheet] = useState(false);
  const [sheetState, setSheetState] = useState<SheetSyncState>(() =>
    loadStoredSheetState(siteConfig.catalog.googleSheetUrl)
  );

  const t = translations[lang];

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

      <Footer lang={lang} t={t} onOpenAppModal={() => setIsAppModalOpen(true)} />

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
  );
}
