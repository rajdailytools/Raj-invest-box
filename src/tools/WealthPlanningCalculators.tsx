import React, { useMemo, useState } from 'react';
import {
  calculateInflation,
  calculateInvestmentGoal,
  calculatePortfolioAllocation,
  calculateRetirement,
  PortfolioAssetInput,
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

/* 15. RETIREMENT PLANNING CALCULATOR */
export function RetirementPlanningCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(60);
  const [lifeExpectancy, setLifeExpectancy] = useState(85);
  const [monthlyExpense, setMonthlyExpense] = useState(60000);
  const [inflation, setInflation] = useState(6);
  const [preReturn, setPreReturn] = useState(11);
  const [postReturn, setPostReturn] = useState(7.5);
  const [existingSavings, setExistingSavings] = useState(500000);

  const sym = getCurrencyConfig(currency).symbol;
  const ageError =
    retirementAge <= currentAge
      ? 'Retirement age must be greater than current age.'
      : lifeExpectancy <= retirementAge
      ? 'Life expectancy must be greater than retirement age.'
      : undefined;

  const result = useMemo(
    () =>
      calculateRetirement(
        currentAge,
        Math.max(currentAge + 1, retirementAge),
        Math.max(Math.max(currentAge + 1, retirementAge) + 1, lifeExpectancy),
        monthlyExpense,
        inflation,
        preReturn,
        postReturn,
        existingSavings
      ),
    [
      currentAge,
      retirementAge,
      lifeExpectancy,
      monthlyExpense,
      inflation,
      preReturn,
      postReturn,
      existingSavings,
    ]
  );

  const handleReset = () => {
    setCurrentAge(30);
    setRetirementAge(60);
    setLifeExpectancy(85);
    setMonthlyExpense(60000);
    setInflation(6);
    setPreReturn(11);
    setPostReturn(7.5);
    setExistingSavings(500000);
  };

  const summaryText = `RajInvestBox Retirement Plan\nAges: ${currentAge} → Retire at ${retirementAge} → Plan to ${lifeExpectancy}\nCurrent Monthly Expense: ${formatCurrency(monthlyExpense, currency)} | Inflation: ${inflation}%\nMonthly Expense at Retirement: ${formatCurrency(result.monthlyExpenseAtRetirement, currency)}\nRequired Retirement Corpus: ${formatCurrency(result.requiredCorpus, currency)}\nExisting Savings Future Value: ${formatCurrency(result.existingSavingsFutureValue, currency)}\nRequired Monthly SIP: ${formatCurrency(result.requiredMonthlySIP, currency)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-4"
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <div className="grid grid-cols-3 gap-3">
          <NumericField
            id="ret-age-now"
            label="Current Age"
            value={currentAge}
            onChange={setCurrentAge}
            min={18}
            max={75}
            step={1}
            showSlider={false}
          />
          <NumericField
            id="ret-age-target"
            label="Retire Age"
            value={retirementAge}
            onChange={setRetirementAge}
            min={25}
            max={85}
            step={1}
            showSlider={false}
          />
          <NumericField
            id="ret-age-life"
            label="Plan Until"
            value={lifeExpectancy}
            onChange={setLifeExpectancy}
            min={55}
            max={105}
            step={1}
            showSlider={false}
          />
        </div>
        {ageError && <p className="text-xs text-red-600 dark:text-red-400">{ageError}</p>}

        <NumericField
          id="ret-expense"
          label="Current Monthly Living Expense"
          value={monthlyExpense}
          onChange={setMonthlyExpense}
          min={500}
          step={2500}
          sliderMax={300000}
          sliderStep={2500}
          prefix={sym}
        />

        <NumericField
          id="ret-existing"
          label="Existing Retirement Savings"
          value={existingSavings}
          onChange={setExistingSavings}
          min={0}
          step={25000}
          sliderMax={10000000}
          sliderStep={50000}
          prefix={sym}
        />

        <NumericField
          id="ret-inflation"
          label="Expected Annual Inflation"
          value={inflation}
          onChange={setInflation}
          min={0}
          max={12}
          step={0.25}
          sliderMax={10}
          sliderStep={0.25}
          suffix="%"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumericField
            id="ret-pre"
            label="Pre-Retirement Return"
            value={preReturn}
            onChange={setPreReturn}
            min={1}
            max={25}
            step={0.5}
            showSlider={false}
            suffix="%"
          />
          <NumericField
            id="ret-post"
            label="Post-Retirement Return"
            value={postReturn}
            onChange={setPostReturn}
            min={1}
            max={15}
            step={0.25}
            showSlider={false}
            suffix="%"
          />
        </div>

        <FormActionButtons onReset={handleReset} />
      </form>

      <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ResultStat
            label="Required Retirement Corpus"
            value={formatCurrency(result.requiredCorpus, currency)}
            emphasis="accent"
            sublabel={`Funds ${result.yearsInRetirement} years of retirement`}
          />
          <ResultStat
            label="Required Monthly SIP Today"
            value={formatCurrency(result.requiredMonthlySIP, currency)}
            emphasis="primary"
            sublabel={`For ${result.yearsToRetirement} years to close funding gap`}
          />
          <ResultStat
            label="Monthly Expense at Retirement"
            value={formatCurrency(result.monthlyExpenseAtRetirement, currency)}
            sublabel={`Inflation-adjusted at ${inflation}% p.a.`}
          />
          <ResultStat
            label="Future Value of Existing Savings"
            value={formatCurrency(result.existingSavingsFutureValue, currency)}
            sublabel={`Remaining gap: ${formatCurrency(result.corpusGap, currency)}`}
          />
        </div>

        <GrowthAreaChart
          title="Full Lifecycle Corpus: Accumulation & Retirement Drawdown"
          data={result.yearlyProjection}
          xKey="label"
          currency={currency}
          series={[{ key: 'corpus', name: 'Projected Retirement Corpus', color: '#087F5B' }]}
        />

        <AssumptionsNote
          lines={[
            `Real post-retirement return calculated via Fisher formula: ((1 + ${postReturn}%) ÷ (1 + ${inflation}%)) − 1.`,
            `Models ${result.yearsToRetirement} years of accumulation followed by ${result.yearsInRetirement} years of inflation-indexed withdrawals.`,
            'Does not include taxes, state pensions, or unexpected late-life healthcare expenses.',
          ]}
        />

        <div className="mt-5">
          <ResultUtilityBar
            summaryText={summaryText}
            onDownloadCSV={() =>
              downloadCSV(
                'rajinvestbox-retirement-plan.csv',
                ['Age', 'Phase', 'Projected Corpus'],
                result.yearlyProjection.map((r) => [r.age, r.phase, r.corpus])
              )
            }
          />
        </div>
      </div>
    </div>
  );
}

/* 16. INFLATION CALCULATOR */
export function InflationCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [currentAmount, setCurrentAmount] = useState(100000);
  const [inflationRate, setInflationRate] = useState(6);
  const [years, setYears] = useState(15);

  const sym = getCurrencyConfig(currency).symbol;
  const result = useMemo(
    () => calculateInflation(currentAmount, inflationRate, years),
    [currentAmount, inflationRate, years]
  );

  const handleReset = () => {
    setCurrentAmount(100000);
    setInflationRate(6);
    setYears(15);
  };

  const summaryText = `RajInvestBox Inflation Analysis\nCurrent Cost / Cash: ${formatCurrency(currentAmount, currency)}\nAnnual Inflation: ${inflationRate}% | Horizon: ${years} years\nFuture Equivalent Cost: ${formatCurrency(result.futureCost, currency)} (+${formatPercent(result.cumulativeInflationPct, 1)})\nPurchasing Power of Cash in ${years} Yrs: ${formatCurrency(result.purchasingPower, currency)} (−${formatPercent(result.purchasingPowerLossPct, 1)})`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-5"
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <NumericField
          id="inf-amount"
          label="Current Cost or Cash Value"
          value={currentAmount}
          onChange={setCurrentAmount}
          min={100}
          step={5000}
          sliderMax={5000000}
          sliderStep={10000}
          prefix={sym}
        />

        <NumericField
          id="inf-rate"
          label="Expected Annual Inflation Rate"
          value={inflationRate}
          onChange={setInflationRate}
          min={0}
          max={20}
          step={0.25}
          sliderMax={15}
          sliderStep={0.25}
          suffix="%"
        />

        <NumericField
          id="inf-years"
          label="Time Period"
          value={years}
          onChange={setYears}
          min={1}
          max={50}
          step={1}
          sliderMax={40}
          suffix="Yrs"
        />

        <FormActionButtons onReset={handleReset} />
      </form>

      <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ResultStat
            label="Future Equivalent Cost"
            value={formatCurrency(result.futureCost, currency)}
            emphasis="accent"
            sublabel={`+${formatPercent(result.cumulativeInflationPct, 1)} cumulative rise`}
          />
          <ResultStat
            label="Future Purchasing Power"
            value={formatCurrency(result.purchasingPower, currency)}
            emphasis="danger"
            sublabel={`−${formatPercent(result.purchasingPowerLossPct, 1)} value erosion`}
          />
          <ResultStat
            label="Total Cost Increase"
            value={formatCurrency(result.totalIncrease, currency)}
            sublabel={`Over ${years} years @ ${inflationRate}%`}
          />
        </div>

        <GrowthAreaChart
          title="Rising Cost vs. Eroding Cash Purchasing Power"
          data={result.yearlyBreakdown}
          xKey="year"
          currency={currency}
          series={[
            { key: 'futureCost', name: 'Future Cost', color: '#D6A84F' },
            { key: 'purchasingPower', name: 'Purchasing Power', color: '#087F5B' },
          ]}
        />

        <AssumptionsNote
          lines={[
            `Models constant annual compounded inflation of ${inflationRate}% over ${years} years.`,
            'Actual consumer, healthcare, and education inflation rates vary by country and period.',
          ]}
        />

        <div className="mt-5">
          <ResultUtilityBar
            summaryText={summaryText}
            onDownloadCSV={() =>
              downloadCSV(
                'rajinvestbox-inflation-projection.csv',
                ['Year', 'Future Equivalent Cost', 'Remaining Purchasing Power'],
                result.yearlyBreakdown.map((r) => [r.year, r.futureCost, r.purchasingPower])
              )
            }
          />
        </div>
      </div>
    </div>
  );
}

/* 17. PORTFOLIO ALLOCATION CALCULATOR */
const INITIAL_ASSETS: PortfolioAssetInput[] = [
  { id: 'eq', name: 'Domestic Equity', allocationPct: 50, expectedReturnPct: 11.5, color: '#087F5B' },
  { id: 'debt', name: 'Bonds & Fixed Income', allocationPct: 25, expectedReturnPct: 6.5, color: '#10A37F' },
  { id: 'intl', name: 'International Equity', allocationPct: 15, expectedReturnPct: 10.0, color: '#D6A84F' },
  { id: 'gold', name: 'Gold & Commodities', allocationPct: 5, expectedReturnPct: 7.5, color: '#B5872E' },
  { id: 'cash', name: 'Cash & Liquid Funds', allocationPct: 5, expectedReturnPct: 4.0, color: '#647F75' },
];

const RISK_PRESETS: Record<string, { label: string; weights: Record<string, number> }> = {
  conservative: {
    label: 'Conservative',
    weights: { eq: 20, debt: 50, intl: 5, gold: 10, cash: 15 },
  },
  moderate: {
    label: 'Moderate',
    weights: { eq: 40, debt: 35, intl: 10, gold: 10, cash: 5 },
  },
  growth: {
    label: 'Growth',
    weights: { eq: 50, debt: 25, intl: 15, gold: 5, cash: 5 },
  },
  aggressive: {
    label: 'Aggressive',
    weights: { eq: 65, debt: 10, intl: 20, gold: 5, cash: 0 },
  },
};

export function PortfolioAllocationCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [capital, setCapital] = useState(100000);
  const [horizon, setHorizon] = useState(10);
  const [assets, setAssets] = useState<PortfolioAssetInput[]>(INITIAL_ASSETS);

  const sym = getCurrencyConfig(currency).symbol;
  const result = useMemo(
    () => calculatePortfolioAllocation(capital, assets, horizon),
    [capital, assets, horizon]
  );

  const updateAsset = (id: string, patch: Partial<PortfolioAssetInput>) => {
    setAssets((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  };

  const applyPreset = (presetKey: string) => {
    const preset = RISK_PRESETS[presetKey];
    if (!preset) return;
    setAssets((prev) =>
      prev.map((a) => ({
        ...a,
        allocationPct: preset.weights[a.id] ?? 0,
      }))
    );
  };

  const autoNormalize = () => {
    const sum = assets.reduce((s, a) => s + Math.max(0, a.allocationPct), 0);
    if (sum <= 0) {
      applyPreset('growth');
      return;
    }
    let running = 0;
    setAssets((prev) =>
      prev.map((a, idx) => {
        if (idx === prev.length - 1) {
          return { ...a, allocationPct: Math.max(0, Math.round((100 - running) * 10) / 10) };
        }
        const normalized = Math.round(((Math.max(0, a.allocationPct) / sum) * 100) * 10) / 10;
        running += normalized;
        return { ...a, allocationPct: normalized };
      })
    );
  };

  const handleReset = () => {
    setCapital(100000);
    setHorizon(10);
    setAssets(INITIAL_ASSETS);
  };

  const summaryText = `RajInvestBox Portfolio Allocation\nTotal Capital: ${formatCurrency(capital, currency)} | Horizon: ${horizon} years\nWeighted Expected Return: ${formatPercent(result.weightedExpectedReturn)}\nIllustrative ${horizon}-Year Projected Value: ${formatCurrency(result.projected10YearValue, currency)}\n${result.allocations.map((a) => `- ${a.name}: ${a.allocationPct}% (${formatCurrency(a.amount, currency)})`).join('\n')}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-5"
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <NumericField
          id="port-capital"
          label="Total Portfolio Capital"
          value={capital}
          onChange={setCapital}
          min={1000}
          step={5000}
          sliderMax={5000000}
          sliderStep={10000}
          prefix={sym}
        />

        <NumericField
          id="port-horizon"
          label="Projection Horizon"
          value={horizon}
          onChange={setHorizon}
          min={1}
          max={40}
          step={1}
          sliderMax={30}
          suffix="Yrs"
        />

        <div>
          <span className="block text-xs font-semibold text-[#5A6E66] dark:text-[#97AFA5] mb-2">
            Illustrative Risk Templates (Educational)
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {Object.entries(RISK_PRESETS).map(([key, preset]) => (
              <button
                key={key}
                type="button"
                onClick={() => applyPreset(key)}
                className="py-2 px-2 rounded-lg bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337] hover:border-[#087F5B] text-xs font-medium text-[#152D27] dark:text-[#ECF6F2] transition-colors cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-2 border-t border-[#E0EBE4] dark:border-[#213D32]">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#152D27] dark:text-[#ECF6F2]">
              Asset Weights &amp; Expected Returns
            </span>
            <span
              className={`font-financial text-xs font-semibold ${
                result.isBalanced
                  ? 'text-[#087F5B] dark:text-[#10A37F]'
                  : 'text-red-600 dark:text-red-400'
              }`}
            >
              Total: {result.totalPercentage.toFixed(1)}%
            </span>
          </div>

          {!result.isBalanced && (
            <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 text-xs text-amber-800 dark:text-amber-300">
              <span>Weights should total 100%.</span>
              <button
                type="button"
                onClick={autoNormalize}
                className="underline font-semibold cursor-pointer whitespace-nowrap"
              >
                Auto-balance
              </button>
            </div>
          )}

          {assets.map((asset) => (
            <div
              key={asset.id}
              className="grid grid-cols-12 gap-2 items-center p-2.5 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#E0EBE4] dark:border-[#213D32]"
            >
              <div className="col-span-6 flex items-center gap-2 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-xs shrink-0"
                  style={{ backgroundColor: asset.color }}
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-[#152D27] dark:text-[#ECF6F2] truncate">
                  {asset.name}
                </span>
              </div>
              <div className="col-span-3">
                <label className="sr-only" htmlFor={`wt-${asset.id}`}>
                  {asset.name} weight %
                </label>
                <div className="relative">
                  <input
                    id={`wt-${asset.id}`}
                    type="number"
                    min={0}
                    max={100}
                    step={1}
                    value={asset.allocationPct}
                    onChange={(e) =>
                      updateAsset(asset.id, { allocationPct: Math.max(0, Number(e.target.value)) })
                    }
                    className="w-full h-8 pl-2 pr-5 rounded-lg bg-white dark:bg-[#142820] border border-[#DCE8E1] dark:border-[#244337] text-xs font-financial text-[#152D27] dark:text-[#ECF6F2]"
                  />
                  <span className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[10px] text-[#5A6E66]">
                    %
                  </span>
                </div>
              </div>
              <div className="col-span-3">
                <label className="sr-only" htmlFor={`ret-${asset.id}`}>
                  {asset.name} expected return %
                </label>
                <div className="relative">
                  <input
                    id={`ret-${asset.id}`}
                    type="number"
                    min={0}
                    max={30}
                    step={0.5}
                    value={asset.expectedReturnPct}
                    onChange={(e) =>
                      updateAsset(asset.id, { expectedReturnPct: Number(e.target.value) })
                    }
                    title="Expected annual return %"
                    className="w-full h-8 pl-2 pr-5 rounded-lg bg-white dark:bg-[#142820] border border-[#DCE8E1] dark:border-[#244337] text-xs font-financial text-[#152D27] dark:text-[#ECF6F2]"
                  />
                  <span className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[10px] text-[#5A6E66]">
                    r
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <FormActionButtons onReset={handleReset} />
      </form>

      <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ResultStat
            label="Weighted Expected Return"
            value={formatPercent(result.weightedExpectedReturn)}
            emphasis="primary"
            sublabel="Blended annual estimate"
          />
          <ResultStat
            label={`Projected ${horizon}-Yr Value`}
            value={formatCurrency(result.projected10YearValue, currency)}
            emphasis="accent"
            sublabel={`Starting: ${formatCurrency(capital, currency)}`}
          />
          <ResultStat
            label="Estimated Portfolio Gain"
            value={formatCurrency(result.projected10YearGain, currency)}
            sublabel={`Over ${horizon} years`}
          />
        </div>

        <SplitDonutChart
          title="Target Portfolio Capital Allocation"
          currency={currency}
          data={result.allocations.map((a) => ({
            name: `${a.name} (${a.allocationPct}%)`,
            value: Math.round(a.amount),
            color: a.color,
          }))}
        />

        <SimpleBarChart
          title={`Current Allocation vs. Projected ${horizon}-Year Asset Value`}
          data={result.allocations.map((a) => ({
            name: a.name.split(' ')[0],
            Allocated: Math.round(a.amount),
            Projected: Math.round(a.projected10Year),
          }))}
          xKey="name"
          currency={currency}
          bars={[
            { key: 'Allocated', name: 'Allocated Today', color: '#D6A84F' },
            { key: 'Projected', name: `Projected Yr ${horizon}`, color: '#087F5B' },
          ]}
        />

        <AssumptionsNote
          lines={[
            'Risk templates are strictly educational illustrations and not personalized asset-allocation advice.',
            'Projections compound each sleeve independently at its hypothetical return rate without periodic rebalancing or taxes.',
          ]}
        />

        <div className="mt-5">
          <ResultUtilityBar
            summaryText={summaryText}
            onDownloadCSV={() =>
              downloadCSV(
                'rajinvestbox-portfolio-allocation.csv',
                ['Asset Class', 'Weight (%)', 'Allocated Amount', 'Expected Return (%)', `Projected Year ${horizon}`],
                result.allocations.map((a) => [
                  a.name,
                  a.allocationPct,
                  Math.round(a.amount),
                  a.expectedReturnPct,
                  Math.round(a.projected10Year),
                ])
              )
            }
          />
        </div>
      </div>
    </div>
  );
}

/* 18. INVESTMENT GOAL CALCULATOR */
export function InvestmentGoalCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [targetToday, setTargetToday] = useState(2500000);
  const [years, setYears] = useState(12);
  const [expectedReturn, setExpectedReturn] = useState(11);
  const [inflationRate, setInflationRate] = useState(6);
  const [existingSavings, setExistingSavings] = useState(300000);

  const sym = getCurrencyConfig(currency).symbol;
  const result = useMemo(
    () =>
      calculateInvestmentGoal(
        targetToday,
        years,
        expectedReturn,
        inflationRate,
        existingSavings
      ),
    [targetToday, years, expectedReturn, inflationRate, existingSavings]
  );

  const handleReset = () => {
    setTargetToday(2500000);
    setYears(12);
    setExpectedReturn(11);
    setInflationRate(6);
    setExistingSavings(300000);
  };

  const summaryText = `RajInvestBox Investment Goal Plan\nGoal in Today's Value: ${formatCurrency(targetToday, currency)} | Horizon: ${years} years\nInflation-Adjusted Target (@ ${inflationRate}%): ${formatCurrency(result.inflationAdjustedGoal, currency)}\nExisting Savings Future Value: ${formatCurrency(result.existingSavingsFV, currency)}\nRequired Monthly SIP: ${formatCurrency(result.requiredMonthlySIP, currency)}\nEquivalent Lumpsum Today: ${formatCurrency(result.requiredLumpsumToday, currency)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-5"
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <NumericField
          id="goal-target"
          label="Goal Cost (Today's Value)"
          value={targetToday}
          onChange={setTargetToday}
          min={1000}
          step={50000}
          sliderMax={25000000}
          sliderStep={50000}
          prefix={sym}
        />

        <NumericField
          id="goal-years"
          label="Years Until Goal"
          value={years}
          onChange={setYears}
          min={1}
          max={40}
          step={1}
          sliderMax={30}
          suffix="Yrs"
        />

        <NumericField
          id="goal-return"
          label="Expected Annual Return"
          value={expectedReturn}
          onChange={setExpectedReturn}
          min={1}
          max={30}
          step={0.5}
          sliderMax={22}
          sliderStep={0.5}
          suffix="%"
        />

        <NumericField
          id="goal-inflation"
          label="Expected Annual Inflation"
          value={inflationRate}
          onChange={setInflationRate}
          min={0}
          max={15}
          step={0.25}
          sliderMax={12}
          sliderStep={0.25}
          suffix="%"
          helperText="Set 0% for fixed nominal goal"
        />

        <NumericField
          id="goal-existing"
          label="Existing Earmarked Savings"
          value={existingSavings}
          onChange={setExistingSavings}
          min={0}
          step={25000}
          sliderMax={10000000}
          sliderStep={25000}
          prefix={sym}
        />

        <FormActionButtons onReset={handleReset} />
      </form>

      <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ResultStat
            label="Required Monthly SIP"
            value={formatCurrency(result.requiredMonthlySIP, currency)}
            emphasis="primary"
            sublabel={`For ${years} years @ ${expectedReturn}% p.a.`}
          />
          <ResultStat
            label="Inflation-Adjusted Goal Target"
            value={formatCurrency(result.inflationAdjustedGoal, currency)}
            emphasis="accent"
            sublabel={`Future funding gap: ${formatCurrency(result.fundingGap, currency)}`}
          />
          <ResultStat
            label="Equivalent Lumpsum Needed Today"
            value={formatCurrency(result.requiredLumpsumToday, currency)}
            sublabel="Alternative to monthly SIP"
          />
          <ResultStat
            label="Existing Savings Future Value"
            value={formatCurrency(result.existingSavingsFV, currency)}
            sublabel={`Est. compounded returns: ${formatCurrency(result.estimatedReturns, currency)}`}
          />
        </div>

        <GrowthAreaChart
          title="Goal Funding Progress Over Time"
          data={result.yearlyBreakdown}
          xKey="label"
          currency={currency}
          series={[
            { key: 'totalValue', name: 'Projected Goal Corpus', color: '#087F5B' },
            { key: 'invested', name: 'Total Invested', color: '#D6A84F' },
          ]}
        />

        <AssumptionsNote
          lines={[
            `Adjusts today's goal of ${formatCurrency(targetToday, currency)} upward by ${inflationRate}% annually for ${years} years.`,
            'Solves beginning-of-month SIP required after compounding existing earmarked savings.',
            'Excludes taxes, fund expense ratios, and market return fluctuations.',
          ]}
        />

        <div className="mt-5">
          <ResultUtilityBar
            summaryText={summaryText}
            onDownloadCSV={() =>
              downloadCSV(
                'rajinvestbox-investment-goal.csv',
                ['Year', 'Total Invested', 'Estimated Returns', 'Projected Corpus'],
                result.yearlyBreakdown.map((r) => [r.year, r.invested, r.returns, r.totalValue])
              )
            }
          />
        </div>
      </div>
    </div>
  );
}
