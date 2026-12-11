import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  Check,
  Copy,
  Info,
  Plus,
  RotateCcw,
  Search,
  Trash2,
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
  EXCHANGE_ERROR_MESSAGE,
  fetchHistoricalRate,
  fetchHistoricalSeries,
  formatDateEsMx,
  formatIsoDateOffset,
  HistoricalRateResponse,
  HistoricalSeriesResponse,
} from '../../services/exchangeRateApi';
import {
  BankQuoteInput,
  calculatePercentageChange,
  compareBankQuotes,
  computePeriodComparison,
  convertUsdToMxn,
  formatMxn,
  formatPercent,
  formatRate,
  parseNumericInput,
} from '../../utils/currencyMath';
import { LiveRateBanner } from '../../components/finance/LiveRateBanner';

interface EditableBankRow {
  id: string;
  bankName: string;
  buyInput: string;
  sellInput: string;
}

const DEFAULT_MEXICAN_BANKS: EditableBankRow[] = [
  { id: 'bbva', bankName: 'BBVA México', buyInput: '', sellInput: '' },
  { id: 'citibanamex', bankName: 'Citibanamex', buyInput: '', sellInput: '' },
  { id: 'banorte', bankName: 'Banorte', buyInput: '', sellInput: '' },
  { id: 'santander', bankName: 'Santander México', buyInput: '', sellInput: '' },
  { id: 'scotiabank', bankName: 'Scotiabank', buyInput: '', sellInput: '' },
  { id: 'azteca', bankName: 'Banco Azteca', buyInput: '', sellInput: '' },
];

/* ============================================================================
 * 8. BANK EXCHANGE RATE COMPARISON (/finance/bank-exchange-rate-comparison)
 * ============================================================================ */
