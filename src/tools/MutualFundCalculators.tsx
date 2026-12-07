import React, { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import {
  calculateLumpsum,
  calculateMutualFundReturn,
  calculateSIP,
  calculateSWP,
  calculateXIRR,
  CashFlowEntry,
} from '../utils/calculators';
import {
  CurrencyCode,
  downloadCSV,
  formatCurrency,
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
  SplitDonutChart,
} from './CalculatorUI';

/* 1. SIP CALCULATOR */
export function SIPCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [monthly, setMonthly] = useState(10000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);
  const [stepUp, setStepUp] = useState(0);
  const [timing, setTiming] = useState<'beginning' | 'end'>('beginning');

  const sym = getCurrencyConfig(currency).symbol;
  const result = useMemo(
    () => calculateSIP(monthly, rate, years, stepUp, timing),
    [monthly, rate, years, stepUp, timing]
  );

  const handleReset = () => {
    setMonthly(10000);
    setRate(12);
    setYears(10);
    setStepUp(0);
    setTiming('beginning');
  };

  const summaryText = `RajInvestBox SIP Estimate\nMonthly SIP: ${formatCurrency(monthly, currency)}\nExpected Return: ${rate}% p.a.\nDuration: ${years} years | Annual Step-Up: ${stepUp}%\nInvested Amount: ${formatCurrency(result.investedAmount, currency)}\nEstimated Returns: ${formatCurrency(result.estimatedReturns, currency)}\nEstimated Total Value: ${formatCurrency(result.totalValue, currency)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-5"
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <NumericField
          id="sip-monthly"
          label="Monthly Investment (SIP)"
          value={monthly}
          onChange={setMonthly}
          min={100}
          step={500}
          sliderMax={200000}
          sliderStep={500}
          prefix={sym}
          error={monthly <= 0 ? 'Enter a monthly amount greater than zero.' : undefined}
        />

        <NumericField
          id="sip-rate"
          label="Expected Return Rate (p.a.)"
          value={rate}
          onChange={setRate}
          min={0}
          max={40}
          step={0.1}
          sliderMax={30}
          sliderStep={0.5}
          suffix="%"
        />

        <NumericField
          id="sip-years"
          label="Investment Duration"
          value={years}
          onChange={setYears}
          min={1}
          max={50}
          step={1}
          sliderMax={40}
          suffix="Yrs"
        />

        <NumericField
          id="sip-stepup"
          label="Annual Step-Up (Optional)"
          value={stepUp}
          onChange={setStepUp}
          min={0}
          max={30}
          step={1}
          sliderMax={25}
          suffix="%"
          helperText="Increase SIP each year"
        />

        <div>
          <span className="block text-sm font-medium text-[#152D27] dark:text-[#ECF6F2] mb-2">
            Contribution Timing
          </span>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337]">
            {[
              { id: 'beginning' as const, label: 'Start of Month' },
              { id: 'end' as const, label: 'End of Month' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTiming(opt.id)}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  timing === opt.id
                    ? 'bg-white dark:bg-[#142820] text-[#087F5B] dark:text-[#F1D58A] shadow-xs'
                    : 'text-[#5A6E66] dark:text-[#97AFA5]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <FormActionButtons onReset={handleReset} />
      </form>

      <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ResultStat
            label="Invested Amount"
            value={formatCurrency(result.investedAmount, currency)}
            sublabel={`${years * 12} monthly installments`}
          />
          <ResultStat
            label="Estimated Returns"
            value={formatCurrency(result.estimatedReturns, currency)}
            emphasis="primary"
            sublabel={`${formatPercent(result.investedAmount > 0 ? (result.estimatedReturns / result.investedAmount) * 100 : 0, 1)} gain`}
          />
          <ResultStat
            label="Estimated Total Value"
            value={formatCurrency(result.totalValue, currency)}
            emphasis="accent"
            sublabel={`${result.wealthMultiplier.toFixed(2)}× wealth multiple`}
          />
        </div>

        <GrowthAreaChart
          title="SIP Wealth Growth Trajectory"
          data={result.yearlyBreakdown}
          xKey="label"
          currency={currency}
          series={[
            { key: 'totalValue', name: 'Projected Value', color: '#087F5B' },
            { key: 'invested', name: 'Total Invested', color: '#D6A84F' },
          ]}
        />

        <SplitDonutChart
          title="Invested Capital vs. Estimated Returns"
          currency={currency}
          data={[
            { name: 'Total Invested', value: Math.round(result.investedAmount), color: '#D6A84F' },
            { name: 'Estimated Returns', value: Math.max(0, Math.round(result.estimatedReturns)), color: '#087F5B' },
          ]}
        />

        <AssumptionsNote
          lines={[
            `Compounded monthly at nominal rate (${rate}% ÷ 12) with ${timing === 'beginning' ? 'beginning-of-month' : 'end-of-month'} installments.`,
            `Investment period: ${years} years (${years * 12} installments) with ${stepUp}% annual SIP step-up.`,
            'Excludes mutual fund expense ratios, exit loads, and capital gains taxes.',
          ]}
        />

        <div className="mt-5">
          <ResultUtilityBar
            summaryText={summaryText}
            onDownloadCSV={() =>
              downloadCSV(
                'rajinvestbox-sip-schedule.csv',
                ['Year', 'Total Invested', 'Estimated Returns', 'Projected Total Value'],
                result.yearlyBreakdown.map((r) => [r.year, r.invested, r.returns, r.totalValue])
              )
            }
          />
        </div>
      </div>
    </div>
  );
}

/* 2. SWP CALCULATOR */
export function SWPCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [initial, setInitial] = useState(2500000);
  const [withdrawal, setWithdrawal] = useState(20000);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(10);

  const sym = getCurrencyConfig(currency).symbol;
  const result = useMemo(
    () => calculateSWP(initial, withdrawal, rate, years),
    [initial, withdrawal, rate, years]
  );

  const handleReset = () => {
    setInitial(2500000);
    setWithdrawal(20000);
    setRate(8);
    setYears(10);
  };

  const summaryText = `RajInvestBox SWP Estimate\nInitial Corpus: ${formatCurrency(initial, currency)}\nMonthly Withdrawal: ${formatCurrency(withdrawal, currency)}\nExpected Return: ${rate}% p.a. | Tenure: ${years} years\nTotal Withdrawn: ${formatCurrency(result.totalWithdrawn, currency)}\nRemaining Balance: ${formatCurrency(result.finalBalance, currency)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-5"
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <NumericField
          id="swp-initial"
          label="Total Initial Investment"
          value={initial}
          onChange={setInitial}
          min={10000}
          step={50000}
          sliderMax={20000000}
          sliderStep={50000}
          prefix={sym}
        />

        <NumericField
          id="swp-withdrawal"
          label="Monthly Withdrawal Amount"
          value={withdrawal}
          onChange={setWithdrawal}
          min={500}
          step={1000}
          sliderMax={250000}
          sliderStep={1000}
          prefix={sym}
        />

        <NumericField
          id="swp-rate"
          label="Expected Annual Return"
          value={rate}
          onChange={setRate}
          min={0}
          max={25}
          step={0.1}
          sliderMax={20}
          sliderStep={0.5}
          suffix="%"
        />

        <NumericField
          id="swp-years"
          label="Withdrawal Period"
          value={years}
          onChange={setYears}
          min={1}
          max={40}
          step={1}
          sliderMax={35}
          suffix="Yrs"
        />

        <FormActionButtons onReset={handleReset} />
      </form>

      <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ResultStat
            label="Initial Corpus"
            value={formatCurrency(result.initialInvestment, currency)}
            sublabel={`${years}-year withdrawal plan`}
          />
          <ResultStat
            label="Total Withdrawn"
            value={formatCurrency(result.totalWithdrawn, currency)}
            emphasis="primary"
            sublabel={
              result.depletedAtMonth
                ? `Corpus depleted at month ${result.depletedAtMonth}`
                : 'Full schedule sustained'
            }
          />
          <ResultStat
            label="Remaining Final Balance"
            value={formatCurrency(result.finalBalance, currency)}
            emphasis={result.finalBalance > 0 ? 'accent' : 'danger'}
            sublabel={`Net gain: ${formatCurrency(result.netGain, currency)}`}
          />
        </div>

        <GrowthAreaChart
          title="Remaining Corpus vs. Cumulative Withdrawals"
          data={result.yearlyBreakdown}
          xKey="label"
          currency={currency}
          series={[
            { key: 'totalValue', name: 'Remaining Balance', color: '#087F5B' },
            { key: 'invested', name: 'Cumulative Withdrawn', color: '#D6A84F' },
          ]}
        />

        <AssumptionsNote
          lines={[
            `Monthly portfolio growth applied at ${rate}% ÷ 12 before each end-of-month withdrawal of ${formatCurrency(withdrawal, currency)}.`,
            result.depletedAtMonth
              ? `At this pace, the corpus runs out in month ${result.depletedAtMonth} (~Year ${(result.depletedAtMonth / 12).toFixed(1)}).`
              : `Projected balance remains positive across all ${years * 12} months.`,
            'Constant-return illustration; real market volatility early in retirement can accelerate drawdown.',
          ]}
        />

        <div className="mt-5">
          <ResultUtilityBar
            summaryText={summaryText}
            onDownloadCSV={() =>
              downloadCSV(
                'rajinvestbox-swp-schedule.csv',
                ['Year', 'Cumulative Withdrawn', 'Remaining Corpus'],
                result.yearlyBreakdown.map((r) => [r.year, r.invested, r.totalValue])
              )
            }
          />
        </div>
      </div>
    </div>
  );
}

