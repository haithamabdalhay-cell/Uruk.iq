import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileSpreadsheet,
  RefreshCw,
  RotateCcw,
  X,
} from 'lucide-react';
import { TranslationContent } from '../i18n/translations';
import {
  buildPriceFreeSheetCsv,
  CatalogProduct,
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
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    setUrlInput(sheetState.sheetUrl);
  }, [sheetState.sheetUrl, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const modalCopy = t.b2b.sheetModal;

  const mapErrorMessage = (err: unknown): string => {
    const msg = err instanceof Error ? err.message : '';
    if (msg === 'EMPTY_URL') return modalCopy.errors.emptyUrl;
    if (msg === 'SHEET_NOT_PUBLIC') return modalCopy.errors.notPublic;
    if (msg === 'NO_PRODUCTS_FOUND') return modalCopy.errors.noProducts;
    return modalCopy.errors.fetchFailed;
  };

  const handleSync = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) {
      setError(modalCopy.errors.emptyUrl);
      setSuccessMsg(null);
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const products = await fetchGoogleSheetCatalog(trimmed);
      const syncedAt = saveStoredSheetState(trimmed, products);
      onSyncComplete({
        sheetUrl: trimmed,
        lastSyncedAt: syncedAt,
        source: 'google_sheet',
        products,
      });
      setSuccessMsg(modalCopy.savedSuccess);
    } catch (err) {
      setError(mapErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    clearStoredSheetState();
    const defaults = getDefaultCatalogProducts();
    setUrlInput('');
    setError(null);
    setSuccessMsg(null);
    onSyncComplete({
      sheetUrl: '',
      lastSyncedAt: null,
      source: 'default',
      products: defaults,
    });
  };

  const handleDownloadCsv = () => {
    const csvContent = buildPriceFreeSheetCsv(sheetState.products);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = 'uruk_products_availability_sheet.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  };

  const availableCount = sheetState.products.filter((p: CatalogProduct) => p.available).length;
  const unavailableCount = sheetState.products.length - availableCount;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sheet-sync-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#1A1816] text-[#F5F0E6] border border-[#C5A059]/35 rounded-lg overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 bg-[#121110] border-b border-[#C5A059]/20 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <FileSpreadsheet className="w-5 h-5 text-[#C5A059] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <h2 id="sheet-sync-modal-title" className="text-lg font-bold text-[#F5F0E6]">
                {modalCopy.title}
              </h2>
              <p className="text-xs text-[#F5F0E6]/70 mt-1 leading-relaxed">{modalCopy.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={modalCopy.closeBtn}
            className="p-1.5 text-[#F5F0E6]/65 hover:text-[#F5F0E6] rounded transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto">
          {/* Active Source Summary */}
          <div className="p-4 bg-[#121110] border border-[#C5A059]/20 rounded-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
            <span className="font-semibold text-[#C5A059]">
              {sheetState.source === 'google_sheet'
                ? modalCopy.sourceGoogle
                : modalCopy.sourceDefault}
            </span>
            <span className="text-[#F5F0E6]/75 tabular-nums">
              {t.b2b.catalog.totalLabel}: {sheetState.products.length} ·{' '}
              {t.b2b.catalog.inStockCountLabel}: {availableCount} ·{' '}
              {t.b2b.catalog.outOfStockCountLabel}: {unavailableCount}
            </span>
          </div>

          {/* 3-Step Guide */}
          <ol className="space-y-2 text-xs text-[#F5F0E6]/80 bg-[#121110]/60 border border-[#C5A059]/15 rounded-md p-4">
            {modalCopy.steps.map((step, idx) => (
              <li key={step} className="flex items-start gap-2.5 leading-relaxed">
                <span className="font-inscribed text-[#C5A059] font-bold shrink-0 tabular-nums">
                  {idx + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <form onSubmit={handleSync} className="space-y-4">
            <div>
              <label
                htmlFor="google-sheet-url-input"
                className="block text-xs font-semibold text-[#C5A059] mb-1.5"
              >
                {modalCopy.urlLabel}
              </label>
              <input
                id="google-sheet-url-input"
                type="url"
                dir="ltr"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder={modalCopy.urlPlaceholder}
                className="w-full px-3.5 py-2.5 bg-[#121110] border border-[#C5A059]/25 focus:border-[#C5A059] focus:outline-none rounded-md text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="text-xs font-medium text-amber-300 bg-amber-950/50 border border-amber-500/40 rounded px-3 py-2"
              >
                {error}
              </p>
            )}

            {successMsg && (
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-300 bg-emerald-950/40 border border-emerald-500/35 rounded px-3 py-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{successMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#C5A059] hover:bg-[#D4AF37] disabled:opacity-60 text-[#121110] font-bold text-sm rounded-md transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 shrink-0 ${isLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>{isLoading ? t.b2b.catalog.syncingLabel : modalCopy.saveSyncBtn}</span>
            </button>
          </form>

          {/* Secondary Utility Actions */}
          <div className="pt-4 border-t border-[#C5A059]/15 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#121110] hover:bg-[#24211D] border border-[#C5A059]/30 text-xs font-semibold text-[#F5F0E6] rounded-md transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#C5A059] shrink-0" aria-hidden="true" />
              <span>{modalCopy.downloadCsvBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#F5F0E6]/20 hover:border-[#C5A059]/50 text-xs font-medium text-[#F5F0E6]/80 rounded-md transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{modalCopy.resetDefaultBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
