import { FormEvent, useState } from 'react';
import { CheckCircle2, Download, RefreshCw, RotateCcw, X } from 'lucide-react';
import { TranslationContent } from '../i18n/translations';
import {
  buildPriceFreeSheetCsv,
  clearStoredSheetState,
  fetchGoogleSheetCatalog,
  getDefaultCatalogProducts,
  saveStoredSheetState,
  SheetSyncState,
} from '../utils/sheetCatalog';

interface SheetSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: TranslationContent;
  sheetState: SheetSyncState;
  onSyncComplete: (nextState: SheetSyncState) => void;
}

export function SheetSyncModal({
  isOpen,
  onClose,
  t,
  sheetState,
  onSyncComplete,
}: SheetSyncModalProps) {
  const [urlInput, setUrlInput] = useState(sheetState.sheetUrl);
  const [isSyncing, setIsSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSaveSync = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) {
      setError(t.sheetModal.errors.emptyUrl);
      return;
    }

    setError(null);
    setSuccess(null);
    setIsSyncing(true);
    try {
      const products = await fetchGoogleSheetCatalog(trimmed);
      const syncedAt = saveStoredSheetState(trimmed, products);
      onSyncComplete({
        sheetUrl: trimmed,
        lastSyncedAt: syncedAt,
        source: 'google_sheet',
        products,
      });
      setSuccess(`${t.sheetModal.successMessage} (${products.length})`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg === 'SHEET_NOT_PUBLIC') {
        setError(t.sheetModal.errors.notPublic);
      } else if (msg === 'NO_PRODUCTS_FOUND') {
        setError(t.sheetModal.errors.noProducts);
      } else {
        setError(t.sheetModal.errors.fetchFailed);
      }
    } finally {
      setIsSyncing(false);
    }
  };

  const handleDownloadCsv = () => {
    const csv = buildPriceFreeSheetCsv(sheetState.products);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'uruk-catalog-no-prices.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleResetDefault = () => {
    clearStoredSheetState();
    setUrlInput('');
    setError(null);
    setSuccess(null);
    onSyncComplete({
      sheetUrl: '',
      lastSyncedAt: null,
      source: 'default',
      products: getDefaultCatalogProducts(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121110]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sheet-sync-modal-title"
    >
      <div className="w-full max-w-lg bg-[#1F1D1A] border border-[#C5A059]/35 rounded-xl p-6 sm:p-8 shadow-2xl space-y-5">
        <div className="flex items-start justify-between gap-4 border-b border-[#C5A059]/15 pb-4">
          <div>
            <h3 id="sheet-sync-modal-title" className="text-xl font-bold text-[#F5F0E6]">
              {t.sheetModal.title}
            </h3>
            <p className="text-xs text-[#F5F0E6]/70 mt-1 leading-relaxed">
              {t.sheetModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.sheetModal.closeLabel}
            className="p-2 text-[#F5F0E6]/70 hover:text-[#F5F0E6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs font-semibold text-[#C5A059]">
          {sheetState.source === 'google_sheet'
            ? t.sheetModal.currentSourceGoogle
            : t.sheetModal.currentSourceDefault}
        </p>

        <form onSubmit={(e) => void handleSaveSync(e)} className="space-y-4">
          <div>
            <label htmlFor="sheet-url-input" className="block text-xs font-semibold text-[#C5A059] mb-1.5">
              {t.sheetModal.urlLabel}
            </label>
            <input
              id="sheet-url-input"
              type="url"
              dir="ltr"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder={t.sheetModal.urlPlaceholder}
              className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-xs sm:text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35"
            />
          </div>

          <div className="p-4 bg-[#121110] border border-[#C5A059]/15 rounded-md space-y-2">
            <p className="text-xs font-bold text-[#C5A059]">{t.sheetModal.helpTitle}</p>
            <ul className="space-y-1 text-xs text-[#F5F0E6]/70 leading-relaxed">
              {t.sheetModal.helpSteps.map((step) => (
                <li key={step}>· {step}</li>
              ))}
            </ul>
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-amber-300 bg-amber-950/50 border border-amber-500/40 rounded px-3 py-2">
              {error}
            </p>
          )}

          {success && (
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#C5A059]">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{success}</span>
            </p>
          )}

          <button
            type="submit"
            disabled={isSyncing}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#C5A059] hover:bg-[#D4AF37] text-[#121110] font-bold text-sm rounded-md disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>{isSyncing ? t.sheetModal.syncingBtn : t.sheetModal.saveSyncBtn}</span>
          </button>
        </form>

        <div className="pt-3 border-t border-[#C5A059]/15 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#C5A059]/30 hover:border-[#C5A059] rounded-md text-xs font-semibold text-[#F5F0E6] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
            <span>{t.sheetModal.downloadCsvBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleResetDefault}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#F5F0E6]/70 hover:text-[#F5F0E6] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.sheetModal.resetDefaultBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
