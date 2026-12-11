import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeftRight, Check, Copy, Download, RotateCcw } from 'lucide-react';
import { useExchangeRates } from '../../hooks/useExchangeRates';
import { CurrencyCode, SUPPORTED_CURRENCIES } from '../../services/exchangeRateApi';
import {
  calculateCustomExchange,
  calculateExchangeFee,
  calculateMoneyTransfer,
  calculatePercentageChange,
  calculateRateDifference,
  calculateUsdMxnProfit,
  conversionTableToCsv,
  conversionTableToText,
  convertMultiCurrency,
  formatCurrencyByCode,
  formatMxn,
  formatPercent,
  formatRate,
  formatUsd,
  generateConversionTable,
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
 * 4. DOLLAR EXCHANGE FEE CALCULATOR (/finance/dollar-exchange-fee-calculator)
 * ============================================================================ */
export function DollarExchangeFeeCalculator() {
  const ratesState = useExchangeRates('USD', 'MXN');
  const [amountUsd, setAmountUsd] = useState('500');
  const [offeredRate, setOfferedRate] = useState('');
  const [fixedFeeUsd, setFixedFeeUsd] = useState('5');
  const [percentFee, setPercentFee] = useState('1');
  const { copied, copy } = useCopyText();

  useEffect(() => {
    if (!offeredRate && ratesState.effectiveRate !== null) {
      setOfferedRate((ratesState.effectiveRate * 0.97).toFixed(4));
    }
  }, [ratesState.effectiveRate, offeredRate]);

  const parsedAmount = parseNumericInput(amountUsd);
  const parsedOffered = parseNumericInput(offeredRate);
  const parsedFixed = parseNumericInput(fixedFeeUsd);
  const parsedPercent = parseNumericInput(percentFee);

  const result = useMemo(() => {
    if (
      parsedAmount === null ||
      parsedOffered === null ||
      parsedFixed === null ||
      parsedPercent === null ||
      ratesState.effectiveRate === null
    ) {
      return null;
    }
    return calculateExchangeFee(
      parsedAmount,
      ratesState.effectiveRate,
      parsedOffered,
      parsedFixed,
      parsedPercent
    );
  }, [parsedAmount, parsedOffered, parsedFixed, parsedPercent, ratesState.effectiveRate]);

  return (
    <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-white dark:bg-[#142820] p-5 sm:p-6 shadow-sm">
      <LiveRateBanner ratesState={ratesState} pairLabel="Mercado 1 USD =" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <div>
            <label htmlFor="fee-amount-usd" className="block text-sm font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
              Monto a cambiar (USD)
            </label>
            <input
              id="fee-amount-usd"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={amountUsd}
              onChange={(e) => setAmountUsd(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4]"
            />
          </div>

          <div>
            <label htmlFor="fee-offered-rate" className="block text-sm font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
              Tipo de cambio ofrecido por el proveedor (MXN)
            </label>
            <input
              id="fee-offered-rate"
              type="number"
              inputMode="decimal"
              min="0.0001"
              step="0.0001"
              value={offeredRate}
              onChange={(e) => setOfferedRate(e.target.value)}
              placeholder="Ej. 17.5000"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="fee-fixed-usd" className="block text-xs font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
                Comisión fija (USD)
              </label>
              <input
                id="fee-fixed-usd"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={fixedFeeUsd}
                onChange={(e) => setFixedFeeUsd(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-sm font-bold text-[#152D27] dark:text-[#F0F7F4]"
              />
            </div>
            <div>
              <label htmlFor="fee-percent" className="block text-xs font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
                Comisión porcentual (%)
              </label>
              <input
                id="fee-percent"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.1"
                value={percentFee}
                onChange={(e) => setPercentFee(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-sm font-bold text-[#152D27] dark:text-[#F0F7F4]"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setAmountUsd('500');
              setFixedFeeUsd('5');
              setPercentFee('1');
              if (ratesState.effectiveRate !== null) {
                setOfferedRate((ratesState.effectiveRate * 0.97).toFixed(4));
              }
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#E0EBE4] dark:border-[#244438] text-[#152D27] dark:text-[#E2F0EA] hover:border-[#087F5B] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reiniciar valores
          </button>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <div className="rounded-xl bg-[#087F5B] dark:bg-[#0B2E23] p-5 text-white">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F1D58A]">
                  Recibes Neto en Pesos Mexicanos
                </p>
                <p className="font-mono text-3xl sm:text-4xl font-bold mt-1.5">
                  {result ? formatMxn(result.netReceivedMxn) : '—'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-emerald-100/90">Tasa efectiva real</p>
                <p className="font-mono text-lg font-bold text-[#F1D58A]">
                  {result ? `$${formatRate(result.effectiveRate, 4)} MXN` : '—'}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-3.5">
              <p className="text-[11px] font-semibold text-[#71827A] dark:text-[#9AB3A8]">Valor de mercado</p>
              <p className="font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4] mt-1">
                {result ? formatMxn(result.marketValueMxn) : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-3.5">
              <p className="text-[11px] font-semibold text-[#71827A] dark:text-[#9AB3A8]">Costo por spread</p>
              <p className="font-mono text-base font-bold text-amber-700 dark:text-amber-300 mt-1">
                {result ? formatMxn(result.spreadCostMxn) : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-3.5">
              <p className="text-[11px] font-semibold text-[#71827A] dark:text-[#9AB3A8]">Comisiones explícitas</p>
              <p className="font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4] mt-1">
                {result ? formatMxn(result.fixedFeeMxn + result.percentFeeMxn) : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-3.5 col-span-2 sm:col-span-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-[#71827A] dark:text-[#9AB3A8]">
                  Costo Total Real (Spread + Comisiones)
                </p>
                <p className="font-mono text-lg font-bold text-red-700 dark:text-red-400">
                  {result
                    ? `${formatMxn(result.totalFeesMxn)} (${result.totalCostPercent.toFixed(2)}% · ${formatUsd(
                        result.totalFeesUsd
                      )})`
                    : '—'}
                </p>
              </div>
              <button
                type="button"
                disabled={!result}
                onClick={() =>
                  result &&
                  copy(
                    `Cambio ${formatUsd(parsedAmount ?? 0)} USD → Neto: ${formatMxn(
                      result.netReceivedMxn
                    )} | Costo total: ${formatMxn(result.totalFeesMxn)} (${result.totalCostPercent.toFixed(
                      2
                    )}%) | Tasa efectiva: ${formatRate(result.effectiveRate, 4)} MXN`
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#087F5B] text-white hover:bg-[#066548] disabled:opacity-50 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copiado' : 'Copiar resumen'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 5. USD MXN PROFIT CALCULATOR (/finance/usd-mxn-profit-calculator)
 * ============================================================================ */
export function UsdMxnProfitCalculator() {
  const ratesState = useExchangeRates('USD', 'MXN');
  const [amountUsd, setAmountUsd] = useState('1000');
  const [buyRate, setBuyRate] = useState('17.50');
  const [sellRate, setSellRate] = useState('');
  const [commissionMxn, setCommissionMxn] = useState('0');
  const { copied, copy } = useCopyText();

  useEffect(() => {
    if (!sellRate && ratesState.effectiveRate !== null) {
      setSellRate(ratesState.effectiveRate.toFixed(4));
    }
  }, [ratesState.effectiveRate, sellRate]);

  const parsedAmount = parseNumericInput(amountUsd);
  const parsedBuy = parseNumericInput(buyRate);
  const parsedSell = parseNumericInput(sellRate);
  const parsedComm = parseNumericInput(commissionMxn);

  const result = useMemo(() => {
    if (
      parsedAmount === null ||
      parsedBuy === null ||
      parsedSell === null ||
      parsedComm === null
    ) {
      return null;
    }
    return calculateUsdMxnProfit(parsedAmount, parsedBuy, parsedSell, parsedComm);
  }, [parsedAmount, parsedBuy, parsedSell, parsedComm]);

  const isProfit = result !== null && result.netProfitMxn >= 0;

  return (
    <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-white dark:bg-[#142820] p-5 sm:p-6 shadow-sm">
      <LiveRateBanner ratesState={ratesState} allowManual={false} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <div>
            <label htmlFor="profit-usd" className="block text-sm font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
              Cantidad de dólares (USD)
            </label>
            <input
              id="profit-usd"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={amountUsd}
              onChange={(e) => setAmountUsd(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="profit-buy" className="block text-xs font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
                Tasa de compra (MXN)
              </label>
              <input
                id="profit-buy"
                type="number"
                inputMode="decimal"
                min="0.0001"
                step="0.0001"
                value={buyRate}
                onChange={(e) => setBuyRate(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-sm font-bold text-[#152D27] dark:text-[#F0F7F4]"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="profit-sell" className="text-xs font-semibold text-[#152D27] dark:text-[#E2F0EA]">
                  Tasa de venta (MXN)
                </label>
                {ratesState.effectiveRate !== null && (
                  <button
                    type="button"
                    onClick={() => setSellRate(ratesState.effectiveRate!.toFixed(4))}
                    className="text-[11px] font-semibold text-[#087F5B] dark:text-[#10A37F] hover:underline cursor-pointer"
                  >
                    Usar hoy
                  </button>
                )}
              </div>
              <input
                id="profit-sell"
                type="number"
                inputMode="decimal"
                min="0.0001"
                step="0.0001"
                value={sellRate}
                onChange={(e) => setSellRate(e.target.value)}
                placeholder="Ej. 18.2500"
                className="w-full px-3 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-sm font-bold text-[#152D27] dark:text-[#F0F7F4]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="profit-commission" className="block text-sm font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
              Comisiones totales pagadas (MXN)
            </label>
            <input
              id="profit-commission"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={commissionMxn}
              onChange={(e) => setCommissionMxn(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4]"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setAmountUsd('1000');
              setBuyRate('17.50');
              setCommissionMxn('0');
              if (ratesState.effectiveRate !== null) setSellRate(ratesState.effectiveRate.toFixed(4));
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#E0EBE4] dark:border-[#244438] text-[#152D27] dark:text-[#E2F0EA] hover:border-[#087F5B] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reiniciar
          </button>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <div
            className={`rounded-xl p-5 text-white ${
              isProfit ? 'bg-[#087F5B] dark:bg-[#0B2E23]' : 'bg-red-700 dark:bg-red-900/80'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F1D58A]">
                  {isProfit ? 'Ganancia Neta Estimada' : 'Pérdida Neta Estimada'}
                </p>
                <p className="font-mono text-3xl sm:text-4xl font-bold mt-1.5">
                  {result ? `${result.netProfitMxn > 0 ? '+' : ''}${formatMxn(result.netProfitMxn)}` : '—'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs opacity-90">Retorno (ROI)</p>
                <p className="font-mono text-xl font-bold text-[#F1D58A]">
                  {result ? formatPercent(result.roiPercent) : '—'}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-3.5">
              <p className="text-[11px] font-semibold text-[#71827A] dark:text-[#9AB3A8]">Costo de compra</p>
              <p className="font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4] mt-1">
                {result ? formatMxn(result.buyCostMxn) : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-3.5">
              <p className="text-[11px] font-semibold text-[#71827A] dark:text-[#9AB3A8]">Valor de venta</p>
              <p className="font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4] mt-1">
                {result ? formatMxn(result.sellProceedsMxn) : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-3.5">
              <p className="text-[11px] font-semibold text-[#71827A] dark:text-[#9AB3A8]">Punto de equilibrio</p>
              <p className="font-mono text-base font-bold text-[#087F5B] dark:text-[#10A37F] mt-1">
                {result ? `$${formatRate(result.breakEvenSellRate, 4)}` : '—'}
              </p>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={!result}
              onClick={() =>
                result &&
                copy(
                  `Operación ${formatUsd(parsedAmount ?? 0)} USD | Compra: ${buyRate} | Venta: ${sellRate} | Resultado neto: ${formatMxn(
                    result.netProfitMxn
                  )} (${formatPercent(result.roiPercent)})`
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#087F5B] hover:bg-[#066548] text-white disabled:opacity-50 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copiado' : 'Copiar resultado'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 6. USD MXN PERCENTAGE CHANGE CALCULATOR (/finance/usd-mxn-percentage-change)
 * ============================================================================ */
export function UsdMxnPercentageChangeCalculator() {
  const ratesState = useExchangeRates('USD', 'MXN');
  const [initialRate, setInitialRate] = useState('17.5000');
  const [finalRate, setFinalRate] = useState('');
  const { copied, copy } = useCopyText();

  useEffect(() => {
    if (!finalRate && ratesState.effectiveRate !== null) {
      setFinalRate(ratesState.effectiveRate.toFixed(4));
    }
  }, [ratesState.effectiveRate, finalRate]);

  const parsedInitial = parseNumericInput(initialRate);
  const parsedFinal = parseNumericInput(finalRate);

  const result = useMemo(() => {
    if (parsedInitial === null || parsedFinal === null) return null;
    return calculatePercentageChange(parsedInitial, parsedFinal);
  }, [parsedInitial, parsedFinal]);

  return (
    <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-white dark:bg-[#142820] p-5 sm:p-6 shadow-sm">
      <LiveRateBanner ratesState={ratesState} allowManual={false} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        <div className="space-y-4">
          <div>
            <label htmlFor="pct-initial" className="block text-sm font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
              Tipo de cambio inicial (USD/MXN)
            </label>
            <input
              id="pct-initial"
              type="number"
              inputMode="decimal"
              min="0.0001"
              step="0.0001"
              value={initialRate}
              onChange={(e) => setInitialRate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="pct-final" className="text-sm font-semibold text-[#152D27] dark:text-[#E2F0EA]">
                Tipo de cambio final (USD/MXN)
              </label>
              {ratesState.effectiveRate !== null && (
                <button
                  type="button"
                  onClick={() => setFinalRate(ratesState.effectiveRate!.toFixed(4))}
                  className="text-xs font-semibold text-[#087F5B] dark:text-[#10A37F] hover:underline cursor-pointer"
                >
                  Cargar tasa actual
                </button>
              )}
            </div>
            <input
              id="pct-final"
              type="number"
              inputMode="decimal"
              min="0.0001"
              step="0.0001"
              value={finalRate}
              onChange={(e) => setFinalRate(e.target.value)}
              placeholder="Ej. 18.2500"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4]"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setInitialRate(finalRate);
                setFinalRate(initialRate);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#E0EBE4] dark:border-[#244438] text-[#152D27] dark:text-[#E2F0EA] hover:border-[#087F5B] cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" /> Invertir tasas
            </button>
            <button
              type="button"
              onClick={() => {
                setInitialRate('17.5000');
                if (ratesState.effectiveRate !== null) setFinalRate(ratesState.effectiveRate.toFixed(4));
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#E0EBE4] dark:border-[#244438] text-[#152D27] dark:text-[#E2F0EA] hover:border-[#087F5B] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reiniciar
            </button>
          </div>
        </div>

        <div className="rounded-xl bg-[#087F5B] dark:bg-[#0B2E23] p-5 text-white flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F1D58A]">
              Variación Porcentual USD/MXN
            </p>
            <p className="font-mono text-4xl font-bold mt-2">
              {result ? formatPercent(result.percentageChange, 2) : '—'}
            </p>
            <p className="font-mono text-sm text-emerald-100 mt-2">
              Diferencia por dólar:{' '}
              {result ? `${result.difference > 0 ? '+' : ''}${formatRate(result.difference, 4)} MXN` : '—'}
            </p>
            {result && (
              <p className="text-xs text-emerald-100/90 mt-2">
                {result.direction === 'up'
                  ? 'El dólar se apreció frente al peso mexicano (se requieren más pesos por 1 USD).'
                  : result.direction === 'down'
                  ? 'El peso mexicano se fortaleció frente al dólar (se requieren menos pesos por 1 USD).'
                  : 'Sin variación entre ambas cotizaciones.'}
              </p>
            )}
          </div>

          <div className="pt-3 mt-4 border-t border-white/15">
            <button
              type="button"
              disabled={!result}
              onClick={() =>
                result &&
                copy(
                  `Cambio USD/MXN de ${initialRate} a ${finalRate}: ${formatPercent(
                    result.percentageChange
                  )} (${result.difference > 0 ? '+' : ''}${formatRate(result.difference, 4)} MXN)`
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/15 hover:bg-white/25 text-white disabled:opacity-50 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copiado' : 'Copiar resultado'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 7. MONEY TRANSFER CALCULATOR (/finance/money-transfer-calculator)
 * ============================================================================ */
export function MoneyTransferCalculator() {
  const ratesState = useExchangeRates('USD', 'MXN');
  const [sendAmountUsd, setSendAmountUsd] = useState('400');
  const [providerRate, setProviderRate] = useState('');
  const [fixedFeeUsd, setFixedFeeUsd] = useState('4.99');
  const [percentFee, setPercentFee] = useState('0');
  const [feeIncluded, setFeeIncluded] = useState(false);
  const { copied, copy } = useCopyText();

  useEffect(() => {
    if (!providerRate && ratesState.effectiveRate !== null) {
      setProviderRate((ratesState.effectiveRate * 0.982).toFixed(4));
    }
  }, [ratesState.effectiveRate, providerRate]);

  const parsedSend = parseNumericInput(sendAmountUsd);
  const parsedProvider = parseNumericInput(providerRate);
  const parsedFixed = parseNumericInput(fixedFeeUsd);
  const parsedPct = parseNumericInput(percentFee);

  const result = useMemo(() => {
    if (
      parsedSend === null ||
      parsedProvider === null ||
      parsedFixed === null ||
      parsedPct === null ||
      ratesState.effectiveRate === null
    ) {
      return null;
    }
    return calculateMoneyTransfer(
      parsedSend,
      ratesState.effectiveRate,
      parsedProvider,
      parsedFixed,
      parsedPct,
      feeIncluded
    );
  }, [parsedSend, parsedProvider, parsedFixed, parsedPct, feeIncluded, ratesState.effectiveRate]);

  return (
    <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-white dark:bg-[#142820] p-5 sm:p-6 shadow-sm">
      <LiveRateBanner ratesState={ratesState} pairLabel="Referencia 1 USD =" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <div>
            <label htmlFor="transfer-usd" className="block text-sm font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
              Monto a enviar desde EE. UU. (USD)
            </label>
            <input
              id="transfer-usd"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={sendAmountUsd}
              onChange={(e) => setSendAmountUsd(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4]"
            />
          </div>

          <div>
            <label htmlFor="transfer-rate" className="block text-sm font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
              Tipo de cambio de la remesadora (MXN)
            </label>
            <input
              id="transfer-rate"
              type="number"
              inputMode="decimal"
              min="0.0001"
              step="0.0001"
              value={providerRate}
              onChange={(e) => setProviderRate(e.target.value)}
              placeholder="Ej. 17.8500"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="transfer-fee-fixed" className="block text-xs font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
                Tarifa fija (USD)
              </label>
              <input
                id="transfer-fee-fixed"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                value={fixedFeeUsd}
                onChange={(e) => setFixedFeeUsd(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-sm font-bold text-[#152D27] dark:text-[#F0F7F4]"
              />
            </div>
            <div>
              <label htmlFor="transfer-fee-pct" className="block text-xs font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
                Comisión (%)
              </label>
              <input
                id="transfer-fee-pct"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.1"
                value={percentFee}
                onChange={(e) => setPercentFee(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-sm font-bold text-[#152D27] dark:text-[#F0F7F4]"
              />
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-xs font-medium text-[#152D27] dark:text-[#D5E6DF] cursor-pointer">
            <input
              type="checkbox"
              checked={feeIncluded}
              onChange={(e) => setFeeIncluded(e.target.checked)}
              className="rounded border-[#D4E2DA] text-[#087F5B] focus:ring-[#087F5B]"
            />
            Descontar la tarifa del monto enviado (en lugar de cobrarla aparte)
          </label>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <div className="rounded-xl bg-[#087F5B] dark:bg-[#0B2E23] p-5 text-white">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F1D58A]">
                  Tu Destinatario Recibe en México
                </p>
                <p className="font-mono text-3xl sm:text-4xl font-bold mt-1.5">
                  {result ? formatMxn(result.recipientReceivesMxn) : '—'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-emerald-100/90">Total que pagas</p>
                <p className="font-mono text-lg font-bold text-[#F1D58A]">
                  {result ? `${formatUsd(result.totalPaidUsd)} USD` : '—'}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-3.5">
              <p className="text-[11px] font-semibold text-[#71827A] dark:text-[#9AB3A8]">Comisión de envío</p>
              <p className="font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4] mt-1">
                {result ? formatUsd(result.transferFeeTotalUsd) : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-3.5">
              <p className="text-[11px] font-semibold text-[#71827A] dark:text-[#9AB3A8]">Margen oculto en tasa</p>
              <p className="font-mono text-base font-bold text-amber-700 dark:text-amber-300 mt-1">
                {result ? formatMxn(result.hiddenMarkupMxn) : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-3.5">
              <p className="text-[11px] font-semibold text-[#71827A] dark:text-[#9AB3A8]">Tasa efectiva real</p>
              <p className="font-mono text-base font-bold text-[#087F5B] dark:text-[#10A37F] mt-1">
                {result ? `$${formatRate(result.effectiveRatePerTotalUsd, 4)}` : '—'}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-3.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#71827A] dark:text-[#9AB3A8]">
                Costo Total vs. Mercado Interbancario
              </p>
              <p className="font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4]">
                {result ? `${formatMxn(result.totalCostMxn)} (${result.totalCostPercent.toFixed(2)}%)` : '—'}
              </p>
            </div>
            <button
              type="button"
              disabled={!result}
              onClick={() =>
                result &&
                copy(
                  `Remesa EE. UU. → México: Pagas ${formatUsd(
                    result.totalPaidUsd
                  )} USD | Reciben ${formatMxn(
                    result.recipientReceivesMxn
                  )} MXN | Tasa efectiva: ${formatRate(result.effectiveRatePerTotalUsd, 4)} MXN`
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#087F5B] text-white hover:bg-[#066548] disabled:opacity-50 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copiado' : 'Copiar resumen'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 13. CUSTOM CURRENCY EXCHANGE CALCULATOR (/finance/currency-exchange-calculator)
 * ============================================================================ */
export function CurrencyExchangeCalculator() {
  const ratesState = useExchangeRates('USD', 'MXN');
  const [sourceCurrency, setSourceCurrency] = useState<CurrencyCode>('USD');
  const [targetCurrency, setTargetCurrency] = useState<CurrencyCode>('MXN');
  const [amountInput, setAmountInput] = useState('1000');
  const [customRateInput, setCustomRateInput] = useState('');
  const [fixedFeeSource, setFixedFeeSource] = useState('0');
  const [percentFee, setPercentFee] = useState('0');
  const { copied, copy } = useCopyText();

  const livePairRate = useMemo(() => {
    if (!ratesState.data?.rates) return null;
    const map = convertMultiCurrency(1, sourceCurrency, ratesState.data.rates);
    return map ? map[targetCurrency] : null;
  }, [ratesState.data, sourceCurrency, targetCurrency]);

  useEffect(() => {
    if (livePairRate !== null) {
      setCustomRateInput(livePairRate.toFixed(4));
    }
  }, [livePairRate]);

  const parsedAmount = parseNumericInput(amountInput);
  const parsedRate = parseNumericInput(customRateInput);
  const parsedFixed = parseNumericInput(fixedFeeSource);
  const parsedPct = parseNumericInput(percentFee);

  const result = useMemo(() => {
    if (
      parsedAmount === null ||
      parsedRate === null ||
      parsedFixed === null ||
      parsedPct === null
    ) {
      return null;
    }
    return calculateCustomExchange(parsedAmount, parsedRate, parsedFixed, parsedPct);
  }, [parsedAmount, parsedRate, parsedFixed, parsedPct]);

  return (
    <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-white dark:bg-[#142820] p-5 sm:p-6 shadow-sm">
      <LiveRateBanner ratesState={ratesState} allowManual={false} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="custom-src" className="block text-xs font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
                Moneda origen
              </label>
              <select
                id="custom-src"
                value={sourceCurrency}
                onChange={(e) => setSourceCurrency(e.target.value as CurrencyCode)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-semibold text-sm text-[#152D27] dark:text-[#F0F7F4]"
              >
                {SUPPORTED_CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} — {c.nameEs}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="custom-dst" className="block text-xs font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
                Moneda destino
              </label>
              <select
                id="custom-dst"
                value={targetCurrency}
                onChange={(e) => setTargetCurrency(e.target.value as CurrencyCode)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-semibold text-sm text-[#152D27] dark:text-[#F0F7F4]"
              >
                {SUPPORTED_CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} — {c.nameEs}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="custom-amount" className="block text-xs font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
                Monto ({sourceCurrency})
              </label>
              <input
                id="custom-amount"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="custom-rate" className="text-xs font-semibold text-[#152D27] dark:text-[#E2F0EA]">
                  Tasa ({sourceCurrency} → {targetCurrency})
                </label>
                {livePairRate !== null && (
                  <button
                    type="button"
                    onClick={() => setCustomRateInput(livePairRate.toFixed(4))}
                    className="text-[11px] font-semibold text-[#087F5B] dark:text-[#10A37F] hover:underline cursor-pointer"
                  >
                    Tasa en vivo
                  </button>
                )}
              </div>
              <input
                id="custom-rate"
                type="number"
                inputMode="decimal"
                min="0.000001"
                step="0.0001"
                value={customRateInput}
                onChange={(e) => setCustomRateInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="custom-fee-fixed" className="block text-xs font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
                Comisión fija ({sourceCurrency})
              </label>
              <input
                id="custom-fee-fixed"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={fixedFeeSource}
                onChange={(e) => setFixedFeeSource(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-sm font-bold text-[#152D27] dark:text-[#F0F7F4]"
              />
            </div>
            <div>
              <label htmlFor="custom-fee-pct" className="block text-xs font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
                Comisión porcentual (%)
              </label>
              <input
                id="custom-fee-pct"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.1"
                value={percentFee}
                onChange={(e) => setPercentFee(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-sm font-bold text-[#152D27] dark:text-[#F0F7F4]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          <div className="rounded-xl bg-[#087F5B] dark:bg-[#0B2E23] p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F1D58A]">
              Monto Neto Recibido ({targetCurrency})
            </p>
            <p className="font-mono text-3xl sm:text-4xl font-bold mt-2 break-all">
              {result ? formatCurrencyByCode(result.netTarget, targetCurrency) : '—'}
            </p>
            <p className="font-mono text-xs text-emerald-100 mt-2">
              Tasa efectiva: 1 {sourceCurrency} ={' '}
              {result ? formatRate(result.effectiveRate, 4) : '—'} {targetCurrency}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-3.5">
              <p className="text-[11px] font-semibold text-[#71827A] dark:text-[#9AB3A8]">Bruto sin comisiones</p>
              <p className="font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4] mt-1">
                {result ? formatCurrencyByCode(result.grossTarget, targetCurrency) : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-3.5">
              <p className="text-[11px] font-semibold text-[#71827A] dark:text-[#9AB3A8]">Comisiones totales</p>
              <p className="font-mono text-base font-bold text-amber-700 dark:text-amber-300 mt-1">
                {result ? formatCurrencyByCode(result.feeInTarget, targetCurrency) : '—'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={!result}
              onClick={() =>
                result &&
                copy(
                  `${amountInput} ${sourceCurrency} → ${formatCurrencyByCode(
                    result.netTarget,
                    targetCurrency
                  )} ${targetCurrency} (tasa efectiva ${formatRate(result.effectiveRate, 4)})`
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#087F5B] hover:bg-[#066548] text-white disabled:opacity-50 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copiado' : 'Copiar resultado'}
            </button>
            <button
              type="button"
              onClick={() => {
                setSourceCurrency(targetCurrency);
                setTargetCurrency(sourceCurrency);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border border-[#E0EBE4] dark:border-[#244438] text-[#152D27] dark:text-[#E2F0EA] hover:border-[#087F5B] cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" /> Invertir par
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 14. USD MXN CONVERSION TABLE GENERATOR (/finance/usd-mxn-conversion-table)
 * ============================================================================ */
export function UsdMxnConversionTableTool() {
  const ratesState = useExchangeRates('USD', 'MXN');
  const [startUsd, setStartUsd] = useState('10');
  const [endUsd, setEndUsd] = useState('200');
  const [stepUsd, setStepUsd] = useState('10');
  const { copied, copy } = useCopyText();

  const tableResult = useMemo(() => {
    const s = parseNumericInput(startUsd);
    const e = parseNumericInput(endUsd);
    const step = parseNumericInput(stepUsd);
    if (s === null || e === null || step === null || ratesState.effectiveRate === null) {
      return {
        rows: [],
        truncated: false,
        error: ratesState.effectiveRate === null ? 'Esperando un tipo de cambio válido (en vivo o manual).' : 'Verifica los campos numéricos.',
      };
    }
    return generateConversionTable(s, e, step, ratesState.effectiveRate);
  }, [startUsd, endUsd, stepUsd, ratesState.effectiveRate]);

  const handleDownloadCsv = () => {
    if (tableResult.rows.length === 0 || ratesState.effectiveRate === null) return;
    const csv = conversionTableToCsv(tableResult.rows, ratesState.effectiveRate);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tabla-usd-mxn-rajinvestbox.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-white dark:bg-[#142820] p-5 sm:p-6 shadow-sm">
      <LiveRateBanner ratesState={ratesState} />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <div>
          <label htmlFor="tbl-start" className="block text-xs font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
            Monto inicial (USD)
          </label>
          <input
            id="tbl-start"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={startUsd}
            onChange={(e) => setStartUsd(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4]"
          />
        </div>
        <div>
          <label htmlFor="tbl-end" className="block text-xs font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
            Monto final (USD)
          </label>
          <input
            id="tbl-end"
            type="number"
            inputMode="decimal"
            min="0.01"
            step="any"
            value={endUsd}
            onChange={(e) => setEndUsd(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4]"
          />
        </div>
        <div>
          <label htmlFor="tbl-step" className="block text-xs font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
            Incremento (USD)
          </label>
          <input
            id="tbl-step"
            type="number"
            inputMode="decimal"
            min="0.01"
            step="any"
            value={stepUsd}
            onChange={(e) => setStepUsd(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex flex-wrap gap-2">
          {[
            { label: '$1–$20 (c/$1)', s: '1', e: '20', step: '1' },
            { label: '$10–$200 (c/$10)', s: '10', e: '200', step: '10' },
            { label: '$100–$2,000 (c/$100)', s: '100', e: '2000', step: '100' },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setStartUsd(preset.s);
                setEndUsd(preset.e);
                setStepUsd(preset.step);
              }}
              className="px-2.5 py-1 rounded-lg text-xs font-semibold border border-[#E0EBE4] dark:border-[#244438] bg-[#F5FAF7] dark:bg-[#0F201A] text-[#152D27] dark:text-[#D5E6DF] hover:border-[#087F5B] cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={tableResult.rows.length === 0 || ratesState.effectiveRate === null}
            onClick={() =>
              ratesState.effectiveRate !== null &&
              copy(conversionTableToText(tableResult.rows, ratesState.effectiveRate))
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#E0EBE4] dark:border-[#244438] bg-[#F5FAF7] dark:bg-[#0F201A] text-[#152D27] dark:text-[#E2F0EA] hover:border-[#087F5B] disabled:opacity-50 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Tabla copiada' : 'Copiar tabla'}
          </button>
          <button
            type="button"
            disabled={tableResult.rows.length === 0}
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#087F5B] hover:bg-[#066548] text-white disabled:opacity-50 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Descargar CSV
          </button>
        </div>
      </div>

      {tableResult.error && (
        <p className="text-sm text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 rounded-xl px-4 py-3">
          {tableResult.error}
        </p>
      )}

      {tableResult.truncated && (
        <p className="text-xs text-amber-700 dark:text-amber-300 mb-3">
          Se muestran las primeras 200 filas para mantener un rendimiento óptimo. Aumenta el incremento para cubrir rangos más amplios.
        </p>
      )}

      {tableResult.rows.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] max-h-96 overflow-y-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-[#F5FAF7] dark:bg-[#0F201A] border-b border-[#E0EBE4] dark:border-[#1F3A30]">
              <tr>
                <th className="py-2.5 px-4 text-xs font-bold uppercase tracking-wider text-[#71827A] dark:text-[#9AB3A8]">
                  Dólares (USD)
                </th>
                <th className="py-2.5 px-4 text-xs font-bold uppercase tracking-wider text-[#71827A] dark:text-[#9AB3A8] text-right">
                  Pesos Mexicanos (MXN)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0EBE4] dark:divide-[#1F3A30] font-mono text-sm">
              {tableResult.rows.map((row) => (
                <tr key={row.usd} className="hover:bg-[#F5FAF7]/80 dark:hover:bg-[#0F201A]/60">
                  <td className="py-2.5 px-4 font-semibold text-[#152D27] dark:text-[#F0F7F4]">
                    {formatUsd(row.usd)}
                  </td>
                  <td className="py-2.5 px-4 font-bold text-[#087F5B] dark:text-[#10A37F] text-right">
                    {formatMxn(row.mxn)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 15. DOLLAR RATE DIFFERENCE CALCULATOR (/finance/dollar-rate-difference-calculator)
 * ============================================================================ */
export function DollarRateDifferenceCalculator() {
  const ratesState = useExchangeRates('USD', 'MXN');
  const [rateA, setRateA] = useState('17.7500');
  const [rateB, setRateB] = useState('');
  const { copied, copy } = useCopyText();

  useEffect(() => {
    if (!rateB && ratesState.effectiveRate !== null) {
      setRateB(ratesState.effectiveRate.toFixed(4));
    }
  }, [ratesState.effectiveRate, rateB]);

  const parsedA = parseNumericInput(rateA);
  const parsedB = parseNumericInput(rateB);

  const result = useMemo(() => {
    if (parsedA === null || parsedB === null) return null;
    return calculateRateDifference(parsedA, parsedB);
  }, [parsedA, parsedB]);

  return (
    <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-white dark:bg-[#142820] p-5 sm:p-6 shadow-sm">
      <LiveRateBanner ratesState={ratesState} allowManual={false} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        <div>
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="diff-rate-a" className="text-sm font-semibold text-[#152D27] dark:text-[#E2F0EA]">
              Tipo de cambio A (USD/MXN)
            </label>
            {ratesState.effectiveRate !== null && (
              <button
                type="button"
                onClick={() => setRateA(ratesState.effectiveRate!.toFixed(4))}
                className="text-xs font-semibold text-[#087F5B] dark:text-[#10A37F] hover:underline cursor-pointer"
              >
                Usar tasa hoy
              </button>
            )}
          </div>
          <input
            id="diff-rate-a"
            type="number"
            inputMode="decimal"
            min="0.0001"
            step="0.0001"
            value={rateA}
            onChange={(e) => setRateA(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4]"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="diff-rate-b" className="text-sm font-semibold text-[#152D27] dark:text-[#E2F0EA]">
              Tipo de cambio B (USD/MXN)
            </label>
            <button
              type="button"
              onClick={() => {
                setRateA(rateB);
                setRateB(rateA);
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#087F5B] dark:text-[#10A37F] hover:underline cursor-pointer"
            >
              <ArrowLeftRight className="w-3 h-3" /> Invertir
            </button>
          </div>
          <input
            id="diff-rate-b"
            type="number"
            inputMode="decimal"
            min="0.0001"
            step="0.0001"
            value={rateB}
            onChange={(e) => setRateB(e.target.value)}
            placeholder="Ej. 18.2500"
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4]"
          />
        </div>
      </div>

      {result && (
        <>
          <div className="rounded-xl bg-[#087F5B] dark:bg-[#0B2E23] p-5 text-white mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F1D58A]">
                Diferencia por cada 1 USD (Tasa B − Tasa A)
              </p>
              <p className="font-mono text-3xl font-bold mt-1">
                {result.difference > 0 ? '+' : ''}
                {formatRate(result.difference, 4)} MXN
                <span className="text-lg font-semibold text-[#F1D58A] ml-2">
                  ({formatPercent(result.percentageChange)})
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const lines = result.impacts
                  .map(
                    (item) =>
                      `$${item.usdAmount.toLocaleString('en-US')} USD: ${
                        item.differenceMxn > 0 ? '+' : ''
                      }${formatMxn(item.differenceMxn)}`
                  )
                  .join(' | ');
                copy(
                  `Diferencia USD/MXN (${rateA} vs ${rateB}): ${formatRate(
                    result.difference,
                    4
                  )} MXN (${formatPercent(result.percentageChange)}) — Impacto: ${lines}`
                );
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white/15 hover:bg-white/25 text-white cursor-pointer self-start sm:self-center"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copiado' : 'Copiar comparativa'}
            </button>
          </div>

          <p className="text-xs font-semibold uppercase tracking-wider text-[#71827A] dark:text-[#9AB3A8] mb-3">
            Impacto exacto en Pesos Mexicanos por volumen
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {result.impacts.map((imp) => (
              <div
                key={imp.usdAmount}
                className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-4"
              >
                <p className="font-mono text-xs font-bold text-[#087F5B] dark:text-[#10A37F]">
                  ${imp.usdAmount.toLocaleString('en-US')} USD
                </p>
                <p className="font-mono text-xl font-bold text-[#152D27] dark:text-[#F0F7F4] mt-1.5">
                  {imp.differenceMxn > 0 ? '+' : ''}
                  {formatMxn(imp.differenceMxn)}
                </p>
                <div className="mt-2 pt-2 border-t border-[#E0EBE4] dark:border-[#1F3A30] text-[11px] font-mono text-[#71827A] dark:text-[#9AB3A8] space-y-0.5">
                  <p>Tasa A: {formatMxn(imp.mxnAtRateA)}</p>
                  <p>Tasa B: {formatMxn(imp.mxnAtRateB)}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
