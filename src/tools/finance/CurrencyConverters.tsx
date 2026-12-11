import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeftRight,
  Check,
  Copy,
  RefreshCw,
  RotateCcw,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useExchangeRates, useHistoricalSeries } from '../../hooks/useExchangeRates';
import {
  CurrencyCode,
  formatDateEsMx,
  SUPPORTED_CURRENCIES,
} from '../../services/exchangeRateApi';
import {
  computePeriodComparison,
  convertMultiCurrency,
  convertMxnToUsd,
  convertUsdToMxn,
  formatCurrencyByCode,
  formatMxn,
  formatPercent,
  formatRate,
  formatUsd,
  parseNumericInput,
} from '../../utils/currencyMath';
import { LiveRateBanner } from '../../components/finance/LiveRateBanner';

function useCopyText() {
  const [copied, setCopied] = useState(false);
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return { copied, copy };
}

/* ============================================================================
 * 1. USD TO MXN CONVERTER (/finance/usd-to-mxn-converter)
 * ============================================================================ */
export function UsdToMxnConverter() {
  const ratesState = useExchangeRates('USD', 'MXN');
  const [amountInput, setAmountInput] = useState('100');
  const { copied, copy } = useCopyText();

  const parsedUsd = parseNumericInput(amountInput);
  const isInvalid = parsedUsd === null || parsedUsd < 0;
  const mxnResult =
    !isInvalid && ratesState.effectiveRate !== null
      ? convertUsdToMxn(parsedUsd, ratesState.effectiveRate)
      : null;

  const inverseRate =
    ratesState.effectiveRate !== null && ratesState.effectiveRate > 0
      ? 1 / ratesState.effectiveRate
      : null;

  const presets = [1, 10, 50, 100, 500, 1000];

  return (
    <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-white dark:bg-[#142820] p-5 sm:p-6 shadow-sm">
      <LiveRateBanner ratesState={ratesState} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        <div className="space-y-3">
          <label
            htmlFor="usd-to-mxn-amount"
            className="block text-sm font-semibold text-[#152D27] dark:text-[#E2F0EA]"
          >
            Cantidad en Dólares Estadounidenses (USD)
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm font-bold text-[#71827A]">
              USD $
            </span>
            <input
              id="usd-to-mxn-amount"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              placeholder="0.00"
              className="w-full pl-16 pr-4 py-3 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-lg font-bold text-[#152D27] dark:text-[#F0F7F4] focus:outline-none focus:ring-2 focus:ring-[#087F5B]/40"
            />
          </div>
          {isInvalid && (
            <p className="text-xs font-medium text-red-600 dark:text-red-400">
              Ingresa una cantidad numérica válida mayor o igual a cero.
            </p>
          )}
          <div className="flex flex-wrap gap-2 pt-1">
            {presets.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setAmountInput(String(val))}
                className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border border-[#E0EBE4] dark:border-[#244438] bg-[#F5FAF7] dark:bg-[#0F201A] text-[#152D27] dark:text-[#D5E6DF] hover:border-[#087F5B] cursor-pointer"
              >
                ${val.toLocaleString('en-US')}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-[#087F5B] dark:bg-[#0B2E23] border border-[#087F5B] dark:border-[#1A4D3C] p-5 text-white flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F1D58A]">
              Equivalente en Pesos Mexicanos (MXN)
            </p>
            <p className="font-mono text-3xl sm:text-4xl font-bold mt-2 break-all">
              {mxnResult !== null ? formatMxn(mxnResult) : '—'}
            </p>
            {ratesState.effectiveRate !== null && inverseRate !== null && (
              <p className="text-xs text-emerald-100/90 font-mono mt-2">
                1 USD = {formatRate(ratesState.effectiveRate, 4)} MXN · 1 MXN = {formatRate(inverseRate, 6)} USD
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-white/15">
            <button
              type="button"
              disabled={mxnResult === null}
              onClick={() =>
                mxnResult !== null &&
                ratesState.effectiveRate !== null &&
                copy(
                  `${formatUsd(parsedUsd ?? 0)} USD = ${formatMxn(mxnResult)} MXN (1 USD = ${formatRate(
                    ratesState.effectiveRate,
                    4
                  )} MXN)`
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/15 hover:bg-white/25 text-white transition-colors disabled:opacity-50 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copiado' : 'Copiar resultado'}
            </button>
            <button
              type="button"
              onClick={() => setAmountInput('100')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar
            </button>
            <Link
              to="/finance/mxn-to-usd-converter"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#D6A84F] text-[#152D27] hover:bg-[#F1D58A] transition-colors ml-auto"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              MXN a USD
            </Link>
          </div>
        </div>
      </div>

      {ratesState.effectiveRate !== null && (
        <div className="mt-5 pt-4 border-t border-[#E0EBE4] dark:border-[#1F3A30]">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#71827A] dark:text-[#9AB3A8] mb-3">
            Equivalencias rápidas con la tasa activa
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {[1, 10, 50, 100, 500, 1000].map((usd) => (
              <div
                key={usd}
                className="rounded-lg border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] px-3 py-2"
              >
                <p className="font-mono text-xs text-[#71827A] dark:text-[#9AB3A8]">
                  ${usd.toLocaleString('en-US')} USD
                </p>
                <p className="font-mono text-sm font-bold text-[#152D27] dark:text-[#F0F7F4] mt-0.5">
                  {formatMxn(usd * (ratesState.effectiveRate ?? 0))}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 2. MXN TO USD CONVERTER (/finance/mxn-to-usd-converter)
 * ============================================================================ */
export function MxnToUsdConverter() {
  const ratesState = useExchangeRates('USD', 'MXN');
  const [mxnInput, setMxnInput] = useState('1000');
  const { copied, copy } = useCopyText();

  const parsedMxn = parseNumericInput(mxnInput);
  const isInvalid = parsedMxn === null || parsedMxn < 0;
  const usdResult =
    !isInvalid && ratesState.effectiveRate !== null
      ? convertMxnToUsd(parsedMxn, ratesState.effectiveRate)
      : null;

  const inverseRate =
    ratesState.effectiveRate !== null && ratesState.effectiveRate > 0
      ? 1 / ratesState.effectiveRate
      : null;

  const presets = [100, 500, 1000, 5000, 10000, 50000];

  return (
    <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-white dark:bg-[#142820] p-5 sm:p-6 shadow-sm">
      <LiveRateBanner ratesState={ratesState} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        <div className="space-y-3">
          <label
            htmlFor="mxn-to-usd-amount"
            className="block text-sm font-semibold text-[#152D27] dark:text-[#E2F0EA]"
          >
            Cantidad en Pesos Mexicanos (MXN)
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm font-bold text-[#71827A]">
              MXN $
            </span>
            <input
              id="mxn-to-usd-amount"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={mxnInput}
              onChange={(e) => setMxnInput(e.target.value)}
              placeholder="0.00"
              className="w-full pl-16 pr-4 py-3 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-lg font-bold text-[#152D27] dark:text-[#F0F7F4] focus:outline-none focus:ring-2 focus:ring-[#087F5B]/40"
            />
          </div>
          {isInvalid && (
            <p className="text-xs font-medium text-red-600 dark:text-red-400">
              Ingresa una cantidad válida en pesos mexicanos mayor o igual a cero.
            </p>
          )}
          <div className="flex flex-wrap gap-2 pt-1">
            {presets.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setMxnInput(String(val))}
                className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border border-[#E0EBE4] dark:border-[#244438] bg-[#F5FAF7] dark:bg-[#0F201A] text-[#152D27] dark:text-[#D5E6DF] hover:border-[#087F5B] cursor-pointer"
              >
                ${val.toLocaleString('es-MX')}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-[#087F5B] dark:bg-[#0B2E23] border border-[#087F5B] dark:border-[#1A4D3C] p-5 text-white flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F1D58A]">
              Equivalente en Dólares Estadounidenses (USD)
            </p>
            <p className="font-mono text-3xl sm:text-4xl font-bold mt-2 break-all">
              {usdResult !== null ? `${formatUsd(usdResult)} USD` : '—'}
            </p>
            {ratesState.effectiveRate !== null && inverseRate !== null && (
              <p className="text-xs text-emerald-100/90 font-mono mt-2">
                1 MXN = {formatRate(inverseRate, 6)} USD · 1 USD = {formatRate(ratesState.effectiveRate, 4)} MXN
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-white/15">
            <button
              type="button"
              disabled={usdResult === null}
              onClick={() =>
                usdResult !== null &&
                ratesState.effectiveRate !== null &&
                copy(
                  `${formatMxn(parsedMxn ?? 0)} MXN = ${formatUsd(usdResult)} USD (1 USD = ${formatRate(
                    ratesState.effectiveRate,
                    4
                  )} MXN)`
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/15 hover:bg-white/25 text-white transition-colors disabled:opacity-50 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copiado' : 'Copiar resultado'}
            </button>
            <button
              type="button"
              onClick={() => setMxnInput('1000')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar
            </button>
            <Link
              to="/finance/usd-to-mxn-converter"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#D6A84F] text-[#152D27] hover:bg-[#F1D58A] transition-colors ml-auto"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              USD a MXN
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. PRECIO DEL DÓLAR HOY EN MÉXICO (/finance/precio-del-dolar-hoy)
 * ============================================================================ */
export function PrecioDelDolarHoyTool() {
  const ratesState = useExchangeRates('USD', 'MXN');
  const seriesState = useHistoricalSeries(35, 'USD', 'MXN');
  const [quickUsd, setQuickUsd] = useState('100');
  const { copied, copy } = useCopyText();

  const summary = useMemo(
    () => (seriesState.series ? computePeriodComparison(seriesState.series.points) : null),
    [seriesState.series]
  );

  const parsedQuick = parseNumericInput(quickUsd);
  const quickMxn =
    parsedQuick !== null && parsedQuick >= 0 && ratesState.effectiveRate !== null
      ? convertUsdToMxn(parsedQuick, ratesState.effectiveRate)
      : null;

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-white dark:bg-[#142820] p-5 sm:p-6 shadow-sm">
        <LiveRateBanner ratesState={ratesState} />

        {/* Live Hero Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-[#087F5B] dark:bg-[#0B2E23] p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F1D58A]">
              Precio del Dólar Hoy (Referencia)
            </p>
            <p className="font-mono text-3xl sm:text-4xl font-bold mt-2">
              {ratesState.effectiveRate !== null ? `$${formatRate(ratesState.effectiveRate, 4)}` : '—'}
              <span className="text-base font-medium ml-1.5 text-emerald-100">MXN</span>
            </p>
            <p className="text-xs text-emerald-100/90 mt-2">
              1 USD en Pesos Mexicanos {ratesState.data ? `· ${formatDateEsMx(ratesState.data.date)}` : ''}
            </p>
          </div>

          <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#71827A] dark:text-[#9AB3A8]">
              Variación Diaria (Día Hábil Previo)
            </p>
            {summary?.daily ? (
              <>
                <div className="flex items-center gap-2 mt-2">
                  {summary.daily.difference >= 0 ? (
                    <TrendingUp className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-[#087F5B] dark:text-[#10A37F]" />
                  )}
                  <p className="font-mono text-2xl font-bold text-[#152D27] dark:text-[#F0F7F4]">
                    {formatPercent(summary.daily.percentageChange)}
                  </p>
                </div>
                <p className="text-xs font-mono text-[#71827A] dark:text-[#9AB3A8] mt-1.5">
                  {summary.daily.difference >= 0 ? '+' : ''}
                  {formatRate(summary.daily.difference, 4)} MXN vs. {formatDateEsMx(summary.daily.referenceDate)}
                </p>
              </>
            ) : (
              <p className="text-sm text-[#71827A] mt-2">
                {seriesState.loading ? 'Consultando variación real...' : 'Variación histórica no disponible.'}
              </p>
            )}
          </div>

          <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#71827A] dark:text-[#9AB3A8]">
              Rango Últimos 30 Días
            </p>
            {summary ? (
              <div className="mt-2 space-y-1 font-mono text-sm">
                <p className="text-[#152D27] dark:text-[#F0F7F4]">
                  Máximo: <span className="font-bold">${formatRate(summary.high.rate, 4)}</span>
                </p>
                <p className="text-[#152D27] dark:text-[#F0F7F4]">
                  Mínimo: <span className="font-bold">${formatRate(summary.low.rate, 4)}</span>
                </p>
                <p className="text-xs text-[#71827A] dark:text-[#9AB3A8]">
                  Promedio: ${formatRate(summary.average, 4)} MXN
                </p>
              </div>
            ) : (
              <p className="text-sm text-[#71827A] mt-2">
                {seriesState.loading ? 'Cargando rango real...' : 'Rango histórico no disponible.'}
              </p>
            )}
          </div>
        </div>

        {/* Quick Integrated Converter */}
        <div className="mt-5 pt-5 border-t border-[#E0EBE4] dark:border-[#1F3A30] flex flex-col sm:flex-row sm:items-end gap-4">
          <div className="flex-1">
            <label
              htmlFor="precio-dolar-quick-usd"
              className="block text-xs font-semibold uppercase tracking-wider text-[#71827A] dark:text-[#9AB3A8] mb-1.5"
            >
              Conversión rápida hoy (USD → MXN)
            </label>
            <input
              id="precio-dolar-quick-usd"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={quickUsd}
              onChange={(e) => setQuickUsd(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4]"
            />
          </div>
          <div className="flex-1 rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] px-4 py-2.5">
            <p className="text-xs text-[#71827A] dark:text-[#9AB3A8]">Equivalente en MXN</p>
            <p className="font-mono text-xl font-bold text-[#087F5B] dark:text-[#10A37F]">
              {quickMxn !== null ? formatMxn(quickMxn) : '—'}
            </p>
          </div>
          <button
            type="button"
            disabled={quickMxn === null}
            onClick={() =>
              quickMxn !== null &&
              ratesState.effectiveRate !== null &&
              copy(
                `Precio del dólar hoy: 1 USD = ${formatRate(
                  ratesState.effectiveRate,
                  4
                )} MXN | ${formatUsd(parsedQuick ?? 0)} USD = ${formatMxn(quickMxn)} MXN`
              )
            }
            className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs font-semibold bg-[#087F5B] hover:bg-[#066548] text-white transition-colors disabled:opacity-50 cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copiado' : 'Copiar'}
          </button>
        </div>

        {/* 30-day Historical Chart */}
        {seriesState.series && seriesState.series.points.length > 1 && (
          <div className="mt-6 pt-5 border-t border-[#E0EBE4] dark:border-[#1F3A30]">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-[#152D27] dark:text-[#F0F7F4]">
                Evolución Histórica Reciente USD/MXN (Últimos 35 días)
              </h2>
              <span className="text-xs text-[#71827A] dark:text-[#9AB3A8]">
                {seriesState.series.provider}
              </span>
            </div>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={seriesState.series.points}>
                  <defs>
                    <linearGradient id="usdMxnTodayFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#087F5B" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#087F5B" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E0EBE4" opacity={0.4} />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 11, fill: '#71827A' }}
                    tickFormatter={(d: string) => d.slice(5)}
                  />
                  <YAxis
                    domain={['auto', 'auto']}
                    tick={{ fontSize: 11, fill: '#71827A' }}
                    tickFormatter={(v: number | string) => `$${Number(v).toFixed(2)}`}
                    width={58}
                  />
                  <Tooltip
                    formatter={(val: unknown) => [`$${formatRate(Number(val), 4)} MXN`, '1 USD']}
                    labelFormatter={(label: unknown) => `Fecha: ${formatDateEsMx(String(label))}`}
                  />
                  <Area
                    type="monotone"
                    dataKey="rate"
                    stroke="#087F5B"
                    strokeWidth={2.5}
                    fill="url(#usdMxnTodayFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Transparent Mexican Bank Notice */}
        <div className="mt-5 rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-amber-950/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              Cotizaciones de Ventanilla en Bancos Mexicanos
            </p>
            <p className="text-xs text-[#152D27] dark:text-[#D5E6DF] mt-1">
              Las tasas de compra y venta de bancos comerciales en México (BBVA, Citibanamex, Banorte, Santander, Scotiabank, Banco Azteca) no cuentan con una API pública en tiempo real y no las simulamos. Puedes capturar y comparar sus cotizaciones verificadas en nuestro comparador.
            </p>
          </div>
          <Link
            to="/finance/bank-exchange-rate-comparison"
            className="shrink-0 inline-flex items-center justify-center px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#152D27] dark:bg-[#D6A84F] text-white dark:text-[#152D27] hover:opacity-90 transition-opacity"
          >
            Ir al Comparador Bancario
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 10. MULTI CURRENCY CONVERTER (/finance/multi-currency-converter)
 * ============================================================================ */
export function MultiCurrencyConverter() {
  const ratesState = useExchangeRates('USD', 'MXN');
  const [fromCurrency, setFromCurrency] = useState<CurrencyCode>('USD');
  const [amountInput, setAmountInput] = useState('100');
  const { copied, copy } = useCopyText();

  const parsedAmount = parseNumericInput(amountInput);
  const isInvalid = parsedAmount === null || parsedAmount < 0;

  const convertedMap = useMemo(() => {
    if (isInvalid || !ratesState.data?.rates) return null;
    return convertMultiCurrency(parsedAmount, fromCurrency, ratesState.data.rates);
  }, [isInvalid, parsedAmount, fromCurrency, ratesState.data]);

  const unitMap = useMemo(() => {
    if (!ratesState.data?.rates) return null;
    return convertMultiCurrency(1, fromCurrency, ratesState.data.rates);
  }, [fromCurrency, ratesState.data]);

  return (
    <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-white dark:bg-[#142820] p-5 sm:p-6 shadow-sm">
      <LiveRateBanner ratesState={ratesState} allowManual={false} />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        <div className="sm:col-span-2">
          <label
            htmlFor="multi-currency-amount"
            className="block text-sm font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1.5"
          >
            Monto a convertir
          </label>
          <input
            id="multi-currency-amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={amountInput}
            onChange={(e) => setAmountInput(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-lg font-bold text-[#152D27] dark:text-[#F0F7F4]"
          />
          {isInvalid && (
            <p className="text-xs text-red-600 dark:text-red-400 mt-1">
              Ingresa una cantidad válida mayor o igual a cero.
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="multi-currency-base"
            className="block text-sm font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1.5"
          >
            Divisa de origen
          </label>
          <select
            id="multi-currency-base"
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value as CurrencyCode)}
            className="w-full px-4 py-3 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-semibold text-base text-[#152D27] dark:text-[#F0F7F4]"
          >
            {SUPPORTED_CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} — {c.nameEs}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {SUPPORTED_CURRENCIES.map((c) => {
          const val = convertedMap ? convertedMap[c.code] : null;
          const unit = unitMap ? unitMap[c.code] : null;
          const isSelected = c.code === fromCurrency;
          return (
            <button
              key={c.code}
              type="button"
              onClick={() => setFromCurrency(c.code)}
              className={`text-left rounded-xl p-4 border transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#087F5B] bg-[#087F5B]/10 dark:bg-[#087F5B]/20 ring-1 ring-[#087F5B]'
                  : 'border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] hover:border-[#087F5B]/60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#244438] text-[#087F5B] dark:text-[#10A37F]">
                  {c.code}
                </span>
                <span className="text-[11px] text-[#71827A] dark:text-[#9AB3A8]">{c.countryEs}</span>
              </div>
              <p className="text-xs font-medium text-[#71827A] dark:text-[#9AB3A8] mt-2">
                {c.nameEs}
              </p>
              <p className="font-mono text-xl font-bold text-[#152D27] dark:text-[#F0F7F4] mt-1 break-all">
                {val !== null ? formatCurrencyByCode(val, c.code) : '—'}
              </p>
              {unit !== null && (
                <p className="font-mono text-[11px] text-[#71827A] dark:text-[#9AB3A8] mt-1">
                  1 {fromCurrency} = {formatRate(unit, 4)} {c.code}
                </p>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-5 pt-4 border-t border-[#E0EBE4] dark:border-[#1F3A30]">
        <button
          type="button"
          disabled={!convertedMap}
          onClick={() => {
            if (!convertedMap || parsedAmount === null) return;
            const lines = SUPPORTED_CURRENCIES.map(
              (c) => `${c.code}: ${formatCurrencyByCode(convertedMap[c.code], c.code)}`
            ).join('\n');
            copy(`Conversión de ${parsedAmount} ${fromCurrency}:\n${lines}`);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#087F5B] hover:bg-[#066548] text-white disabled:opacity-50 cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Resumen copiado' : 'Copiar todas las divisas'}
        </button>
        <button
          type="button"
          onClick={() => {
            setFromCurrency('USD');
            setAmountInput('100');
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-[#E0EBE4] dark:border-[#244438] text-[#152D27] dark:text-[#E2F0EA] hover:border-[#087F5B] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reiniciar
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * 12. MEXICAN PESO CURRENCY CONVERTER (/finance/mexican-peso-converter)
 * ============================================================================ */
export function MexicanPesoConverter() {
  const ratesState = useExchangeRates('USD', 'MXN');
  const [mxnInput, setMxnInput] = useState('5000');
  const { copied, copy } = useCopyText();

  const parsedMxn = parseNumericInput(mxnInput);
  const isInvalid = parsedMxn === null || parsedMxn < 0;

  const convertedMap = useMemo(() => {
    if (isInvalid || !ratesState.data?.rates) return null;
    return convertMultiCurrency(parsedMxn, 'MXN', ratesState.data.rates);
  }, [isInvalid, parsedMxn, ratesState.data]);

  const foreignCurrencies = SUPPORTED_CURRENCIES.filter((c) => c.code !== 'MXN');

  return (
    <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-white dark:bg-[#142820] p-5 sm:p-6 shadow-sm">
      <LiveRateBanner ratesState={ratesState} allowManual={false} />

      <div className="mb-5 space-y-3">
        <label
          htmlFor="mxn-converter-amount"
          className="block text-sm font-semibold text-[#152D27] dark:text-[#E2F0EA]"
        >
          Cantidad en Pesos Mexicanos (MXN)
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm font-bold text-[#71827A]">
              MXN $
            </span>
            <input
              id="mxn-converter-amount"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={mxnInput}
              onChange={(e) => setMxnInput(e.target.value)}
              className="w-full pl-16 pr-4 py-3 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-lg font-bold text-[#152D27] dark:text-[#F0F7F4]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {[500, 1000, 5000, 10000].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setMxnInput(String(v))}
                className="px-3 py-2.5 rounded-xl text-xs font-mono font-semibold border border-[#E0EBE4] dark:border-[#244438] bg-[#F5FAF7] dark:bg-[#0F201A] text-[#152D27] dark:text-[#D5E6DF] hover:border-[#087F5B] cursor-pointer"
              >
                ${v.toLocaleString('es-MX')}
              </button>
            ))}
          </div>
        </div>
        {isInvalid && (
          <p className="text-xs text-red-600 dark:text-red-400">
            Ingresa una cantidad numérica válida en pesos mexicanos.
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {foreignCurrencies.map((c) => {
          const converted = convertedMap ? convertedMap[c.code] : null;
          const unitCostMxn =
            ratesState.data?.rates
              ? convertMultiCurrency(1, c.code, ratesState.data.rates)?.MXN ?? null
              : null;

          return (
            <div
              key={c.code}
              className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#087F5B] dark:text-[#10A37F]">
                    MXN → {c.code}
                  </span>
                </div>
                <p className="text-xs text-[#71827A] dark:text-[#9AB3A8] mt-1">{c.nameEs}</p>
                <p className="font-mono text-xl font-bold text-[#152D27] dark:text-[#F0F7F4] mt-2 break-all">
                  {converted !== null ? formatCurrencyByCode(converted, c.code) : '—'}
                </p>
              </div>
              {unitCostMxn !== null && (
                <p className="font-mono text-[11px] text-[#71827A] dark:text-[#9AB3A8] mt-3 pt-2 border-t border-[#E0EBE4] dark:border-[#1F3A30]">
                  1 {c.code} = ${formatRate(unitCostMxn, 4)} MXN
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-5 pt-4 border-t border-[#E0EBE4] dark:border-[#1F3A30]">
        <button
          type="button"
          disabled={!convertedMap}
          onClick={() => {
            if (!convertedMap || parsedMxn === null) return;
            const summary = foreignCurrencies
              .map((c) => `${c.code}: ${formatCurrencyByCode(convertedMap[c.code], c.code)}`)
              .join(' | ');
            copy(`${formatMxn(parsedMxn)} MXN → ${summary}`);
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#087F5B] hover:bg-[#066548] text-white disabled:opacity-50 cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copiado' : 'Copiar equivalencias'}
        </button>
        <button
          type="button"
          onClick={() => setMxnInput('5000')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-[#E0EBE4] dark:border-[#244438] text-[#152D27] dark:text-[#E2F0EA] hover:border-[#087F5B] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reiniciar
        </button>
        {ratesState.loading && (
          <span className="inline-flex items-center gap-1 text-xs text-[#71827A] ml-auto">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Actualizando tasas...
          </span>
        )}
      </div>
    </div>
  );
}
