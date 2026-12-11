export type CurrencyCode = 'USD' | 'MXN' | 'EUR' | 'GBP' | 'CAD' | 'INR';

export const SUPPORTED_CURRENCIES: {
  code: CurrencyCode;
  nameEs: string;
  nameEn: string;
  symbol: string;
  countryEs: string;
}[] = [
  { code: 'USD', nameEs: 'Dólar estadounidense', nameEn: 'US Dollar', symbol: '$', countryEs: 'Estados Unidos' },
  { code: 'MXN', nameEs: 'Peso mexicano', nameEn: 'Mexican Peso', symbol: '$', countryEs: 'México' },
  { code: 'EUR', nameEs: 'Euro', nameEn: 'Euro', symbol: '€', countryEs: 'Zona Euro' },
  { code: 'GBP', nameEs: 'Libra esterlina', nameEn: 'British Pound', symbol: '£', countryEs: 'Reino Unido' },
  { code: 'CAD', nameEs: 'Dólar canadiense', nameEn: 'Canadian Dollar', symbol: 'C$', countryEs: 'Canadá' },
  { code: 'INR', nameEs: 'Rupia india', nameEn: 'Indian Rupee', symbol: '₹', countryEs: 'India' },
];

export const EXCHANGE_ERROR_MESSAGE =
  'No se pudo obtener el tipo de cambio en este momento.';

export const FINANCIAL_DISCLAIMER_ES =
  'Las tasas de cambio son informativas. El tipo de cambio final puede variar según el banco, proveedor de cambio o servicio de transferencia.';

export interface LatestRatesResponse {
  base: CurrencyCode;
  rates: Record<CurrencyCode, number>;
  /** Reference date reported by the provider (YYYY-MM-DD) */
  date: string;
  /** ISO timestamp when this client fetched the data */
  fetchedAt: string;
  provider: string;
  providerUrl: string;
  isFallback: boolean;
}

export interface HistoricalRateResponse {
  base: CurrencyCode;
  rates: Record<CurrencyCode, number>;
  requestedDate: string;
  /** Actual business-day reference date returned by ECB/Frankfurter */
  effectiveDate: string;
  fetchedAt: string;
  provider: string;
  providerUrl: string;
}

export interface HistoricalPoint {
  date: string;
  rate: number;
}

export interface HistoricalSeriesResponse {
  base: CurrencyCode;
  target: CurrencyCode;
  startDate: string;
  endDate: string;
  points: HistoricalPoint[];
  fetchedAt: string;
  provider: string;
  providerUrl: string;
}

const DEFAULT_FRANKFURTER_BASE = 'https://api.frankfurter.dev/v1';
const FALLBACK_ER_API_BASE = 'https://open.er-api.com/v6';
const FETCH_TIMEOUT_MS = 8500;
const LATEST_CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
const HISTORICAL_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const SERIES_CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

const memoryCache = new Map<string, { expiresAt: number; value: unknown }>();

function getCustomApiBase(): string | null {
  try {
    const envBase = import.meta.env.VITE_EXCHANGE_API_BASE_URL as string | undefined;
    if (envBase && typeof envBase === 'string' && envBase.trim().length > 0) {
      return envBase.trim().replace(/\/+$/, '');
    }
  } catch {
    // Ignore in non-Vite environments
  }
  return null;
}

function readCache<T>(key: string): T | null {
  const now = Date.now();
  const mem = memoryCache.get(key);
  if (mem && mem.expiresAt > now) {
    return mem.value as T;
  }
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const raw = window.sessionStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw) as { expiresAt: number; value: T };
        if (parsed && parsed.expiresAt > now) {
          memoryCache.set(key, parsed);
          return parsed.value;
        }
        window.sessionStorage.removeItem(key);
      }
    }
  } catch {
    // sessionStorage may be unavailable in private iframes
  }
  return null;
}

function writeCache<T>(key: string, value: T, ttlMs: number): void {
  const entry = { expiresAt: Date.now() + ttlMs, value };
  memoryCache.set(key, entry);
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.setItem(key, JSON.stringify(entry));
    }
  } catch {
    // Ignore storage quota errors
  }
}

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = FETCH_TIMEOUT_MS): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