/* 3. LUMPSUM CALCULATOR */
export function LumpsumCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [principal, setPrincipal] = useState(500000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(15);
  const [freq, setFreq] = useState(1);

  const sym = getCurrencyConfig(currency).symbol;
  const result = useMemo(
    () => calculateLumpsum(principal, rate, years, freq),
    [principal, rate, years, freq]
  );

  const handleReset = () => {
    setPrincipal(500000);
    setRate(12);
    setYears(15);
    setFreq(1);
  };

  const summaryText = `RajInvestBox Lumpsum Estimate\nInitial Investment: ${formatCurrency(principal, currency)}\nExpected Return: ${rate}% p.a. | Duration: ${years} years\nEstimated Returns: ${formatCurrency(result.estimatedReturns, currency)}\nEstimated Total Value: ${formatCurrency(result.totalValue, currency)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-5"
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <NumericField
          id="lump-principal"
          label="One-Time Investment Amount"
          value={principal}
          onChange={setPrincipal}
          min={1000}
          step={10000}
          sliderMax={10000000}
          sliderStep={25000}
          prefix={sym}
        />

        <NumericField
          id="lump-rate"
          label="Expected Return Rate (p.a.)"
          value={rate}
          onChange={setRate}
          min={0}
          max={40}
          step={0.1}
          sliderMax={30}
          sliderStep={0.5}
          suffix="%"
        />

        <NumericField
          id="lump-years"
          label="Investment Period"
          value={years}
          onChange={setYears}
          min={1}
          max={50}
          step={0.5}
          sliderMax={40}
          sliderStep={1}
          suffix="Yrs"
        />

        <div>
          <label
            htmlFor="lump-freq"
            className="block text-sm font-medium text-[#152D27] dark:text-[#ECF6F2] mb-2"
          >
            Compounding Frequency
          </label>
          <select
            id="lump-freq"
            value={freq}
            onChange={(e) => setFreq(Number(e.target.value))}
            className="w-full h-11 px-3.5 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337] text-sm font-medium text-[#152D27] dark:text-[#ECF6F2]"
          >
            <option value={1}>Annually (Standard CAGR)</option>
            <option value={2}>Half-Yearly (2× / year)</option>
            <option value={4}>Quarterly (4× / year)</option>
            <option value={12}>Monthly (12× / year)</option>
          </select>
        </div>

        <FormActionButtons onReset={handleReset} />
      </form>

      <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ResultStat
            label="Invested Principal"
            value={formatCurrency(result.investedAmount, currency)}
            sublabel={`Held for ${years} years`}
          />
          <ResultStat
            label="Estimated Returns"
            value={formatCurrency(result.estimatedReturns, currency)}
            emphasis="primary"
            sublabel={`${formatPercent(result.absoluteReturnPct, 1)} absolute gain`}
          />
          <ResultStat
            label="Estimated Total Value"
            value={formatCurrency(result.totalValue, currency)}
            emphasis="accent"
            sublabel={`${(principal > 0 ? result.totalValue / principal : 0).toFixed(2)}× starting capital`}
          />
        </div>

        <GrowthAreaChart
          title="Lumpsum Compounding Curve"
          data={result.yearlyBreakdown}
          xKey="label"
          currency={currency}
          series={[
            { key: 'totalValue', name: 'Projected Value', color: '#087F5B' },
            { key: 'invested', name: 'Initial Principal', color: '#D6A84F' },
          ]}
        />

        <AssumptionsNote
          lines={[
            `Uses exact compound growth formula FV = P × (1 + r/n)^(n×t) with n = ${freq} compounding period(s) per year.`,
            'Assumes all gains remain reinvested with zero interim withdrawals, fees, or taxes.',
          ]}
        />

        <div className="mt-5">
          <ResultUtilityBar
            summaryText={summaryText}
            onDownloadCSV={() =>
              downloadCSV(
                'rajinvestbox-lumpsum-schedule.csv',
                ['Year', 'Principal', 'Estimated Returns', 'Projected Total Value'],
                result.yearlyBreakdown.map((r) => [r.year, r.invested, r.returns, r.totalValue])
              )
            }
          />
        </div>
      </div>
    </div>
  );
}

/* 4. MUTUAL FUND RETURN CALCULATOR */
export function MutualFundReturnCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [mode, setMode] = useState<'sip' | 'lumpsum' | 'combined'>('combined');
  const [lumpsum, setLumpsum] = useState(200000);
  const [monthlySip, setMonthlySip] = useState(10000);
  const [grossRate, setGrossRate] = useState(12);
  const [expenseRatio, setExpenseRatio] = useState(1.0);
  const [years, setYears] = useState(15);

  const sym = getCurrencyConfig(currency).symbol;
  const result = useMemo(
    () => calculateMutualFundReturn(mode, lumpsum, monthlySip, grossRate, expenseRatio, years),
    [mode, lumpsum, monthlySip, grossRate, expenseRatio, years]
  );

  const handleReset = () => {
    setMode('combined');
    setLumpsum(200000);
    setMonthlySip(10000);
    setGrossRate(12);
    setExpenseRatio(1.0);
    setYears(15);
  };

  const summaryText = `RajInvestBox Mutual Fund Return Estimate\nMode: ${mode.toUpperCase()} | Duration: ${years} years\nGross Return: ${grossRate}% | Expense Ratio: ${expenseRatio}% | Net Return: ${result.effectiveNetRate.toFixed(2)}%\nTotal Invested: ${formatCurrency(result.investedAmount, currency)}\nNet Projected Value: ${formatCurrency(result.netTotalValue, currency)}\nExpense Ratio Drag: ${formatCurrency(result.expenseDrag, currency)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-5"
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <div>
          <span className="block text-sm font-medium text-[#152D27] dark:text-[#ECF6F2] mb-2">
            Investment Style
          </span>
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337]">
            {[
              { id: 'sip' as const, label: 'SIP Only' },
              { id: 'lumpsum' as const, label: 'Lumpsum' },
              { id: 'combined' as const, label: 'Combined' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  mode === tab.id
                    ? 'bg-white dark:bg-[#142820] text-[#087F5B] dark:text-[#F1D58A] shadow-xs'
                    : 'text-[#5A6E66] dark:text-[#97AFA5]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {mode !== 'sip' && (
          <NumericField
            id="mf-lumpsum"
            label="Initial Lumpsum Investment"
            value={lumpsum}
            onChange={setLumpsum}
            min={0}
            step={10000}
            sliderMax={5000000}
            sliderStep={25000}
            prefix={sym}
          />
        )}

        {mode !== 'lumpsum' && (
          <NumericField
            id="mf-sip"
            label="Monthly SIP Contribution"
            value={monthlySip}
            onChange={setMonthlySip}
            min={0}
            step={500}
            sliderMax={150000}
            sliderStep={500}
            prefix={sym}
          />
        )}

        <NumericField
          id="mf-gross"
          label="Expected Gross Return (p.a.)"
          value={grossRate}
          onChange={setGrossRate}
          min={0}
          max={35}
          step={0.1}
          sliderMax={25}
          sliderStep={0.5}
          suffix="%"
        />

        <NumericField
          id="mf-ter"
          label="Annual Expense Ratio (TER)"
          value={expenseRatio}
          onChange={setExpenseRatio}
          min={0}
          max={3.5}
          step={0.05}
          sliderMax={3}
          sliderStep={0.05}
          suffix="%"
          helperText="Direct ~0.1–0.8% · Regular ~1.2–2.2%"
        />

        <NumericField
          id="mf-years"
          label="Holding Period"
          value={years}
          onChange={setYears}
          min={1}
          max={40}
          step={1}
          sliderMax={35}
          suffix="Yrs"
        />

        <FormActionButtons onReset={handleReset} />
      </form>

      <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ResultStat
            label="Total Invested"
            value={formatCurrency(result.investedAmount, currency)}
            sublabel={`Across ${years} years`}
          />
          <ResultStat
            label="Net Estimated Value (After TER)"
            value={formatCurrency(result.netTotalValue, currency)}
            emphasis="accent"
            sublabel={`Effective net rate: ${formatPercent(result.effectiveNetRate)}`}
          />
          <ResultStat
            label="Net Estimated Returns"
            value={formatCurrency(result.estimatedReturns, currency)}
            emphasis="primary"
            sublabel="Post-expense compounded gain"
          />
          <ResultStat
            label="Cumulative Expense Ratio Drag"
            value={formatCurrency(result.expenseDrag, currency)}
            emphasis="danger"
            sublabel={`Gross value would be ${formatCurrency(result.grossTotalValue, currency)}`}
          />
        </div>

        <GrowthAreaChart
          title="Gross vs. Net Post-Expense Portfolio Growth"
          data={result.yearlyBreakdown}
          xKey="label"
          currency={currency}
          series={[
            { key: 'secondaryValue', name: 'Gross Value (0% Fee)', color: '#D6A84F' },
            { key: 'totalValue', name: 'Net Value (After TER)', color: '#087F5B' },
          ]}
        />

        <AssumptionsNote
          lines={[
            `Gross annual rate (${grossRate}%) reduced by Total Expense Ratio (${expenseRatio}%) equals ${result.effectiveNetRate.toFixed(2)}% net annual return.`,
            'Monthly compounding applied across both curves for transparent comparison of fee drag.',
            'Does not include exit loads or capital gains taxes.',
          ]}
        />

        <div className="mt-5">
          <ResultUtilityBar
            summaryText={summaryText}
            onDownloadCSV={() =>
              downloadCSV(
                'rajinvestbox-mutual-fund-return.csv',
                ['Year', 'Invested', 'Gross Value', 'Net Value (After TER)', 'Expense Drag'],
                result.yearlyBreakdown.map((r) => [
                  r.year,
                  r.invested,
                  r.secondaryValue ?? r.totalValue,
                  r.totalValue,
                  (r.secondaryValue ?? r.totalValue) - r.totalValue,
                ])
              )
            }
          />
        </div>
      </div>
    </div>
  );
}