export function BankExchangeRateComparisonTool() {
  const ratesState = useExchangeRates('USD', 'MXN');
  const [amountUsd, setAmountUsd] = useState('1000');
  const [rows, setRows] = useState<EditableBankRow[]>(DEFAULT_MEXICAN_BANKS);
  const [newBankName, setNewBankName] = useState('');

  const parsedAmount = parseNumericInput(amountUsd) ?? 0;

  const analysis = useMemo(() => {
    const inputs: BankQuoteInput[] = rows.map((r) => ({
      id: r.id,
      bankName: r.bankName,
      buyRate: parseNumericInput(r.buyInput),
      sellRate: parseNumericInput(r.sellInput),
    }));
    return compareBankQuotes(parsedAmount, ratesState.effectiveRate, inputs);
  }, [rows, parsedAmount, ratesState.effectiveRate]);

  const hasAnyUserQuote = analysis.rows.some((r) => r.buyRate !== null || r.sellRate !== null);

  const updateRow = (id: string, field: 'buyInput' | 'sellInput', value: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const addCustomBank = () => {
    const trimmed = newBankName.trim();
    if (!trimmed) return;
    setRows((prev) => [
      ...prev,
      { id: `custom-${Date.now()}`, bankName: trimmed, buyInput: '', sellInput: '' },
    ]);
    setNewBankName('');
  };

  return (
    <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-white dark:bg-[#142820] p-5 sm:p-6 shadow-sm">
      <LiveRateBanner ratesState={ratesState} pairLabel="Referencia Mercado 1 USD =" />

      {/* Explicit Honest Bank Data Notice */}
      <div className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/75 dark:bg-amber-950/20 p-4 mb-5 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-[#152D27] dark:text-[#D5E6DF] space-y-1">
          <p className="font-bold text-amber-900 dark:text-amber-300">
            Estado de tasas de bancos comerciales mexicanos: No disponibles por API pública en tiempo real
          </p>
          <p>
            Por precisión y transparencia, <strong>no inventamos ni mostramos tasas bancarias simuladas</strong>. Consulta las cotizaciones vigentes de compra y venta directamente en la app o sitio oficial de cada banco e ingrésalas en la tabla inferior para calcular spreads, mejor compra, mejor venta e impacto exacto en pesos.
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
        <div className="max-w-xs w-full">
          <label
            htmlFor="bank-compare-usd"
            className="block text-sm font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1"
          >
            Monto a comparar (USD)
          </label>
          <input
            id="bank-compare-usd"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={amountUsd}
            onChange={(e) => setAmountUsd(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-base font-bold text-[#152D27] dark:text-[#F0F7F4]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={newBankName}
            onChange={(e) => setNewBankName(e.target.value)}
            placeholder="Agregar banco o casa de cambio"
            className="px-3 py-2 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] text-xs text-[#152D27] dark:text-[#F0F7F4]"
          />
          <button
            type="button"
            onClick={addCustomBank}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold bg-[#087F5B] hover:bg-[#066548] text-white cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Agregar
          </button>
          <button
            type="button"
            onClick={() => setRows(DEFAULT_MEXICAN_BANKS)}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold border border-[#E0EBE4] dark:border-[#244438] text-[#152D27] dark:text-[#E2F0EA] hover:border-[#087F5B] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Limpiar
          </button>
        </div>
      </div>

      {/* Interactive Bank Comparison Table */}
      <div className="overflow-x-auto rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30]">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead className="bg-[#F5FAF7] dark:bg-[#0F201A] border-b border-[#E0EBE4] dark:border-[#1F3A30]">
            <tr>
              <th className="py-3 px-3.5 text-xs font-bold uppercase tracking-wider text-[#71827A] dark:text-[#9AB3A8]">
                Institución
              </th>
              <th className="py-3 px-3 text-xs font-bold uppercase tracking-wider text-[#71827A] dark:text-[#9AB3A8]">
                Compra (MXN)
              </th>
              <th className="py-3 px-3 text-xs font-bold uppercase tracking-wider text-[#71827A] dark:text-[#9AB3A8]">
                Venta (MXN)
              </th>
              <th className="py-3 px-3 text-xs font-bold uppercase tracking-wider text-[#71827A] dark:text-[#9AB3A8] text-right">
                Spread
              </th>
              <th className="py-3 px-3 text-xs font-bold uppercase tracking-wider text-[#71827A] dark:text-[#9AB3A8] text-right">
                Si vendes USD
              </th>
              <th className="py-3 px-3 text-xs font-bold uppercase tracking-wider text-[#71827A] dark:text-[#9AB3A8] text-right">
                Si compras USD
              </th>
              <th className="py-3 px-2 w-8" />
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E0EBE4] dark:divide-[#1F3A30] text-sm">
            {rows.map((row, idx) => {
              const computed = analysis.rows[idx];
              const isBestBuy = analysis.bestBuyId === row.id;
              const isBestSell = analysis.bestSellId === row.id;
              const isCustom = row.id.startsWith('custom-');

              return (
                <tr key={row.id} className="hover:bg-[#F5FAF7]/60 dark:hover:bg-[#0F201A]/40">
                  <td className="py-3 px-3.5">
                    <p className="font-semibold text-[#152D27] dark:text-[#F0F7F4]">{row.bankName}</p>
                    <p className="text-[11px] text-[#71827A] dark:text-[#9AB3A8]">
                      {computed.buyRate === null && computed.sellRate === null
                        ? 'En vivo no disponible — ingresa cotización'
                        : 'Cotización verificada por usuario'}
                    </p>
                  </td>
                  <td className="py-3 px-3">
                    <input
                      type="number"
                      inputMode="decimal"
                      step="0.01"
                      min="0"
                      placeholder="No disp."
                      aria-label={`Compra ${row.bankName}`}
                      value={row.buyInput}
                      onChange={(e) => updateRow(row.id, 'buyInput', e.target.value)}
                      className={`w-28 px-2.5 py-1.5 rounded-lg border font-mono text-sm ${
                        isBestBuy
                          ? 'border-[#087F5B] bg-emerald-50/70 dark:bg-emerald-950/40 font-bold text-[#087F5B] dark:text-[#10A37F]'
                          : 'border-[#D4E2DA] dark:border-[#2A4C3E] bg-white dark:bg-[#0B1915] text-[#152D27] dark:text-[#F0F7F4]'
                      }`}
                    />
                    {isBestBuy && (
                      <span className="block text-[10px] font-bold text-[#087F5B] dark:text-[#10A37F] mt-0.5">
                        Mejor compra
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3">
                    <input
                      type="number"
                      inputMode="decimal"
                      step="0.01"
                      min="0"
                      placeholder="No disp."
                      aria-label={`Venta ${row.bankName}`}
                      value={row.sellInput}
                      onChange={(e) => updateRow(row.id, 'sellInput', e.target.value)}
                      className={`w-28 px-2.5 py-1.5 rounded-lg border font-mono text-sm ${
                        isBestSell
                          ? 'border-[#D6A84F] bg-amber-50/70 dark:bg-amber-950/40 font-bold text-amber-800 dark:text-amber-300'
                          : 'border-[#D4E2DA] dark:border-[#2A4C3E] bg-white dark:bg-[#0B1915] text-[#152D27] dark:text-[#F0F7F4]'
                      }`}
                    />
                    {isBestSell && (
                      <span className="block text-[10px] font-bold text-amber-700 dark:text-amber-300 mt-0.5">
                        Mejor venta
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-xs text-[#152D27] dark:text-[#D5E6DF]">
                    {computed.spreadMxn !== null && computed.spreadPercent !== null ? (
                      <>
                        <span className="font-bold">${formatRate(computed.spreadMxn, 2)}</span>
                        <span className="block text-[11px] text-[#71827A]">
                          ({computed.spreadPercent.toFixed(2)}%)
                        </span>
                      </>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-xs font-semibold text-[#087F5B] dark:text-[#10A37F]">
                    {computed.sellUsdReceiveMxn !== null ? formatMxn(computed.sellUsdReceiveMxn) : '—'}
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-xs font-semibold text-[#152D27] dark:text-[#F0F7F4]">
                    {computed.buyUsdCostMxn !== null ? formatMxn(computed.buyUsdCostMxn) : '—'}
                  </td>
                  <td className="py-3 px-2 text-right">
                    {isCustom && (
                      <button
                        type="button"
                        onClick={() => setRows((prev) => prev.filter((item) => item.id !== row.id))}
                        aria-label={`Eliminar ${row.bankName}`}
                        className="p-1 text-[#71827A] hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {hasAnyUserQuote && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {analysis.bestBuyId && (
            <div className="rounded-xl border border-[#087F5B]/30 bg-emerald-50/70 dark:bg-emerald-950/30 p-3.5 text-xs">
              <p className="font-bold text-[#087F5B] dark:text-[#10A37F]">
                Mejor opción para vender dólares (recibes más pesos)
              </p>
              <p className="text-[#152D27] dark:text-[#F0F7F4] mt-1 font-medium">
                {analysis.rows.find((r) => r.id === analysis.bestBuyId)?.bankName} — Compra:{' '}
                <span className="font-mono font-bold">
                  ${formatRate(analysis.rows.find((r) => r.id === analysis.bestBuyId)?.buyRate ?? 0, 2)} MXN
                </span>
              </p>
            </div>
          )}
          {analysis.bestSellId && (
            <div className="rounded-xl border border-[#D6A84F]/40 bg-amber-50/70 dark:bg-amber-950/30 p-3.5 text-xs">
              <p className="font-bold text-amber-800 dark:text-amber-300">
                Mejor opción para comprar dólares (pagas menos pesos)
              </p>
              <p className="text-[#152D27] dark:text-[#F0F7F4] mt-1 font-medium">
                {analysis.rows.find((r) => r.id === analysis.bestSellId)?.bankName} — Venta:{' '}
                <span className="font-mono font-bold">
                  ${formatRate(analysis.rows.find((r) => r.id === analysis.bestSellId)?.sellRate ?? 0, 2)} MXN
                </span>
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 9. HISTORICAL USD MXN RATE CALCULATOR (/finance/usd-mxn-historical-rate)
 * ============================================================================ */
export function UsdMxnHistoricalRateTool() {
  const latestState = useExchangeRates('USD', 'MXN');
  const [selectedDate, setSelectedDate] = useState(() => formatIsoDateOffset(30));
  const [amountUsd, setAmountUsd] = useState('1000');
  const [historical, setHistorical] = useState<HistoricalRateResponse | null>(null);
  const [contextSeries, setContextSeries] = useState<HistoricalSeriesResponse | null>(null);
  const [loadingHist, setLoadingHist] = useState(false);
  const [histError, setHistError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const todayIso = formatIsoDateOffset(0);

  const lookupDate = async (dateToFetch: string) => {
    setLoadingHist(true);
    setHistError(null);
    try {
      const res = await fetchHistoricalRate(dateToFetch, 'USD');
      setHistorical(res);

      // Load a 30-day context window ending at selectedDate (or today if closer)
      const anchorMs = Date.parse(`${dateToFetch}T00:00:00Z`);
      const startMs = anchorMs - 30 * 24 * 60 * 60 * 1000;
      const startIso = new Date(startMs).toISOString().slice(0, 10);
      try {
        const series = await fetchHistoricalSeries(startIso, dateToFetch, 'USD', 'MXN');
        setContextSeries(series);
      } catch {
        setContextSeries(null);
      }
    } catch (err) {
      setHistorical(null);
      setHistError(err instanceof Error && err.message ? err.message : EXCHANGE_ERROR_MESSAGE);
    } finally {
      setLoadingHist(false);
    }
  };

  useEffect(() => {
    void lookupDate(selectedDate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const parsedAmount = parseNumericInput(amountUsd);
  const histRate = historical?.rates?.MXN ?? null;
  const latestRate = latestState.effectiveRate;

  const historicalMxn =
    parsedAmount !== null && parsedAmount >= 0 && histRate !== null
      ? convertUsdToMxn(parsedAmount, histRate)
      : null;

  const todayMxn =
    parsedAmount !== null && parsedAmount >= 0 && latestRate !== null
      ? convertUsdToMxn(parsedAmount, latestRate)
      : null;

  const vsToday =
    histRate !== null && latestRate !== null
      ? calculatePercentageChange(histRate, latestRate)
      : null;

  return (
    <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-white dark:bg-[#142820] p-5 sm:p-6 shadow-sm">
      <LiveRateBanner ratesState={latestState} pairLabel="Actual 1 USD =" allowManual={false} />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void lookupDate(selectedDate);
        }}
        className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end mb-5"
      >
        <div className="sm:col-span-5">
          <label htmlFor="hist-date" className="block text-sm font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
            Fecha histórica (desde 1999)
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-[#71827A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="hist-date"
              type="date"
              min="1999-01-04"
              max={todayIso}
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-sm font-bold text-[#152D27] dark:text-[#F0F7F4]"
            />
          </div>
        </div>

        <div className="sm:col-span-4">
          <label htmlFor="hist-amount" className="block text-sm font-semibold text-[#152D27] dark:text-[#E2F0EA] mb-1">
            Monto a convertir (USD)
          </label>
          <input
            id="hist-amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={amountUsd}
            onChange={(e) => setAmountUsd(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#2A4C3E] bg-[#F5FAF7] dark:bg-[#0B1915] font-mono text-sm font-bold text-[#152D27] dark:text-[#F0F7F4]"
          />
        </div>

        <div className="sm:col-span-3">
          <button
            type="submit"
            disabled={loadingHist}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#087F5B] hover:bg-[#066548] text-white transition-colors disabled:opacity-60 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            {loadingHist ? 'Consultando...' : 'Consultar fecha'}
          </button>
        </div>
      </form>

      {histError && (
        <div className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-950/20 p-4 mb-5 flex items-center gap-2.5 text-sm text-amber-800 dark:text-amber-300">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{histError}</span>
        </div>
      )}

      {historical && histRate !== null && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
            <div className="rounded-xl bg-[#087F5B] dark:bg-[#0B2E23] p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F1D58A]">
                Tipo de cambio histórico
              </p>
              <p className="font-mono text-3xl font-bold mt-1.5">
                ${formatRate(histRate, 4)} <span className="text-sm font-normal">MXN</span>
              </p>
              <p className="text-xs text-emerald-100/90 mt-2">
                Fecha hábil oficial: {formatDateEsMx(historical.effectiveDate)}
                {historical.effectiveDate !== historical.requestedDate &&
                  ` (solicitada: ${formatDateEsMx(historical.requestedDate)})`}
              </p>
            </div>

            <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#71827A] dark:text-[#9AB3A8]">
                Valor histórico en MXN
              </p>
              <p className="font-mono text-2xl font-bold text-[#152D27] dark:text-[#F0F7F4] mt-1.5">
                {historicalMxn !== null ? formatMxn(historicalMxn) : '—'}
              </p>
              {todayMxn !== null && (
                <p className="text-xs font-mono text-[#71827A] dark:text-[#9AB3A8] mt-1.5">
                  Hoy equivaldría a: {formatMxn(todayMxn)}
                </p>
              )}
            </div>

            <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#71827A] dark:text-[#9AB3A8]">
                Cambio desde esa fecha hasta hoy
              </p>
              {vsToday ? (
                <>
                  <p className="font-mono text-2xl font-bold text-[#152D27] dark:text-[#F0F7F4] mt-1.5">
                    {formatPercent(vsToday.percentageChange)}
                  </p>
                  <p className="text-xs font-mono text-[#71827A] dark:text-[#9AB3A8] mt-1.5">
                    {vsToday.difference > 0 ? '+' : ''}
                    {formatRate(vsToday.difference, 4)} MXN por dólar
                  </p>
                </>
              ) : (
                <p className="text-sm text-[#71827A] mt-2">—</p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <span className="text-xs text-[#71827A] dark:text-[#9AB3A8]">
              Fuente histórica: {historical.provider}
            </span>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(
                    `Tipo de cambio histórico USD/MXN (${historical.effectiveDate}): 1 USD = ${formatRate(
                      histRate,
                      4
                    )} MXN | ${amountUsd} USD = ${historicalMxn !== null ? formatMxn(historicalMxn) : '—'}`
                  );
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                } catch {
                  setCopied(false);
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#E0EBE4] dark:border-[#244438] text-[#152D27] dark:text-[#E2F0EA] hover:border-[#087F5B] cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copiado' : 'Copiar dato histórico'}
            </button>
          </div>

          {contextSeries && contextSeries.points.length > 1 && (
            <div className="pt-4 border-t border-[#E0EBE4] dark:border-[#1F3A30]">
              <p className="text-xs font-bold uppercase tracking-wider text-[#71827A] dark:text-[#9AB3A8] mb-3">
                Tendencia 30 días previos al {formatDateEsMx(historical.effectiveDate)}
              </p>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={contextSeries.points}>
                    <defs>
                      <linearGradient id="histWindowFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D6A84F" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#D6A84F" stopOpacity={0} />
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
                      stroke="#D6A84F"
                      strokeWidth={2.5}
                      fill="url(#histWindowFill)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

/* ============================================================================
 * 11. USD MXN RATE COMPARISON TOOL (/finance/usd-mxn-rate-comparison)
 * ============================================================================ */
export function UsdMxnRateComparisonTool() {
  const [windowDays, setWindowDays] = useState<35 | 65 | 95>(35);
  const seriesState = useHistoricalSeries(windowDays, 'USD', 'MXN');

  const summary = useMemo(
    () => (seriesState.series ? computePeriodComparison(seriesState.series.points) : null),
    [seriesState.series]
  );

  const cards = [summary?.daily, summary?.weekly, summary?.monthly].filter(
    (item): item is NonNullable<typeof item> => item !== null && item !== undefined
  );

  return (
    <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-white dark:bg-[#142820] p-5 sm:p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#087F5B] dark:text-[#10A37F]">
            Serie histórica oficial USD/MXN
          </p>
          <p className="text-xs text-[#71827A] dark:text-[#9AB3A8] mt-0.5">
            {seriesState.series
              ? `Fuente: ${seriesState.series.provider} · Último cierre hábil: ${formatDateEsMx(
                  seriesState.series.points[seriesState.series.points.length - 1].date
                )}`
              : seriesState.loading
              ? 'Cargando serie histórica...'
              : 'Sin datos históricos disponibles'}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {[
            { days: 35 as const, label: '30 Días' },
            { days: 65 as const, label: '60 Días' },
            { days: 95 as const, label: '90 Días' },
          ].map((opt) => (
            <button
              key={opt.days}
              type="button"
              onClick={() => setWindowDays(opt.days)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                windowDays === opt.days
                  ? 'border-[#087F5B] bg-[#087F5B] text-white'
                  : 'border-[#E0EBE4] dark:border-[#244438] bg-[#F5FAF7] dark:bg-[#0F201A] text-[#152D27] dark:text-[#D5E6DF]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {seriesState.error && (
        <div className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-950/20 p-4 mb-5 flex items-center justify-between gap-3">
          <p className="text-sm text-amber-800 dark:text-amber-300">{seriesState.error}</p>
          <button
            type="button"
            onClick={seriesState.retry}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-700 text-white cursor-pointer"
          >
            Reintentar
          </button>
        </div>
      )}

      {summary && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
            {cards.map((stat) => {
              const isUp = stat.difference >= 0;
              return (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-[#F5FAF7] dark:bg-[#0F201A] p-4"
                >
                  <p className="text-xs font-semibold text-[#71827A] dark:text-[#9AB3A8]">
                    {stat.label}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    {isUp ? (
                      <TrendingUp className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    ) : (
                      <TrendingDown className="w-5 h-5 text-[#087F5B] dark:text-[#10A37F]" />
                    )}
                    <span className="font-mono text-2xl font-bold text-[#152D27] dark:text-[#F0F7F4]">
                      {formatPercent(stat.percentageChange)}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-[#152D27] dark:text-[#D5E6DF] mt-1.5">
                    {isUp ? '+' : ''}
                    {formatRate(stat.difference, 4)} MXN
                  </p>
                  <p className="text-[11px] font-mono text-[#71827A] dark:text-[#9AB3A8] mt-1">
                    {formatDateEsMx(stat.referenceDate)}: ${formatRate(stat.referenceRate, 4)} →{' '}
                    ${formatRate(stat.latestRate, 4)}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] p-3.5 text-center">
              <p className="text-[11px] font-semibold text-[#71827A] dark:text-[#9AB3A8]">Máximo del periodo</p>
              <p className="font-mono text-base sm:text-lg font-bold text-[#152D27] dark:text-[#F0F7F4] mt-1">
                ${formatRate(summary.high.rate, 4)}
              </p>
              <p className="text-[11px] text-[#71827A]">{formatDateEsMx(summary.high.date)}</p>
            </div>
            <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] p-3.5 text-center">
              <p className="text-[11px] font-semibold text-[#71827A] dark:text-[#9AB3A8]">Promedio del periodo</p>
              <p className="font-mono text-base sm:text-lg font-bold text-[#087F5B] dark:text-[#10A37F] mt-1">
                ${formatRate(summary.average, 4)}
              </p>
              <p className="text-[11px] text-[#71827A]">{seriesState.series?.points.length} días hábiles</p>
            </div>
            <div className="rounded-xl border border-[#E0EBE4] dark:border-[#1F3A30] p-3.5 text-center">
              <p className="text-[11px] font-semibold text-[#71827A] dark:text-[#9AB3A8]">Mínimo del periodo</p>
              <p className="font-mono text-base sm:text-lg font-bold text-[#152D27] dark:text-[#F0F7F4] mt-1">
                ${formatRate(summary.low.rate, 4)}
              </p>
              <p className="text-[11px] text-[#71827A]">{formatDateEsMx(summary.low.date)}</p>
            </div>
          </div>

          {seriesState.series && (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={seriesState.series.points}>
                  <defs>
                    <linearGradient id="usdMxnCompFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#087F5B" stopOpacity={0.3} />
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
                    fill="url(#usdMxnCompFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </>
      )}
    </div>
  );
}