function normalizeRatesMap(
  base: CurrencyCode,
  rawRates: Record<string, number>
): Record<CurrencyCode, number> {
  const result = {} as Record<CurrencyCode, number>;
  for (const { code } of SUPPORTED_CURRENCIES) {
    if (code === base) {
      result[code] = 1;
    } else {
      const val = rawRates[code];
      if (typeof val !== 'number' || !Number.isFinite(val) || val <= 0) {
        throw new Error(`Missing rate for ${code}`);
      }
      result[code] = val;
    }
  }
  return result;
}

function getOtherSymbols(base: CurrencyCode): string {
  return SUPPORTED_CURRENCIES.map((c) => c.code)
    .filter((c) => c !== base)
    .join(',');
}

interface FrankfurterLatestPayload {
  amount: number;
  base: string;
  date: string;
  rates: Record<string, number>;
}

interface OpenErApiPayload {
  result: string;
  time_last_update_utc?: string;
  base_code: string;
  rates: Record<string, number>;
}

interface FrankfurterSeriesPayload {
  amount: number;
  base: string;
  start_date: string;
  end_date: string;
  rates: Record<string, Record<string, number>>;
}

/**
 * Fetch latest indicative exchange rates from official/verified live sources.
 * Primary: Custom proxy (if VITE_EXCHANGE_API_BASE_URL is set) or Frankfurter (European Central Bank reference rates).
 * Fallback: Open ExchangeRate-API (open.er-api.com).
 * Never returns fabricated/hardcoded rates.
 */
export async function fetchLatestRates(
  base: CurrencyCode = 'USD',
  forceRefresh = false
): Promise<LatestRatesResponse> {
  const cacheKey = `rib_fx_latest_${base}`;
  if (!forceRefresh) {
    const cached = readCache<LatestRatesResponse>(cacheKey);
    if (cached) return cached;
  }

  const symbols = getOtherSymbols(base);
  const customBase = getCustomApiBase();
  const primaryBase = customBase || DEFAULT_FRANKFURTER_BASE;
  const primaryProviderName = customBase
    ? 'Proveedor de Tipo de Cambio Configurado'
    : 'Frankfurter / Banco Central Europeo (ECB)';
  const primaryProviderUrl = customBase || 'https://www.frankfurter.app/';

  // 1. Primary provider (Frankfurter / custom proxy)
  try {
    const data = await fetchJsonWithTimeout<FrankfurterLatestPayload>(
      `${primaryBase}/latest?base=${encodeURIComponent(base)}&symbols=${encodeURIComponent(symbols)}`
    );
    if (!data || !data.rates || !data.date) {
      throw new Error('Malformed primary response');
    }
    const response: LatestRatesResponse = {
      base,
      rates: normalizeRatesMap(base, data.rates),
      date: data.date,
      fetchedAt: new Date().toISOString(),
      provider: primaryProviderName,
      providerUrl: primaryProviderUrl,
      isFallback: false,
    };
    writeCache(cacheKey, response, LATEST_CACHE_TTL_MS);
    return response;
  } catch {
    // Fall through to verified secondary provider
  }

  // 2. Secondary fallback provider (Open ExchangeRate-API)
  try {
    const data = await fetchJsonWithTimeout<OpenErApiPayload>(
      `${FALLBACK_ER_API_BASE}/latest/${encodeURIComponent(base)}`
    );
    if (!data || data.result !== 'success' || !data.rates) {
      throw new Error('Malformed fallback response');
    }
    const parsedDate = data.time_last_update_utc
      ? new Date(data.time_last_update_utc).toISOString().slice(0, 10)
      : new Date().toISOString().slice(0, 10);

    const response: LatestRatesResponse = {
      base,
      rates: normalizeRatesMap(base, data.rates),
      date: parsedDate,
      fetchedAt: new Date().toISOString(),
      provider: 'Open ExchangeRate-API (Respaldo)',
      providerUrl: 'https://www.exchangerate-api.com/',
      isFallback: true,
    };
    writeCache(cacheKey, response, LATEST_CACHE_TTL_MS);
    return response;
  } catch {
    throw new Error(EXCHANGE_ERROR_MESSAGE);
  }
}

/**
 * Fetch an official historical exchange rate for a specific YYYY-MM-DD date.
 * Uses Frankfurter / European Central Bank historical dataset (available from 1999-01-04 onward).
 */