/* 5. XIRR CALCULATOR */
const DEFAULT_XIRR_ROWS: CashFlowEntry[] = [
  { id: 'cf-1', date: '2024-01-15', amount: -50000, note: 'Initial investment' },
  { id: 'cf-2', date: '2024-07-10', amount: -30000, note: 'Mid-year top-up' },
  { id: 'cf-3', date: '2025-02-05', amount: -20000, note: 'Additional buy' },
  { id: 'cf-4', date: '2026-01-15', amount: 126500, note: 'Current portfolio value' },
];

export function XIRRCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [rows, setRows] = useState<CashFlowEntry[]>(DEFAULT_XIRR_ROWS);

  const result = useMemo(() => calculateXIRR(rows), [rows]);

  const updateRow = (id: string, patch: Partial<CashFlowEntry>) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      {
        id: `cf-${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        amount: -10000,
        note: 'Cash flow',
      },
    ]);
  };

  const removeRow = (id: string) => {
    if (rows.length <= 2) return;
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  const handleReset = () => setRows(DEFAULT_XIRR_ROWS);

  const chartData = useMemo(
    () =>
      rows
        .filter((r) => r.date && Number.isFinite(r.amount))
        .slice()
        .sort((a, b) => a.date.localeCompare(b.date))
        .map((r) => ({
          date: r.date.slice(0, 7),
          Outflow: r.amount < 0 ? Math.abs(r.amount) : 0,
          Inflow: r.amount > 0 ? r.amount : 0,
        })),
    [rows]
  );

  const summaryText = `RajInvestBox XIRR Calculation\nTotal Invested: ${formatCurrency(result.totalInvested, currency)}\nTotal Redeemed / Current Value: ${formatCurrency(result.totalRedeemed, currency)}\nNet Gain: ${formatCurrency(result.netGain, currency)}\nAnnualized XIRR: ${result.xirrPercent !== null ? formatPercent(result.xirrPercent) : 'N/A'}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-4"
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <p className="text-xs text-[#5A6E66] dark:text-[#97AFA5]">
          Enter investments as <strong className="text-[#152D27] dark:text-[#ECF6F2]">negative (−)</strong> numbers and withdrawals or final portfolio value as <strong className="text-[#087F5B] dark:text-[#10A37F]">positive (+)</strong> numbers.
        </p>

        <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
          {rows.map((row, idx) => (
            <div
              key={row.id}
              className="grid grid-cols-12 gap-2 items-center p-2.5 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#E0EBE4] dark:border-[#213D32]"
            >
              <div className="col-span-5">
                <label className="sr-only" htmlFor={`xirr-date-${row.id}`}>
                  Date {idx + 1}
                </label>
                <input
                  id={`xirr-date-${row.id}`}
                  type="date"
                  value={row.date}
                  onChange={(e) => updateRow(row.id, { date: e.target.value })}
                  className="w-full h-9 px-2.5 rounded-lg bg-white dark:bg-[#142820] border border-[#DCE8E1] dark:border-[#244337] text-xs font-financial text-[#152D27] dark:text-[#ECF6F2]"
                />
              </div>
              <div className="col-span-5">
                <label className="sr-only" htmlFor={`xirr-amt-${row.id}`}>
                  Amount {idx + 1}
                </label>
                <input
                  id={`xirr-amt-${row.id}`}
                  type="number"
                  step="any"
                  value={row.amount}
                  onChange={(e) => updateRow(row.id, { amount: Number(e.target.value) })}
                  placeholder="-10000 or +15000"
                  className="w-full h-9 px-2.5 rounded-lg bg-white dark:bg-[#142820] border border-[#DCE8E1] dark:border-[#244337] text-xs font-financial text-[#152D27] dark:text-[#ECF6F2]"
                />
              </div>
              <div className="col-span-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => removeRow(row.id)}
                  disabled={rows.length <= 2}
                  aria-label="Remove cash flow row"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#5A6E66] hover:text-red-600 disabled:opacity-35 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addRow}
          className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-xl border border-dashed border-[#087F5B]/50 dark:border-[#10A37F]/60 text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] hover:bg-[#087F5B]/5 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add Cash Flow Entry</span>
        </button>

        <FormActionButtons onReset={handleReset} />
      </form>

      <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
        {result.error ? (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-sm text-red-700 dark:text-red-300 mb-4">
            {result.error}
          </div>
        ) : null}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ResultStat
            label="Annualized XIRR"
            value={result.xirrPercent !== null ? formatPercent(result.xirrPercent) : '—'}
            emphasis={
              result.xirrPercent === null
                ? 'neutral'
                : result.xirrPercent >= 0
                ? 'primary'
                : 'danger'
            }
            sublabel={
              result.durationDays > 0
                ? `Span: ${result.durationDays} days (${(result.durationDays / 365).toFixed(2)} yrs)`
                : 'Enter valid dated cash flows'
            }
          />
          <ResultStat
            label="Net Profit / Loss"
            value={formatCurrency(result.netGain, currency)}
            emphasis={result.netGain >= 0 ? 'accent' : 'danger'}
            sublabel={`Absolute return: ${formatPercent(result.absoluteReturnPct)}`}
          />
          <ResultStat
            label="Total Invested (Outflows)"
            value={formatCurrency(result.totalInvested, currency)}
          />
          <ResultStat
            label="Total Redeemed / Current Value"
            value={formatCurrency(result.totalRedeemed, currency)}
          />
        </div>

        <SimpleBarChart
          title="Dated Cash Flow Timeline"
          data={chartData}
          xKey="date"
          currency={currency}
          bars={[
            { key: 'Outflow', name: 'Invested (Outflow)', color: '#D6A84F' },
            { key: 'Inflow', name: 'Redeemed / Value (Inflow)', color: '#087F5B' },
          ]}
        />

        <AssumptionsNote
          lines={[
            'Uses exact 365-day year count matching Microsoft Excel / Google Sheets XIRR conventions.',
            'Solved via Newton-Raphson iteration with bracketed bisection fallback.',
          ]}
        />

        <div className="mt-5">
          <ResultUtilityBar
            summaryText={summaryText}
            onDownloadCSV={() =>
              downloadCSV(
                'rajinvestbox-xirr-cashflows.csv',
                ['Date', 'Cash Flow Amount'],
                rows.map((r) => [r.date, r.amount])
              )
            }
          />
        </div>
      </div>
    </div>
  );
}
