import React from 'react';
import { AlertTriangle, CheckCircle2, Edit3, RefreshCw, RotateCcw } from 'lucide-react';
import { UseExchangeRatesResult } from '../../hooks/useExchangeRates';
import {
  EXCHANGE_ERROR_MESSAGE,
  formatDateEsMx,
  formatTimestampEsMx,
} from '../../services/exchangeRateApi';
import { formatRate } from '../../utils/currencyMath';

interface LiveRateBannerProps {
  ratesState: UseExchangeRatesResult;
  pairLabel?: string;
  allowManual?: boolean;
}

export function LiveRateBanner({
  ratesState,
  pairLabel = '1 USD =',
  allowManual = true,
}: LiveRateBannerProps) {
  const {
    data,
    loading,
    error,
    retry,
    useManualRate,
    setUseManualRate,
    manualRateInput,
    setManualRateInput,
    effectiveRate,
    isManualActive,
  } = ratesState;

  return (
    <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-4 mb-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0">
          {loading && !data ? (
            <div className="space-y-2 animate-pulse">
              <div className="h-5 w-52 rounded bg-[#E0EBE4] dark:bg-[#1F3A30]" />
              <div className="h-3.5 w-64 rounded bg-[#E0EBE4]/70 dark:bg-[#1F3A30]/70" />
            </div>
          ) : error && !isManualActive ? (
            <div className="flex items-start gap-2.5 text-amber-800 dark:text-amber-300">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold">{error || EXCHANGE_ERROR_MESSAGE}</p>
                <p className="text-xs text-[#71827A] dark:text-[#9AB3A8] mt-0.5">
                  Puedes reintentar la consulta o activar el tipo de cambio manual para continuar calculando.
                </p>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#087F5B] dark:text-[#10A37F]">
                  {isManualActive ? 'Tipo de cambio manual' : 'Tipo de cambio de referencia'}
                </span>
                <span className="font-mono text-base sm:text-lg font-bold text-[#152D27] dark:text-[#F0F7F4]">
                  {effectiveRate !== null ? `${pairLabel} ${formatRate(effectiveRate, 4)} MXN` : 'Sin tasa activa'}
                </span>
              </div>
              <p className="text-xs text-[#71827A] dark:text-[#9AB3A8] mt-1">
                {isManualActive ? (
                  'Calculando con la cotización manual ingresada por ti.'
                ) : data ? (
                  <>
                    Fuente: <span className="font-medium text-[#152D27] dark:text-[#D5E6DF]">{data.provider}</span> ·
                    Referencia: {formatDateEsMx(data.date)} · Consultado: {formatTimestampEsMx(data.fetchedAt)}
                  </>
                ) : (
                  'Ingresa un tipo de cambio manual válido para ver los resultados.'
                )}
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={retry}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#E0EBE4] dark:border-[#244438] bg-white dark:bg-[#142820] text-[#152D27] dark:text-[#E2F0EA] hover:border-[#087F5B] dark:hover:border-[#10A37F] transition-colors disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            {loading ? 'Actualizando...' : 'Actualizar'}
          </button>

          {allowManual && (
            <button
              type="button"
              onClick={() => {
                const next = !useManualRate;
                setUseManualRate(next);
                if (next && !manualRateInput && data?.rates?.MXN) {
                  setManualRateInput(data.rates.MXN.toFixed(4));
                }
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                useManualRate
                  ? 'border-[#087F5B] bg-[#087F5B] text-white'
                  : 'border-[#E0EBE4] dark:border-[#244438] bg-white dark:bg-[#142820] text-[#152D27] dark:text-[#E2F0EA] hover:border-[#087F5B]'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              {useManualRate ? 'Usar tasa en vivo' : 'Tasa manual'}
            </button>
          )}
        </div>
      </div>

      {allowManual && (useManualRate || (error && !data)) && (
        <div className="mt-3 pt-3 border-t border-[#E0EBE4] dark:border-[#1F3A30] flex flex-col sm:flex-row sm:items-center gap-2.5">
          <label
            htmlFor="manual-fx-rate-input"
            className="text-xs font-semibold text-[#152D27] dark:text-[#D5E6DF] shrink-0"
          >
            Tipo de cambio manual (1 USD en MXN):
          </label>
          <div className="flex items-center gap-2 flex-1 max-w-xs">
            <input
              id="manual-fx-rate-input"
              type="number"
              inputMode="decimal"
              step="0.0001"
              min="0.0001"
              placeholder="Ej. 18.2500"
              value={manualRateInput}
              onChange={(e) => {
                if (!useManualRate) setUseManualRate(true);
                setManualRateInput(e.target.value);
              }}
              className="w-full px-3 py-1.5 rounded-lg border border-[#D4E2DA] dark:border-[#2A4C3E] bg-white dark:bg-[#0B1915] font-mono text-sm text-[#152D27] dark:text-[#F0F7F4] focus:outline-none focus:ring-2 focus:ring-[#087F5B]/40"
            />
            {useManualRate && data?.rates?.MXN && (
              <button
                type="button"
                onClick={() => {
                  setUseManualRate(false);
                  setManualRateInput('');
                }}
                title="Volver a tasa en vivo"
                className="p-1.5 rounded-lg border border-[#E0EBE4] dark:border-[#244438] text-[#71827A] hover:text-[#152D27] dark:hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          {isManualActive && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#087F5B] dark:text-[#10A37F]">
              <CheckCircle2 className="w-3.5 h-3.5" /> Tasa manual activa
            </span>
          )}
        </div>
      )}
    </div>
  );
}
