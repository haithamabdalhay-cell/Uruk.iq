import { B2BCategoryKey } from '../i18n/translations';
import { DEFAULT_CATALOG_CSV } from '../data/defaultCatalogCsv';

export interface CatalogVariant {
  unit: string;
  packQuantity: number;
  available: boolean;
}

export interface CatalogProduct {
  id: string;
  name: string;
  sheetCategory: string;
  pillarKey: B2BCategoryKey;
  available: boolean;
  variants: CatalogVariant[];
}

export interface SheetSyncState {
  sheetUrl: string;
  lastSyncedAt: string | null;
  source: 'default' | 'google_sheet';
  products: CatalogProduct[];
}

const SHEET_URL_STORAGE_KEY = 'uruk_google_sheet_url';
const SHEET_CACHE_STORAGE_KEY = 'uruk_google_sheet_cache';

/**
 * Parses a single CSV line supporting quoted values with commas.
 */
function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function mapCategoryToPillar(sheetCategory: string, productName: string): B2BCategoryKey {
  const cat = sheetCategory.toLowerCase();
  const name = productName.toLowerCase();

  if (cat.includes('iced tea') || name.includes('iced tea') || name.includes('ice tea')) {
    return 'iced_tea';
  }
  if (cat.includes('il doge') || name.includes('il doge') || name.includes('il-doge')) {
    return 'il_doge';
  }
  if (
    cat.includes('powder') ||
    cat.includes('matcha') ||
    cat.includes('chai') ||
    name.includes('zuma') ||
    name.includes('chai') ||
    name.includes('matcha')
  ) {
    return 'chai_matcha';
  }
  return 'syrups';
}

function interpretAvailability(rawStatusOrPrice: string): boolean {
  const normalized = rawStatusOrPrice.trim().toLowerCase();
  if (!normalized || normalized === '0') return false;

  const explicitlyUnavailable = [
    'غير متوفر',
    'نفذ',
    'ناقص',
    'unavailable',
    'out of stock',
    'out',
    'no',
    'false',
    '0',
  ];
  if (explicitlyUnavailable.some((token) => normalized === token || normalized.includes('غير متوفر'))) {
    return false;
  }

  const explicitlyAvailable = ['متوفر', 'available', 'in stock', 'yes', 'true', '1'];
  if (explicitlyAvailable.some((token) => normalized === token)) {
    return true;
  }

  const numericValue = Number(normalized.replace(/[^0-9.-]/g, ''));
  if (!Number.isNaN(numericValue)) {
    return numericValue > 0;
  }

  return false;
}

/**
 * Parses CSV rows into grouped CatalogProduct items.
 * Never retains or returns price data; only uses price > 0 or explicit Status to set availability.
 */
