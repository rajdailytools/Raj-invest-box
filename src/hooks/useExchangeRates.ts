import { useCallback, useEffect, useState } from 'react';
import {
  CurrencyCode,
  EXCHANGE_ERROR_MESSAGE,
  fetchHistoricalSeries,
  fetchLatestRates,
  formatIsoDateOffset,
  HistoricalSeriesResponse,
  LatestRatesResponse,
} from '../services/exchangeRateApi';

export interface UseExchangeRatesResult {
  data: LatestRatesResponse | null;
  loading: boolean;
  error: string | null;
  retry: () => void;
  useManualRate: boolean;
  setUseManualRate: (enabled: boolean) => void;
  manualRateInput: string;
  setManualRateInput: (value: string) => void;
  /** Active USD->MXN (or base->target) rate: manual when enabled & valid, otherwise live API rate, or null if unavailable */
  effectiveRate: number | null;
  isManualActive: boolean;
}

export function useExchangeRates(
  base: CurrencyCode = 'USD',
  target: CurrencyCode = 'MXN'
): UseExchangeRatesResult {
  const [data, setData] = useState<LatestRatesResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [useManualRate, setUseManualRate] = useState<boolean>(false);
  const [manualRateInput, setManualRateInput] = useState<string>('');

  const load = useCallback(
    async (forceRefresh = false) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchLatestRates(base, forceRefresh);
        setData(res);
      } catch (err) {
        setError(err instanceof Error && err.message ? err.message : EXCHANGE_ERROR_MESSAGE);
      } finally {
        setLoading(false);
      }
    },
    [base]
  );

  useEffect(() => {
    void load(false);
  }, [load]);

  const parsedManual = Number(manualRateInput);
  const validManual =
    useManualRate && manualRateInput.trim() !== '' && Number.isFinite(parsedManual) && parsedManual > 0
      ? parsedManual
      : null;

  const liveRate = data?.rates?.[target] ?? null;
  const effectiveRate = useManualRate ? validManual : liveRate;

  return {
    data,
    loading,
    error,
    retry: () => void load(true),
    useManualRate,
    setUseManualRate,
    manualRateInput,
    setManualRateInput,
    effectiveRate,
    isManualActive: useManualRate && validManual !== null,
  };
}

export interface UseHistoricalSeriesResult {
  series: HistoricalSeriesResponse | null;
  loading: boolean;
  error: string | null;
  retry: () => void;
}

export function useHistoricalSeries(
  days = 45,
  base: CurrencyCode = 'USD',
  target: CurrencyCode = 'MXN'
): UseHistoricalSeriesResult {
  const [series, setSeries] = useState<HistoricalSeriesResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(
    async (forceRefresh = false) => {
      setLoading(true);
      setError(null);
      try {
        const endDate = formatIsoDateOffset(0);
        const startDate = formatIsoDateOffset(days);
        const res = await fetchHistoricalSeries(startDate, endDate, base, target, forceRefresh);
        setSeries(res);
      } catch (err) {
        setError(err instanceof Error && err.message ? err.message : EXCHANGE_ERROR_MESSAGE);
      } finally {
        setLoading(false);
      }
    },
    [days, base, target]
  );

  useEffect(() => {
    void load(false);
  }, [load]);

  return {
    series,
    loading,
    error,
    retry: () => void load(true),
  };
}
