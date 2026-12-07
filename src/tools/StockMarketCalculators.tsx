import React, { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import {
  calculateCAGR,
  calculateDividendYield,
  calculateRiskReward,
  calculateStockAverage,
  calculateStockPnL,
  StockTranche,
} from '../utils/calculators';
import {
  CurrencyCode,
  downloadCSV,
  formatCurrency,
  formatNumber,
  formatPercent,
  getCurrencyConfig,
} from '../utils/currency';
import {
  AssumptionsNote,
  CurrencySelect,
  FormActionButtons,
  GrowthAreaChart,
  NumericField,
  ResultStat,
  ResultUtilityBar,
  SimpleBarChart,
} from './CalculatorUI';

/* 6. STOCK AVERAGE CALCULATOR */
const DEFAULT_TRANCHES: StockTranche[] = [
  { id: 't-1', quantity: 100, price: 50 },
  { id: 't-2', quantity: 150, price: 40 },
];

export function StockAverageCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [tranches, setTranches] = useState<StockTranche[]>(DEFAULT_TRANCHES);
  const [currentPrice, setCurrentPrice] = useState<number>(46);

  const sym = getCurrencyConfig(currency).symbol;
  const result = useMemo(
    () => calculateStockAverage(tranches, currentPrice > 0 ? currentPrice : undefined),
    [tranches, currentPrice]
  );

  const updateTranche = (id: string, patch: Partial<StockTranche>) => {
    setTranches((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  };

  const addTranche = () => {
    setTranches((prev) => [...prev, { id: `t-${Date.now()}`, quantity: 50, price: 42 }]);
  };

  const removeTranche = (id: string) => {
    if (tranches.length <= 1) return;
    setTranches((prev) => prev.filter((t) => t.id !== id));
  };

  const handleReset = () => {
    setTranches(DEFAULT_TRANCHES);
    setCurrentPrice(46);
  };

  const chartData = useMemo(
    () =>
      tranches.map((t, idx) => ({
        name: `Buy ${idx + 1}`,
        BuyPrice: t.price,
        AveragePrice: Math.round(result.averagePrice * 100) / 100,
      })),
    [tranches, result.averagePrice]
  );

  const summaryText = `RajInvestBox Stock Average Calculation\nTotal Shares: ${formatNumber(result.totalQuantity, 4)}\nTotal Invested: ${formatCurrency(result.totalInvested, currency, 2)}\nWeighted Average Price: ${formatCurrency(result.averagePrice, currency, 2)}${result.unrealizedPnL !== null ? `\nUnrealized P&L at ${formatCurrency(currentPrice, currency, 2)}: ${formatCurrency(result.unrealizedPnL, currency, 2)} (${formatPercent(result.unrealizedPnLPct ?? 0)})` : ''}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-4"
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <div className="space-y-3">
          {tranches.map((t, idx) => (
            <div
              key={t.id}
              className="p-3 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#E0EBE4] dark:border-[#213D32] space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#152D27] dark:text-[#ECF6F2]">
                  Purchase Tranche {idx + 1}
                </span>
                {tranches.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeTranche(t.id)}
                    aria-label={`Remove tranche ${idx + 1}`}
                    className="text-[#5A6E66] hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] text-[#5A6E66] dark:text-[#97AFA5] mb-1">
                    Shares (Qty)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={t.quantity}
                    onChange={(e) => updateTranche(t.id, { quantity: Math.max(0, Number(e.target.value)) })}
                    className="w-full h-9 px-2.5 rounded-lg bg-white dark:bg-[#142820] border border-[#DCE8E1] dark:border-[#244337] text-sm font-financial text-[#152D27] dark:text-[#ECF6F2]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[#5A6E66] dark:text-[#97AFA5] mb-1">
                    Buy Price ({sym.trim()})
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={t.price}
                    onChange={(e) => updateTranche(t.id, { price: Math.max(0, Number(e.target.value)) })}
                    className="w-full h-9 px-2.5 rounded-lg bg-white dark:bg-[#142820] border border-[#DCE8E1] dark:border-[#244337] text-sm font-financial text-[#152D27] dark:text-[#ECF6F2]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addTranche}
          className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-xl border border-dashed border-[#087F5B]/50 dark:border-[#10A37F]/60 text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] hover:bg-[#087F5B]/5 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add Purchase Tranche</span>
        </button>

        <NumericField
          id="stock-avg-cmp"
          label="Current Market Price (Optional)"
          value={currentPrice}
          onChange={setCurrentPrice}
          min={0}
          step={0.5}
          showSlider={false}
          prefix={sym}
          helperText="Enter 0 to hide P&L"
        />

        <FormActionButtons onReset={handleReset} />
      </form>

      <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ResultStat
            label="Weighted Average Price"
            value={formatCurrency(result.averagePrice, currency, 2)}
            emphasis="accent"
            sublabel="Per share cost basis"
          />
          <ResultStat
            label="Total Shares Held"
            value={formatNumber(result.totalQuantity, 4)}
            sublabel={`Across ${tranches.length} buy lots`}
          />
          <ResultStat
            label="Total Capital Invested"
            value={formatCurrency(result.totalInvested, currency, 2)}
          />
        </div>

        {result.unrealizedPnL !== null && result.currentValue !== null && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <ResultStat
              label="Current Position Value"
              value={formatCurrency(result.currentValue, currency, 2)}
              sublabel={`At ${formatCurrency(currentPrice, currency, 2)} / share`}
            />
            <ResultStat
              label="Unrealized Profit / Loss"
              value={formatCurrency(result.unrealizedPnL, currency, 2)}
              emphasis={result.unrealizedPnL >= 0 ? 'primary' : 'danger'}
              sublabel={`${formatPercent(result.unrealizedPnLPct ?? 0)} · Breakeven move: ${
                (result.breakevenMovePct ?? 0) > 0
                  ? `+${(result.breakevenMovePct ?? 0).toFixed(2)}% needed`
                  : 'In profit'
              }`}
            />
          </div>
        )}

        <SimpleBarChart
          title="Purchase Lot Prices vs. Weighted Average"
          data={chartData}
          xKey="name"
          currency={currency}
          bars={[
            { key: 'BuyPrice', name: 'Tranche Buy Price', color: '#D6A84F' },
            { key: 'AveragePrice', name: 'Weighted Average', color: '#087F5B' },
          ]}
        />

        <AssumptionsNote
          lines={[
            'Weighted average equals Total Cost ÷ Total Quantity across all purchase entries.',
            'Excludes brokerage commissions, exchange levies, and dividends.',
          ]}
        />

        <div className="mt-5">
          <ResultUtilityBar
            summaryText={summaryText}
            onDownloadCSV={() =>
              downloadCSV(
                'rajinvestbox-stock-average.csv',
                ['Tranche', 'Quantity', 'Buy Price', 'Total Cost'],
                tranches.map((t, i) => [i + 1, t.quantity, t.price, t.quantity * t.price])
              )
            }
          />
        </div>
      </div>
    </div>
  );
}

/* 7. STOCK PROFIT AND LOSS CALCULATOR */
export function StockProfitLossCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [buyPrice, setBuyPrice] = useState(120);
  const [sellPrice, setSellPrice] = useState(138);
  const [quantity, setQuantity] = useState(50);
  const [brokeragePct, setBrokeragePct] = useState(0.1);
  const [flatFee, setFlatFee] = useState(5);
  const [taxPct, setTaxPct] = useState(0.05);

  const sym = getCurrencyConfig(currency).symbol;
  const result = useMemo(
    () => calculateStockPnL(buyPrice, sellPrice, quantity, brokeragePct, flatFee, taxPct),
    [buyPrice, sellPrice, quantity, brokeragePct, flatFee, taxPct]
  );

  const handleReset = () => {
    setBuyPrice(120);
    setSellPrice(138);
    setQuantity(50);
    setBrokeragePct(0.1);
    setFlatFee(5);
    setTaxPct(0.05);
  };

  const chartData = [
    { name: 'Buy Cost', Value: Math.round(result.buyValue * 100) / 100 },
    { name: 'Sell Proceeds', Value: Math.round(result.sellValue * 100) / 100 },
    { name: 'Charges', Value: Math.round(result.totalCharges * 100) / 100 },
    { name: 'Net P&L', Value: Math.round(result.netPnL * 100) / 100 },
  ];

  const summaryText = `RajInvestBox Stock Profit & Loss\nBuy: ${quantity} shares @ ${formatCurrency(buyPrice, currency, 2)} | Sell @ ${formatCurrency(sellPrice, currency, 2)}\nGross P&L: ${formatCurrency(result.grossPnL, currency, 2)}\nTotal Charges: ${formatCurrency(result.totalCharges, currency, 2)}\nNet P&L: ${formatCurrency(result.netPnL, currency, 2)} (${formatPercent(result.roiPercent)})\nBreakeven Sell Price: ${formatCurrency(result.breakevenPrice, currency, 2)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-4"
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumericField
            id="pnl-buy"
            label="Buy Price"
            value={buyPrice}
            onChange={setBuyPrice}
            min={0}
            step={0.5}
            showSlider={false}
            prefix={sym}
          />
          <NumericField
            id="pnl-sell"
            label="Sell Price"
            value={sellPrice}
            onChange={setSellPrice}
            min={0}
            step={0.5}
            showSlider={false}
            prefix={sym}
          />
        </div>

        <NumericField
          id="pnl-qty"
          label="Share Quantity"
          value={quantity}
          onChange={setQuantity}
          min={0}
          step={1}
          sliderMax={1000}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <NumericField
            id="pnl-brok"
            label="Brokerage %"
            value={brokeragePct}
            onChange={setBrokeragePct}
            min={0}
            max={5}
            step={0.01}
            showSlider={false}
            suffix="%"
          />
          <NumericField
            id="pnl-flat"
            label="Flat Fee"
            value={flatFee}
            onChange={setFlatFee}
            min={0}
            step={1}
            showSlider={false}
            prefix={sym}
          />
          <NumericField
            id="pnl-tax"
            label="Tax / Levy %"
            value={taxPct}
            onChange={setTaxPct}
            min={0}
            max={5}
            step={0.01}
            showSlider={false}
            suffix="%"
          />
        </div>

        <FormActionButtons onReset={handleReset} />
      </form>

      <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ResultStat
            label="Net Profit / Loss"
            value={formatCurrency(result.netPnL, currency, 2)}
            emphasis={result.netPnL >= 0 ? 'primary' : 'danger'}
            sublabel={`Return on Investment: ${formatPercent(result.roiPercent)}`}
          />
          <ResultStat
            label="Breakeven Sell Price"
            value={formatCurrency(result.breakevenPrice, currency, 2)}
            emphasis="accent"
            sublabel="Minimum exit to cover fees"
          />
          <ResultStat
            label="Gross Profit / Loss"
            value={formatCurrency(result.grossPnL, currency, 2)}
            sublabel={`Buy ${formatCurrency(result.buyValue, currency, 2)} → Sell ${formatCurrency(result.sellValue, currency, 2)}`}
          />
          <ResultStat
            label="Total Brokerage & Levies"
            value={formatCurrency(result.totalCharges, currency, 2)}
            sublabel="Round-trip transaction cost"
          />
        </div>

        <SimpleBarChart
          title="Trade Economics Breakdown"
          data={chartData}
          xKey="name"
          currency={currency}
          bars={[{ key: 'Value', name: 'Amount', color: '#087F5B' }]}
        />

        <AssumptionsNote
          lines={[
            `Brokerage (${brokeragePct}%) applied on combined buy + sell turnover, plus flat fee (${formatCurrency(flatFee, currency, 2)}).`,
            `Transaction tax/levy (${taxPct}%) applied on sell turnover; income/capital gains taxes excluded.`,
          ]}
        />

        <div className="mt-5">
          <ResultUtilityBar
            summaryText={summaryText}
            onDownloadCSV={() =>
              downloadCSV(
                'rajinvestbox-stock-pnl.csv',
                ['Metric', 'Value'],
                [
                  ['Buy Value', result.buyValue.toFixed(2)],
                  ['Sell Value', result.sellValue.toFixed(2)],
                  ['Gross P&L', result.grossPnL.toFixed(2)],
                  ['Total Charges', result.totalCharges.toFixed(2)],
                  ['Net P&L', result.netPnL.toFixed(2)],
                  ['ROI %', result.roiPercent.toFixed(2)],
                  ['Breakeven Price', result.breakevenPrice.toFixed(2)],
                ]
              )
            }
          />
        </div>
      </div>
    </div>
  );
}

/* 8. DIVIDEND YIELD CALCULATOR */
export function DividendYieldCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [annualDividend, setAnnualDividend] = useState(3.2);
  const [sharePrice, setSharePrice] = useState(80);
  const [sharesOwned, setSharesOwned] = useState(250);
  const [dividendGrowth, setDividendGrowth] = useState(6);

  const sym = getCurrencyConfig(currency).symbol;
  const result = useMemo(
    () => calculateDividendYield(annualDividend, sharePrice, sharesOwned, dividendGrowth),
    [annualDividend, sharePrice, sharesOwned, dividendGrowth]
  );

  const handleReset = () => {
    setAnnualDividend(3.2);
    setSharePrice(80);
    setSharesOwned(250);
    setDividendGrowth(6);
  };

  const summaryText = `RajInvestBox Dividend Yield Estimate\nShare Price: ${formatCurrency(sharePrice, currency, 2)} | Annual Dividend/Share: ${formatCurrency(annualDividend, currency, 2)}\nDividend Yield: ${formatPercent(result.dividendYieldPct)}\nAnnual Income (${sharesOwned} shares): ${formatCurrency(result.annualDividendIncome, currency, 2)}\n10-Year Cumulative Dividends (@ ${dividendGrowth}% growth): ${formatCurrency(result.tenYearTotalDividends, currency, 2)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-5"
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <NumericField
          id="div-per-share"
          label="Annual Dividend per Share"
          value={annualDividend}
          onChange={setAnnualDividend}
          min={0}
          step={0.1}
          showSlider={false}
          prefix={sym}
          helperText="Quarterly payout × 4"
        />

        <NumericField
          id="div-price"
          label="Current Share Price"
          value={sharePrice}
          onChange={setSharePrice}
          min={0.01}
          step={1}
          showSlider={false}
          prefix={sym}
          error={sharePrice <= 0 ? 'Share price must be greater than zero.' : undefined}
        />

        <NumericField
          id="div-shares"
          label="Number of Shares Owned"
          value={sharesOwned}
          onChange={setSharesOwned}
          min={0}
          step={10}
          sliderMax={5000}
        />

        <NumericField
          id="div-growth"
          label="Expected Annual Dividend Growth"
          value={dividendGrowth}
          onChange={setDividendGrowth}
          min={0}
          max={25}
          step={0.5}
          sliderMax={20}
          suffix="%"
        />

        <FormActionButtons onReset={handleReset} />
      </form>

      <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ResultStat
            label="Current Dividend Yield"
            value={formatPercent(result.dividendYieldPct)}
            emphasis="primary"
            sublabel={`Year-10 Yield on Cost: ${formatPercent(result.year10YieldOnCost)}`}
          />
          <ResultStat
            label="Year-1 Annual Dividend Income"
            value={formatCurrency(result.annualDividendIncome, currency, 2)}
            emphasis="accent"
            sublabel={`Monthly equivalent: ${formatCurrency(result.monthlyEquivalent, currency, 2)}`}
          />
          <ResultStat
            label="Position Market Value"
            value={formatCurrency(sharePrice * sharesOwned, currency, 2)}
            sublabel={`${sharesOwned} shares @ ${formatCurrency(sharePrice, currency, 2)}`}
          />
          <ResultStat
            label="Illustrative 10-Year Total Dividends"
            value={formatCurrency(result.tenYearTotalDividends, currency, 2)}
            sublabel={`At ${dividendGrowth}% hypothetical annual growth`}
          />
        </div>

        <SimpleBarChart
          title="10-Year Illustrative Annual Dividend Income"
          data={result.yearlyProjection}
          xKey="year"
          currency={currency}
          bars={[{ key: 'annualDividend', name: 'Annual Dividend Income', color: '#087F5B' }]}
        />

        <AssumptionsNote
          lines={[
            'Dividend Yield = (Annual Dividend per Share ÷ Share Price) × 100.',
            '10-year projection models cash dividends without reinvestment (DRIP) and before dividend withholding taxes.',
            'Corporate dividends are discretionary and are not guaranteed.',
          ]}
        />

        <div className="mt-5">
          <ResultUtilityBar
            summaryText={summaryText}
            onDownloadCSV={() =>
              downloadCSV(
                'rajinvestbox-dividend-projection.csv',
                ['Year', 'Annual Dividend Income', 'Yield on Cost (%)'],
                result.yearlyProjection.map((r) => [r.year, r.annualDividend, r.yieldOnCost])
              )
            }
          />
        </div>
      </div>
    </div>
  );
}

/* 9. CAGR CALCULATOR */
export function CAGRCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [startVal, setStartVal] = useState(10000);
  const [endVal, setEndVal] = useState(19254);
  const [years, setYears] = useState(5);

  const sym = getCurrencyConfig(currency).symbol;
  const result = useMemo(() => calculateCAGR(startVal, endVal, years), [startVal, endVal, years]);

  const handleReset = () => {
    setStartVal(10000);
    setEndVal(19254);
    setYears(5);
  };

  const summaryText = `RajInvestBox CAGR Calculation\nBeginning Value: ${formatCurrency(startVal, currency, 2)}\nEnding Value: ${formatCurrency(endVal, currency, 2)}\nDuration: ${years} years\nCAGR: ${formatPercent(result.cagrPercent)}\nAbsolute Return: ${formatPercent(result.absoluteReturnPct)} (${result.growthMultiple.toFixed(2)}×)`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-5"
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <NumericField
          id="cagr-start"
          label="Beginning Value"
          value={startVal}
          onChange={setStartVal}
          min={1}
          step={1000}
          sliderMax={1000000}
          sliderStep={1000}
          prefix={sym}
          error={startVal <= 0 ? 'Beginning value must be greater than zero.' : undefined}
        />

        <NumericField
          id="cagr-end"
          label="Ending Value"
          value={endVal}
          onChange={setEndVal}
          min={0}
          step={1000}
          sliderMax={2500000}
          sliderStep={1000}
          prefix={sym}
        />

        <NumericField
          id="cagr-years"
          label="Holding Period (Years)"
          value={years}
          onChange={setYears}
          min={0.25}
          max={50}
          step={0.25}
          sliderMax={30}
          sliderStep={0.5}
          suffix="Yrs"
          helperText="Decimals supported (e.g., 3.5)"
        />

        <FormActionButtons onReset={handleReset} />
      </form>

      <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ResultStat
            label="Annualized CAGR"
            value={formatPercent(result.cagrPercent)}
            emphasis={result.cagrPercent >= 0 ? 'primary' : 'danger'}
            sublabel={`Over ${years} years`}
          />
          <ResultStat
            label="Absolute Gain / Loss"
            value={formatCurrency(result.absoluteGain, currency, 2)}
            emphasis={result.absoluteGain >= 0 ? 'accent' : 'danger'}
            sublabel={`${formatPercent(result.absoluteReturnPct)} total change`}
          />
          <ResultStat
            label="Growth Multiple"
            value={`${result.growthMultiple.toFixed(2)}×`}
            sublabel="Ending ÷ Beginning value"
          />
        </div>

        <GrowthAreaChart
          title="Smoothed CAGR Trajectory vs. Starting Capital"
          data={result.yearlyTrajectory}
          xKey="label"
          currency={currency}
          series={[
            { key: 'totalValue', name: 'Smoothed CAGR Value', color: '#087F5B' },
            { key: 'invested', name: 'Beginning Value', color: '#D6A84F' },
          ]}
        />

        <AssumptionsNote
          lines={[
            'CAGR = (Ending Value ÷ Beginning Value)^(1 ÷ Years) − 1.',
            'Shows equivalent smooth annual compounding rate; does not reflect interim price volatility.',
          ]}
        />

        <div className="mt-5">
          <ResultUtilityBar
            summaryText={summaryText}
            onDownloadCSV={() =>
              downloadCSV(
                'rajinvestbox-cagr-trajectory.csv',
                ['Point', 'Beginning Value', 'Smoothed Value'],
                result.yearlyTrajectory.map((r) => [r.label, r.invested, r.totalValue])
              )
            }
          />
        </div>
      </div>
    </div>
  );
}

/* 10. RISK-REWARD CALCULATOR */
export function RiskRewardCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [direction, setDirection] = useState<'long' | 'short'>('long');
  const [entry, setEntry] = useState(100);
  const [stopLoss, setStopLoss] = useState(95);
  const [target, setTarget] = useState(115);
  const [capital, setCapital] = useState(25000);
  const [riskPct, setRiskPct] = useState(1);

  const sym = getCurrencyConfig(currency).symbol;
  const result = useMemo(
    () => calculateRiskReward(direction, entry, stopLoss, target, capital, riskPct),
    [direction, entry, stopLoss, target, capital, riskPct]
  );

  const handleDirectionChange = (next: 'long' | 'short') => {
    setDirection(next);
    if (next === 'short' && stopLoss < entry && target > entry) {
      setStopLoss(entry + 5);
      setTarget(entry - 15);
    } else if (next === 'long' && stopLoss > entry && target < entry) {
      setStopLoss(entry - 5);
      setTarget(entry + 15);
    }
  };

  const handleReset = () => {
    setDirection('long');
    setEntry(100);
    setStopLoss(95);
    setTarget(115);
    setCapital(25000);
    setRiskPct(1);
  };

  const chartData = [
    { name: 'Max Risk', Value: Math.round(result.potentialLoss * 100) / 100 },
    { name: 'Target Reward', Value: Math.round(result.potentialProfit * 100) / 100 },
  ];

  const summaryText = `RajInvestBox Risk-Reward Trade Plan\nDirection: ${direction.toUpperCase()} | Entry: ${formatCurrency(entry, currency, 2)} | Stop-Loss: ${formatCurrency(stopLoss, currency, 2)} | Target: ${formatCurrency(target, currency, 2)}\nRisk-Reward Ratio: 1 : ${result.rewardToRiskRatio.toFixed(2)}\nMin Breakeven Win Rate: ${formatPercent(result.minWinRatePct, 1)}\nSuggested Position: ${result.suggestedShares} shares (${formatCurrency(result.positionValue, currency, 2)})\nPotential Loss: ${formatCurrency(result.potentialLoss, currency, 2)} | Potential Profit: ${formatCurrency(result.potentialProfit, currency, 2)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-4"
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <div>
          <span className="block text-sm font-medium text-[#152D27] dark:text-[#ECF6F2] mb-2">
            Trade Direction
          </span>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337]">
            {(['long', 'short'] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => handleDirectionChange(dir)}
                className={`py-2 px-3 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                  direction === dir
                    ? 'bg-white dark:bg-[#142820] text-[#087F5B] dark:text-[#F1D58A] shadow-xs'
                    : 'text-[#5A6E66] dark:text-[#97AFA5]'
                }`}
              >
                {dir === 'long' ? 'Long (Buy)' : 'Short (Sell)'}
              </button>
            ))}
          </div>
        </div>

        <NumericField
          id="rr-entry"
          label="Entry Price"
          value={entry}
          onChange={setEntry}
          min={0.01}
          step={0.5}
          showSlider={false}
          prefix={sym}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumericField
            id="rr-sl"
            label="Stop-Loss Price"
            value={stopLoss}
            onChange={setStopLoss}
            min={0.01}
            step={0.5}
            showSlider={false}
            prefix={sym}
          />
          <NumericField
            id="rr-target"
            label="Target Price"
            value={target}
            onChange={setTarget}
            min={0.01}
            step={0.5}
            showSlider={false}
            prefix={sym}
          />
        </div>

        <NumericField
          id="rr-capital"
          label="Total Account Capital"
          value={capital}
          onChange={setCapital}
          min={100}
          step={1000}
          sliderMax={500000}
          sliderStep={1000}
          prefix={sym}
        />

        <NumericField
          id="rr-risk-pct"
          label="Max Risk per Trade (%)"
          value={riskPct}
          onChange={setRiskPct}
          min={0.1}
          max={10}
          step={0.25}
          sliderMax={5}
          sliderStep={0.25}
          suffix="%"
          helperText="Typical discipline: 0.5%–2%"
        />

        <FormActionButtons onReset={handleReset} />
      </form>

      <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
        {!result.isValidSetup && result.validationMessage && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-sm text-red-700 dark:text-red-300 mb-4">
            {result.validationMessage}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ResultStat
            label="Risk-to-Reward Ratio"
            value={result.isValidSetup ? `1 : ${result.rewardToRiskRatio.toFixed(2)}` : '—'}
            emphasis={result.rewardToRiskRatio >= 2 ? 'primary' : 'accent'}
            sublabel={`Risk ${formatCurrency(result.riskPerShare, currency, 2)} / sh · Reward ${formatCurrency(result.rewardPerShare, currency, 2)} / sh`}
          />
          <ResultStat
            label="Breakeven Win Rate"
            value={result.isValidSetup ? formatPercent(result.minWinRatePct, 1) : '—'}
            sublabel="Minimum win rate before fees"
          />
          <ResultStat
            label="Suggested Position Size"
            value={result.isValidSetup ? `${formatNumber(result.suggestedShares, 0)} shares` : '—'}
            emphasis="accent"
            sublabel={`Position capital: ${formatCurrency(result.positionValue, currency, 2)}`}
          />
          <ResultStat
            label="Target Profit vs. Max Risk"
            value={
              result.isValidSetup
                ? `+${formatCurrency(result.potentialProfit, currency, 2)}`
                : '—'
            }
            emphasis="primary"
            sublabel={`Capped downside: −${formatCurrency(result.potentialLoss, currency, 2)}`}
          />
        </div>

        {result.isValidSetup && (
          <SimpleBarChart
            title="Capped Downside Risk vs. Target Upside Payoff"
            data={chartData}
            xKey="name"
            currency={currency}
            bars={[{ key: 'Value', name: 'Trade Payoff', color: '#087F5B' }]}
          />
        )}

        <AssumptionsNote
          lines={[
            `Position sizing floors shares so maximum stop-loss risk stays within ${riskPct}% of capital (${formatCurrency(result.maxCapitalRisk, currency, 2)}) and does not exceed total account cash.`,
            'Does not account for brokerage commissions, market gaps, or stop-loss slippage.',
          ]}
        />

        <div className="mt-5">
          <ResultUtilityBar summaryText={summaryText} />
        </div>
      </div>
    </div>
  );
}