export function parseCatalogCsv(csvText: string): CatalogProduct[] {
  const lines = csvText
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const productMap = new Map<string, CatalogProduct>();

  for (const line of lines) {
    const cols = parseCsvLine(line);
    if (cols.length < 3) continue;

    const first = cols[0].toLowerCase();
    const second = cols[1]?.toLowerCase() ?? '';
    const third = cols[2]?.toLowerCase() ?? '';

    // Skip banner/header lines
    if (
      first === 'uruk' ||
      first === 'product price list' ||
      first.startsWith('specialty coffee') ||
      first.startsWith('baghdad') ||
      first === 'category' ||
      second === 'ت' ||
      third === 'اسم المنتج' ||
      third === 'product name'
    ) {
      continue;
    }

    let sheetCategory = '';
    let productName = '';
    let unit = 'Piece';
    let packQuantity = 1;
    let statusRaw = '';

    // Support both 6-column schema (Category, Item No, Name, Unit, Pack, Price/Status)
    // and clean 5-column schema (Category, Name, Unit, Pack, Status)
    if (cols.length >= 6) {
      sheetCategory = cols[0];
      productName = cols[2];
      unit = cols[3] || 'Piece';
      packQuantity = Number(cols[4]) || 1;
      statusRaw = cols[6] || cols[5] || '';
    } else if (cols.length === 5) {
      sheetCategory = cols[0];
      productName = cols[1];
      unit = cols[2] || 'Piece';
      packQuantity = Number(cols[3]) || 1;
      statusRaw = cols[4] || '';
    } else {
      sheetCategory = cols[0];
      productName = cols[1];
      statusRaw = cols[2] || '';
    }

    if (!productName) continue;

    // Normalize minor category artifacts from the raw sheet
    const cleanCategory =
      sheetCategory === 'IL DOGE Syrups / Sauces'
        ? 'IL DOGE Sauces'
        : sheetCategory;

    const available = interpretAvailability(statusRaw);
    const key = `${cleanCategory.toLowerCase()}::${productName.trim().toLowerCase()}`;

    const existing = productMap.get(key);
    const variant: CatalogVariant = {
      unit,
      packQuantity,
      available,
    };

    if (existing) {
      const hasVariant = existing.variants.some(
        (v) => v.unit.toLowerCase() === unit.toLowerCase() && v.packQuantity === packQuantity
      );
      if (!hasVariant) {
        existing.variants.push(variant);
      }
      if (available) {
        existing.available = true;
      }
    } else {
      productMap.set(key, {
        id: key,
        name: productName.trim(),
        sheetCategory: cleanCategory,
        pillarKey: mapCategoryToPillar(cleanCategory, productName),
        available,
        variants: [variant],
      });
    }
  }

  return Array.from(productMap.values());
}

/**
 * Converts standard Google Sheets URLs into direct CSV export endpoints.
 */
export function normalizeGoogleSheetUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  // Already a published CSV or gviz CSV endpoint
  if (trimmed.includes('output=csv') || trimmed.includes('tqx=out:csv') || trimmed.includes('format=csv')) {
    return trimmed;
  }

  // Standard Google Sheet edit/view URL: https://docs.google.com/spreadsheets/d/<ID>/edit#gid=<GID>
  const match = trimmed.match(/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (match && match[1]) {
    const sheetId = match[1];
    const gidMatch = trimmed.match(/gid=([0-9]+)/);
    const gid = gidMatch ? gidMatch[1] : '0';
    return `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&gid=${gid}`;
  }

  return trimmed;
}

interface AppsScriptRow {
  category?: string;
  name?: string;
  unit?: string;
  packQuantity?: number | string;
  available?: boolean | string | number;
  status?: string;
}

function parseAppsScriptJson(jsonText: string): CatalogProduct[] {
  const payload = JSON.parse(jsonText) as
    | AppsScriptRow[]
    | { ok?: boolean; products?: AppsScriptRow[] };
  const rows = Array.isArray(payload) ? payload : payload?.products;
  if (!Array.isArray(rows)) {
    throw new Error('NO_PRODUCTS_FOUND');
  }

  const productMap = new Map<string, CatalogProduct>();

  for (const row of rows) {
    const productName = (row.name ?? '').trim();
    if (!productName) continue;

    const rawCategory = (row.category ?? 'URUK').trim() || 'URUK';
    const cleanCategory =
      rawCategory === 'IL DOGE Syrups / Sauces' ? 'IL DOGE Sauces' : rawCategory;
    const unit = (row.unit ?? 'Piece').trim() || 'Piece';
    const packQuantity = Number(row.packQuantity) || 1;

    let available = false;
    if (typeof row.available === 'boolean') {
      available = row.available;
    } else if (typeof row.available === 'number') {
      available = row.available > 0;
    } else if (typeof row.available === 'string') {
      available = interpretAvailability(row.available);
    } else if (typeof row.status === 'string') {
      available = interpretAvailability(row.status);
    }

    const key = `${cleanCategory.toLowerCase()}::${productName.toLowerCase()}`;
    const existing = productMap.get(key);
    const variant: CatalogVariant = { unit, packQuantity, available };

    if (existing) {
      const hasVariant = existing.variants.some(
        (v) => v.unit.toLowerCase() === unit.toLowerCase() && v.packQuantity === packQuantity
      );
      if (!hasVariant) {
        existing.variants.push(variant);
      }
      if (available) {
        existing.available = true;
      }
    } else {
      productMap.set(key, {
        id: key,
        name: productName,
        sheetCategory: cleanCategory,
        pillarKey: mapCategoryToPillar(cleanCategory, productName),
        available,
        variants: [variant],
      });
    }
  }

  return Array.from(productMap.values());
}