export async function fetchHistoricalRate(
  dateStr: string,
  base: CurrencyCode = 'USD'
): Promise<HistoricalRateResponse> {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    throw new Error('Selecciona una fecha válida en formato AAAA-MM-DD.');
  }

  const cacheKey = `rib_fx_hist_${base}_${dateStr}`;
  const cached = readCache<HistoricalRateResponse>(cacheKey);
  if (cached) return cached;

  const symbols = getOtherSymbols(base);
  const customBase = getCustomApiBase();
  const apiBase = customBase || DEFAULT_FRANKFURTER_BASE;

  try {
    const data = await fetchJsonWithTimeout<FrankfurterLatestPayload>(
      `${apiBase}/${encodeURIComponent(dateStr)}?base=${encodeURIComponent(base)}&symbols=${encodeURIComponent(symbols)}`
    );
    if (!data || !data.rates || !data.date) {
      throw new Error('Malformed historical response');
    }
    const response: HistoricalRateResponse = {
      base,
      rates: normalizeRatesMap(base, data.rates),
      requestedDate: dateStr,
      effectiveDate: data.date,
      fetchedAt: new Date().toISOString(),
      provider: customBase
        ? 'Proveedor Histórico Configurado'
        : 'Frankfurter / Banco Central Europeo (ECB)',
      providerUrl: customBase || 'https://www.frankfurter.app/',
    };
    writeCache(cacheKey, response, HISTORICAL_CACHE_TTL_MS);
    return response;
  } catch {
    throw new Error(EXCHANGE_ERROR_MESSAGE);
  }
}

/**
 * Fetch a real historical time-series of exchange rates between startDate and endDate.
 */
export async function fetchHistoricalSeries(
  startDate: string,
  endDate: string,
  base: CurrencyCode = 'USD',
  target: CurrencyCode = 'MXN',
  forceRefresh = false
): Promise<HistoricalSeriesResponse> {
  const cacheKey = `rib_fx_series_${base}_${target}_${startDate}_${endDate}`;
  if (!forceRefresh) {
    const cached = readCache<HistoricalSeriesResponse>(cacheKey);
    if (cached) return cached;
  }

  const customBase = getCustomApiBase();
  const apiBase = customBase || DEFAULT_FRANKFURTER_BASE;

  try {
    const data = await fetchJsonWithTimeout<FrankfurterSeriesPayload>(
      `${apiBase}/${encodeURIComponent(startDate)}..${encodeURIComponent(endDate)}?base=${encodeURIComponent(base)}&symbols=${encodeURIComponent(target)}`
    );
    if (!data || !data.rates) {
      throw new Error('Malformed series response');
    }

    const points: HistoricalPoint[] = Object.entries(data.rates)
      .map(([date, map]) => ({
        date,
        rate: map?.[target],
      }))
      .filter((p): p is HistoricalPoint => typeof p.rate === 'number' && Number.isFinite(p.rate) && p.rate > 0)
      .sort((a, b) => a.date.localeCompare(b.date));

    if (points.length === 0) {
      throw new Error('Empty historical series');
    }

    const response: HistoricalSeriesResponse = {
      base,
      target,
      startDate: data.start_date || startDate,
      endDate: data.end_date || endDate,
      points,
      fetchedAt: new Date().toISOString(),
      provider: customBase
        ? 'Proveedor Histórico Configurado'
        : 'Frankfurter / Banco Central Europeo (ECB)',
      providerUrl: customBase || 'https://www.frankfurter.app/',
    };
    writeCache(cacheKey, response, SERIES_CACHE_TTL_MS);
    return response;
  } catch {
    throw new Error(EXCHANGE_ERROR_MESSAGE);
  }
}

export function formatIsoDateOffset(daysAgo: number): string {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - daysAgo);
  return d.toISOString().slice(0, 10);
}

export function formatTimestampEsMx(isoString: string): string {
  try {
    return new Intl.DateTimeFormat('es-MX', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

export function formatDateEsMx(dateStr: string): string {
  try {
    const [y, m, d] = dateStr.split('-').map(Number);
    if (!y || !m || !d) return dateStr;
    return new Intl.DateTimeFormat('es-MX', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(Date.UTC(y, m - 1, d)));
  } catch {
    return dateStr;
  }
}
