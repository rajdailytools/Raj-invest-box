import { CurrencyCode, HistoricalPoint } from '../services/exchangeRateApi';

export function isValidPositive(value: number): boolean {
  return typeof value === 'number' && Number.isFinite(value) && value > 0;
}

export function isValidNonNegative(value: number): boolean {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

export function parseNumericInput(raw: string): number | null {
  const cleaned = raw.replace(/,/g, '').trim();
  if (cleaned === '') return null;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
}

export function formatMxn(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatUsd(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatCurrencyByCode(value: number, code: CurrencyCode, decimals = 2): string {
  if (!Number.isFinite(value)) return '—';
  const locale = code === 'MXN' ? 'es-MX' : 'en-US';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: code,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatRate(value: number, decimals = 4): string {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('es-MX', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatPercent(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '—';
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(decimals)}%`;
}

/** 1. USD to MXN conversion: MXN = USD * rate */
export function convertUsdToMxn(usdAmount: number, usdToMxnRate: number): number | null {
  if (!isValidNonNegative(usdAmount) || !isValidPositive(usdToMxnRate)) return null;
  return usdAmount * usdToMxnRate;
}

/** 2. MXN to USD conversion: USD = MXN / rate */
export function convertMxnToUsd(mxnAmount: number, usdToMxnRate: number): number | null {
  if (!isValidNonNegative(mxnAmount) || !isValidPositive(usdToMxnRate)) return null;
  return mxnAmount / usdToMxnRate;
}

/** 4. Dollar Exchange Fee Calculator */
export interface ExchangeFeeResult {
  marketValueMxn: number;
  grossAtOfferedMxn: number;
  spreadCostMxn: number;
  fixedFeeMxn: number;
  percentFeeMxn: number;
  totalFeesMxn: number;
  totalFeesUsd: number;
  netReceivedMxn: number;
  effectiveRate: number;
  totalCostPercent: number;
}

export function calculateExchangeFee(
  amountUsd: number,
  marketRate: number,
  offeredRate: number,
  fixedFeeUsd: number,
  percentFee: number
): ExchangeFeeResult | null {
  if (
    !isValidPositive(amountUsd) ||
    !isValidPositive(marketRate) ||
    !isValidPositive(offeredRate) ||
    !isValidNonNegative(fixedFeeUsd) ||
    !isValidNonNegative(percentFee)
  ) {
    return null;
  }

  const marketValueMxn = amountUsd * marketRate;
  const grossAtOfferedMxn = amountUsd * offeredRate;
  const spreadCostMxn = (marketRate - offeredRate) * amountUsd;
  const fixedFeeMxn = fixedFeeUsd * offeredRate;
  const percentFeeMxn = grossAtOfferedMxn * (percentFee / 100);
  const netReceivedMxn = Math.max(0, grossAtOfferedMxn - fixedFeeMxn - percentFeeMxn);
  const totalFeesMxn = marketValueMxn - netReceivedMxn;
  const totalFeesUsd = totalFeesMxn / marketRate;
  const effectiveRate = netReceivedMxn / amountUsd;
  const totalCostPercent = marketValueMxn > 0 ? (totalFeesMxn / marketValueMxn) * 100 : 0;

  return {
    marketValueMxn,
    grossAtOfferedMxn,
    spreadCostMxn,
    fixedFeeMxn,
    percentFeeMxn,
    totalFeesMxn,
    totalFeesUsd,
    netReceivedMxn,
    effectiveRate,
    totalCostPercent,
  };
}

/** 5. USD MXN Profit Calculator */
export interface UsdMxnProfitResult {
  buyCostMxn: number;
  sellProceedsMxn: number;
  grossProfitMxn: number;
  netProfitMxn: number;
  roiPercent: number;
  breakEvenSellRate: number;
}

export function calculateUsdMxnProfit(
  amountUsd: number,
  buyRate: number,
  sellRate: number,
  commissionMxn = 0
): UsdMxnProfitResult | null {
  if (
    !isValidPositive(amountUsd) ||
    !isValidPositive(buyRate) ||
    !isValidPositive(sellRate) ||
    !isValidNonNegative(commissionMxn)
  ) {
    return null;
  }

  const buyCostMxn = amountUsd * buyRate;
  const sellProceedsMxn = amountUsd * sellRate;
  const grossProfitMxn = sellProceedsMxn - buyCostMxn;
  const netProfitMxn = grossProfitMxn - commissionMxn;
  const totalOutlay = buyCostMxn + commissionMxn;
  const roiPercent = totalOutlay > 0 ? (netProfitMxn / totalOutlay) * 100 : 0;
  const breakEvenSellRate = (buyCostMxn + commissionMxn) / amountUsd;

  return {
    buyCostMxn,
    sellProceedsMxn,
    grossProfitMxn,
    netProfitMxn,
    roiPercent,
    breakEvenSellRate,
  };
}

/** 6. Percentage Change Calculator */
export interface PercentageChangeResult {
  difference: number;
  percentageChange: number;
  direction: 'up' | 'down' | 'unchanged';
}

export function calculatePercentageChange(
  initialRate: number,
  finalRate: number
): PercentageChangeResult | null {
  if (!isValidPositive(initialRate) || !isValidPositive(finalRate)) return null;
  const difference = finalRate - initialRate;
  const percentageChange = (difference / initialRate) * 100;
  const direction =
    Math.abs(difference) < 1e-9 ? 'unchanged' : difference > 0 ? 'up' : 'down';
  return { difference, percentageChange, direction };
}

/** 7. Money Transfer Calculator (US to Mexico) */
export interface MoneyTransferResult {
  totalPaidUsd: number;
  transferFeeTotalUsd: number;
  recipientReceivesMxn: number;
  midMarketBenchmarkMxn: number;
  hiddenMarkupMxn: number;
  totalCostMxn: number;
  totalCostPercent: number;
  effectiveRatePerTotalUsd: number;
}

export function calculateMoneyTransfer(
  sendAmountUsd: number,
  marketRate: number,
  providerRate: number,
  fixedFeeUsd: number,
  percentFee: number,
  feeIncludedInSendAmount = false
): MoneyTransferResult | null {
  if (
    !isValidPositive(sendAmountUsd) ||
    !isValidPositive(marketRate) ||
    !isValidPositive(providerRate) ||
    !isValidNonNegative(fixedFeeUsd) ||
    !isValidNonNegative(percentFee)
  ) {
    return null;
  }

  const percentFeeUsd = sendAmountUsd * (percentFee / 100);
  const transferFeeTotalUsd = fixedFeeUsd + percentFeeUsd;

  const amountConvertedUsd = feeIncludedInSendAmount
    ? Math.max(0, sendAmountUsd - transferFeeTotalUsd)
    : sendAmountUsd;
  const totalPaidUsd = feeIncludedInSendAmount
    ? sendAmountUsd
    : sendAmountUsd + transferFeeTotalUsd;

  const recipientReceivesMxn = amountConvertedUsd * providerRate;
  const midMarketBenchmarkMxn = totalPaidUsd * marketRate;
  const hiddenMarkupMxn = (marketRate - providerRate) * amountConvertedUsd;
  const totalCostMxn = Math.max(0, midMarketBenchmarkMxn - recipientReceivesMxn);
  const totalCostPercent =
    midMarketBenchmarkMxn > 0 ? (totalCostMxn / midMarketBenchmarkMxn) * 100 : 0;
  const effectiveRatePerTotalUsd = totalPaidUsd > 0 ? recipientReceivesMxn / totalPaidUsd : 0;

  return {
    totalPaidUsd,
    transferFeeTotalUsd,
    recipientReceivesMxn,
    midMarketBenchmarkMxn,
    hiddenMarkupMxn,
    totalCostMxn,
    totalCostPercent,
    effectiveRatePerTotalUsd,
  };
}

/** 8. Bank Quote Comparison (User-Entered Verified Quotes) */
export interface BankQuoteInput {
  id: string;
  bankName: string;
  buyRate: number | null;
  sellRate: number | null;
}

export interface BankQuoteAnalysis {
  id: string;
  bankName: string;
  buyRate: number | null;
  sellRate: number | null;
  spreadMxn: number | null;
  spreadPercent: number | null;
  sellUsdReceiveMxn: number | null;
  buyUsdCostMxn: number | null;
  diffFromMarketBuyPct: number | null;
  diffFromMarketSellPct: number | null;
}

export interface BankComparisonSummary {
  rows: BankQuoteAnalysis[];
  bestBuyId: string | null; // Highest buy rate (best when selling USD for MXN)
  bestSellId: string | null; // Lowest sell rate (best when buying USD with MXN)
  lowestSpreadId: string | null;
}

export function compareBankQuotes(
  amountUsd: number,
  marketRate: number | null,
  quotes: BankQuoteInput[]
): BankComparisonSummary {
  const validAmount = isValidPositive(amountUsd) ? amountUsd : 0;
  const rows: BankQuoteAnalysis[] = quotes.map((q) => {
    const validBuy = q.buyRate !== null && isValidPositive(q.buyRate) ? q.buyRate : null;
    const validSell = q.sellRate !== null && isValidPositive(q.sellRate) ? q.sellRate : null;
    const spreadMxn = validBuy !== null && validSell !== null ? validSell - validBuy : null;
    const spreadPercent =
      spreadMxn !== null && validBuy !== null && validBuy > 0 ? (spreadMxn / validBuy) * 100 : null;
    const sellUsdReceiveMxn = validBuy !== null && validAmount > 0 ? validAmount * validBuy : null;
    const buyUsdCostMxn = validSell !== null && validAmount > 0 ? validAmount * validSell : null;
    const diffFromMarketBuyPct =
      validBuy !== null && marketRate && isValidPositive(marketRate)
        ? ((validBuy - marketRate) / marketRate) * 100
        : null;
    const diffFromMarketSellPct =
      validSell !== null && marketRate && isValidPositive(marketRate)
        ? ((validSell - marketRate) / marketRate) * 100
        : null;

    return {
      id: q.id,
      bankName: q.bankName,
      buyRate: validBuy,
      sellRate: validSell,
      spreadMxn,
      spreadPercent,
      sellUsdReceiveMxn,
      buyUsdCostMxn,
      diffFromMarketBuyPct,
      diffFromMarketSellPct,
    };
  });

  let bestBuyId: string | null = null;
  let bestBuyVal = -Infinity;
  let bestSellId: string | null = null;
  let bestSellVal = Infinity;
  let lowestSpreadId: string | null = null;
  let lowestSpreadVal = Infinity;

  for (const r of rows) {
    if (r.buyRate !== null && r.buyRate > bestBuyVal) {
      bestBuyVal = r.buyRate;
      bestBuyId = r.id;
    }
    if (r.sellRate !== null && r.sellRate < bestSellVal) {
      bestSellVal = r.sellRate;
      bestSellId = r.id;
    }
    if (r.spreadMxn !== null && r.spreadMxn >= 0 && r.spreadMxn < lowestSpreadVal) {
      lowestSpreadVal = r.spreadMxn;
      lowestSpreadId = r.id;
    }
  }

  return { rows, bestBuyId, bestSellId, lowestSpreadId };
}

/** 10 & 12. Multi-Currency Cross-Rate Conversion (USD-based rates map) */
export function convertMultiCurrency(
  amount: number,
  fromCurrency: CurrencyCode,
  ratesFromUsd: Record<CurrencyCode, number>
): Record<CurrencyCode, number> | null {
  if (!isValidNonNegative(amount)) return null;
  const fromRate = ratesFromUsd[fromCurrency];
  if (!isValidPositive(fromRate)) return null;

  const amountInUsd = fromCurrency === 'USD' ? amount : amount / fromRate;
  const output = {} as Record<CurrencyCode, number>;
  (Object.keys(ratesFromUsd) as CurrencyCode[]).forEach((code) => {
    const targetRate = ratesFromUsd[code];
    output[code] = code === 'USD' ? amountInUsd : amountInUsd * targetRate;
  });
  return output;
}

/** 13. Custom Currency Exchange Calculator */
export interface CustomExchangeResult {
  grossTarget: number;
  feeInSource: number;
  feeInTarget: number;
  netTarget: number;
  effectiveRate: number;
}

export function calculateCustomExchange(
  sourceAmount: number,
  exchangeRate: number,
  fixedFeeSource: number,
  percentFee: number
): CustomExchangeResult | null {
  if (
    !isValidPositive(sourceAmount) ||
    !isValidPositive(exchangeRate) ||
    !isValidNonNegative(fixedFeeSource) ||
    !isValidNonNegative(percentFee)
  ) {
    return null;
  }

  const feeInSource = fixedFeeSource + sourceAmount * (percentFee / 100);
  const netSource = Math.max(0, sourceAmount - feeInSource);
  const grossTarget = sourceAmount * exchangeRate;
  const netTarget = netSource * exchangeRate;
  const feeInTarget = grossTarget - netTarget;
  const effectiveRate = netTarget / sourceAmount;

  return {
    grossTarget,
    feeInSource,
    feeInTarget,
    netTarget,
    effectiveRate,
  };
}

/** 14. USD to MXN Conversion Table Generator */
export interface ConversionTableRow {
  usd: number;
  mxn: number;
}

export const MAX_CONVERSION_TABLE_ROWS = 200;

export function generateConversionTable(
  startUsd: number,
  endUsd: number,
  stepUsd: number,
  rate: number,
  maxRows = MAX_CONVERSION_TABLE_ROWS
): { rows: ConversionTableRow[]; truncated: boolean; error: string | null } {
  if (!isValidPositive(rate)) {
    return { rows: [], truncated: false, error: 'Ingresa un tipo de cambio válido mayor a cero.' };
  }
  if (!isValidNonNegative(startUsd) || !isValidPositive(endUsd) || !isValidPositive(stepUsd)) {
    return { rows: [], truncated: false, error: 'Los valores de inicio, fin e incremento deben ser positivos.' };
  }
  if (endUsd < startUsd) {
    return { rows: [], truncated: false, error: 'El monto final debe ser mayor o igual al monto inicial.' };
  }

  const rows: ConversionTableRow[] = [];
  let truncated = false;
  let index = 0;

  while (true) {
    const current = Number((startUsd + index * stepUsd).toFixed(6));
    if (current > endUsd + 1e-9) {
      break;
    }
    if (rows.length >= maxRows) {
      truncated = true;
      break;
    }
    rows.push({
      usd: current,
      mxn: current * rate,
    });
    index += 1;
  }

  return { rows, truncated, error: null };
}

export function conversionTableToCsv(rows: ConversionTableRow[], rate: number): string {
  const header = 'USD,MXN,Tipo de Cambio (USD/MXN)';
  const lines = rows.map(
    (r) => `${r.usd.toFixed(2)},${r.mxn.toFixed(2)},${rate.toFixed(4)}`
  );
  return [header, ...lines].join('\n');
}

export function conversionTableToText(rows: ConversionTableRow[], rate: number): string {
  const header = `USD\tMXN\t(1 USD = ${rate.toFixed(4)} MXN)`;
  const lines = rows.map((r) => `$${r.usd.toFixed(2)}\t$${r.mxn.toFixed(2)} MXN`);
  return [header, ...lines].join('\n');
}

/** 15. Dollar Rate Difference Calculator */
export interface RateDifferenceImpact {
  usdAmount: number;
  mxnAtRateA: number;
  mxnAtRateB: number;
  differenceMxn: number;
}

export interface RateDifferenceResult {
  rateA: number;
  rateB: number;
  difference: number;
  percentageChange: number;
  impacts: RateDifferenceImpact[];
}

export const IMPACT_AMOUNTS_USD = [100, 500, 1000, 10000] as const;

export function calculateRateDifference(
  rateA: number,
  rateB: number
): RateDifferenceResult | null {
  if (!isValidPositive(rateA) || !isValidPositive(rateB)) return null;
  const difference = rateB - rateA;
  const percentageChange = (difference / rateA) * 100;
  const impacts: RateDifferenceImpact[] = IMPACT_AMOUNTS_USD.map((usdAmount) => {
    const mxnAtRateA = usdAmount * rateA;
    const mxnAtRateB = usdAmount * rateB;
    return {
      usdAmount,
      mxnAtRateA,
      mxnAtRateB,
      differenceMxn: mxnAtRateB - mxnAtRateA,
    };
  });

  return {
    rateA,
    rateB,
    difference,
    percentageChange,
    impacts,
  };
}

/** Period Comparison Stats (Daily, Weekly, Monthly) from Real Historical Series */
export interface PeriodComparisonStat {
  label: string;
  referenceDate: string;
  referenceRate: number;
  latestDate: string;
  latestRate: number;
  difference: number;
  percentageChange: number;
}

export interface SeriesComparisonSummary {
  latest: HistoricalPoint;
  daily: PeriodComparisonStat | null;
  weekly: PeriodComparisonStat | null;
  monthly: PeriodComparisonStat | null;
  high: HistoricalPoint;
  low: HistoricalPoint;
  average: number;
}

function findPointDaysBefore(points: HistoricalPoint[], targetDaysAgo: number): HistoricalPoint | null {
  if (points.length < 2) return null;
  const latest = points[points.length - 1];
  const latestMs = Date.parse(`${latest.date}T00:00:00Z`);
  const targetMs = latestMs - targetDaysAgo * 24 * 60 * 60 * 1000;

  let candidate: HistoricalPoint | null = null;
  for (let i = points.length - 2; i >= 0; i--) {
    const pMs = Date.parse(`${points[i].date}T00:00:00Z`);
    if (pMs <= targetMs) {
      candidate = points[i];
      break;
    }
  }
  return candidate || points[0];
}

export function computePeriodComparison(points: HistoricalPoint[]): SeriesComparisonSummary | null {
  if (!points || points.length === 0) return null;
  const sorted = [...points].sort((a, b) => a.date.localeCompare(b.date));
  const latest = sorted[sorted.length - 1];

  const makeStat = (label: string, ref: HistoricalPoint | null): PeriodComparisonStat | null => {
    if (!ref || ref.date === latest.date) return null;
    const difference = latest.rate - ref.rate;
    const percentageChange = (difference / ref.rate) * 100;
    return {
      label,
      referenceDate: ref.date,
      referenceRate: ref.rate,
      latestDate: latest.date,
      latestRate: latest.rate,
      difference,
      percentageChange,
    };
  };

  const prevBusinessDay = sorted.length >= 2 ? sorted[sorted.length - 2] : null;
  const weekPoint = findPointDaysBefore(sorted, 7);
  const monthPoint = findPointDaysBefore(sorted, 30);

  let high = sorted[0];
  let low = sorted[0];
  let sum = 0;
  for (const p of sorted) {
    if (p.rate > high.rate) high = p;
    if (p.rate < low.rate) low = p;
    sum += p.rate;
  }

  return {
    latest,
    daily: makeStat('Cambio diario (día hábil anterior)', prevBusinessDay),
    weekly: makeStat('Cambio semanal (~7 días)', weekPoint),
    monthly: makeStat('Cambio mensual (~30 días)', monthPoint),
    high,
    low,
    average: sum / sorted.length,
  };
}