export async function fetchGoogleSheetCatalog(rawUrl: string): Promise<CatalogProduct[]> {
  const targetUrl = normalizeGoogleSheetUrl(rawUrl);
  if (!targetUrl) {
    throw new Error('EMPTY_URL');
  }

  const response = await fetch(targetUrl, { redirect: 'follow' });
  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`);
  }

  const text = await response.text();
  const trimmed = text.trim();
  if (trimmed.startsWith('<!DOCTYPE') || trimmed.startsWith('<html')) {
    throw new Error('SHEET_NOT_PUBLIC');
  }

  const parsed =
    trimmed.startsWith('{') || trimmed.startsWith('[')
      ? parseAppsScriptJson(trimmed)
      : parseCatalogCsv(text);

  if (parsed.length === 0) {
    throw new Error('NO_PRODUCTS_FOUND');
  }

  return parsed;
}

export function getDefaultCatalogProducts(): CatalogProduct[] {
  return parseCatalogCsv(DEFAULT_CATALOG_CSV);
}

export function loadStoredSheetState(configSheetUrl: string): SheetSyncState {
  try {
    const savedUrl = window.localStorage.getItem(SHEET_URL_STORAGE_KEY) || configSheetUrl || '';
    const savedCache = window.localStorage.getItem(SHEET_CACHE_STORAGE_KEY);
    if (savedUrl && savedCache) {
      const parsed = JSON.parse(savedCache) as {
        lastSyncedAt?: string;
        products?: CatalogProduct[];
      };
      if (Array.isArray(parsed.products) && parsed.products.length > 0) {
        return {
          sheetUrl: savedUrl,
          lastSyncedAt: parsed.lastSyncedAt ?? null,
          source: 'google_sheet',
          products: parsed.products,
        };
      }
    }
    return {
      sheetUrl: savedUrl,
      lastSyncedAt: null,
      source: 'default',
      products: getDefaultCatalogProducts(),
    };
  } catch {
    return {
      sheetUrl: configSheetUrl || '',
      lastSyncedAt: null,
      source: 'default',
      products: getDefaultCatalogProducts(),
    };
  }
}

export function saveStoredSheetState(sheetUrl: string, products: CatalogProduct[]): string {
  const timestamp = new Date().toISOString();
  try {
    window.localStorage.setItem(SHEET_URL_STORAGE_KEY, sheetUrl);
    window.localStorage.setItem(
      SHEET_CACHE_STORAGE_KEY,
      JSON.stringify({ lastSyncedAt: timestamp, products })
    );
  } catch {
    // Ignore storage quota errors
  }
  return timestamp;
}

export function clearStoredSheetState(): void {
  try {
    window.localStorage.removeItem(SHEET_URL_STORAGE_KEY);
    window.localStorage.removeItem(SHEET_CACHE_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Generates a clean CSV ready for import into Google Sheets (Zero Prices, clear Status column).
 */
export function buildPriceFreeSheetCsv(products: CatalogProduct[]): string {
  const header = 'Category,Product Name,Unit,Pack Quantity,Status';
  const rows: string[] = [header];

  for (const product of products) {
    for (const variant of product.variants) {
      const safeCat = `"${product.sheetCategory.replace(/"/g, '""')}"`;
      const safeName = `"${product.name.replace(/"/g, '""')}"`;
      const safeUnit = `"${variant.unit.replace(/"/g, '""')}"`;
      const statusText = variant.available ? 'متوفر' : 'غير متوفر';
      rows.push(`${safeCat},${safeName},${safeUnit},${variant.packQuantity},${statusText}`);
    }
  }

  return '\uFEFF' + rows.join('\n');
}
