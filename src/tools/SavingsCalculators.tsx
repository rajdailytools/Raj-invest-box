import React, { useMemo, useState } from 'react';
import {
  calculateCompoundInterest,
  calculateFD,
  calculatePPF,
  calculateRD,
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
  SplitDonutChart,
} from './CalculatorUI';

/* 11. COMPOUND INTEREST CALCULATOR */
export function CompoundInterestCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [principal, setPrincipal] = useState(25000);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(10);
  const [freq, setFreq] = useState(4);
  const [monthlyAdd, setMonthlyAdd] = useState(0);

  const sym = getCurrencyConfig(currency).symbol;
  const result = useMemo(
    () => calculateCompoundInterest(principal, rate, years, freq, monthlyAdd),
    [principal, rate, years, freq, monthlyAdd]
  );

  const handleReset = () => {
    setPrincipal(25000);
    setRate(8);
    setYears(10);
    setFreq(4);
    setMonthlyAdd(0);
  };

  const summaryText = `RajInvestBox Compound Interest Estimate\nPrincipal: ${formatCurrency(principal, currency)} | Monthly Addition: ${formatCurrency(monthlyAdd, currency)}\nNominal Rate: ${rate}% (${freq}×/yr) | EAR: ${formatPercent(result.effectiveAnnualRate)}\nDuration: ${years} years\nTotal Contributions: ${formatCurrency(result.totalContributions, currency)}\nTotal Compound Interest: ${formatCurrency(result.totalInterest, currency)}\nFinal Total Value: ${formatCurrency(result.totalValue, currency)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-5"
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <NumericField
          id="ci-principal"
          label="Initial Principal"
          value={principal}
          onChange={setPrincipal}
          min={0}
          step={1000}
          sliderMax={5000000}
          sliderStep={5000}
          prefix={sym}
        />

        <NumericField
          id="ci-monthly"
          label="Optional Monthly Addition"
          value={monthlyAdd}
          onChange={setMonthlyAdd}
          min={0}
          step={100}
          sliderMax={50000}
          sliderStep={250}
          prefix={sym}
        />

        <NumericField
          id="ci-rate"
          label="Annual Interest Rate"
          value={rate}
          onChange={setRate}
          min={0}
          max={30}
          step={0.1}
          sliderMax={25}
          sliderStep={0.25}
          suffix="%"
        />

        <NumericField
          id="ci-years"
          label="Compounding Period"
          value={years}
          onChange={setYears}
          min={1}
          max={50}
          step={1}
          sliderMax={40}
          suffix="Yrs"
        />

        <div>
          <label
            htmlFor="ci-freq"
            className="block text-sm font-medium text-[#152D27] dark:text-[#ECF6F2] mb-2"
          >
            Compounding Frequency
          </label>
          <select
            id="ci-freq"
            value={freq}
            onChange={(e) => setFreq(Number(e.target.value))}
            className="w-full h-11 px-3.5 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337] text-sm font-medium text-[#152D27] dark:text-[#ECF6F2]"
          >
            <option value={1}>Annually (1× / year)</option>
            <option value={2}>Half-Yearly (2× / year)</option>
            <option value={4}>Quarterly (4× / year)</option>
            <option value={12}>Monthly (12× / year)</option>
            <option value={365}>Daily (365× / year)</option>
          </select>
        </div>

        <FormActionButtons onReset={handleReset} />
      </form>

      <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ResultStat
            label="Total Contributions"
            value={formatCurrency(result.totalContributions, currency)}
            sublabel={`Effective Annual Rate: ${formatPercent(result.effectiveAnnualRate)}`}
          />
          <ResultStat
            label="Compound Interest Earned"
            value={formatCurrency(result.totalInterest, currency)}
            emphasis="primary"
            sublabel={`Over ${years} years`}
          />
          <ResultStat
            label="Final Accumulated Value"
            value={formatCurrency(result.totalValue, currency)}
            emphasis="accent"
          />
        </div>

        <GrowthAreaChart
          title="Compound Interest Growth Curve"
          data={result.yearlyBreakdown}
          xKey="label"
          currency={currency}
          series={[
            { key: 'totalValue', name: 'Accumulated Value', color: '#087F5B' },
            { key: 'invested', name: 'Total Contributions', color: '#D6A84F' },
          ]}
        />

        <SplitDonutChart
          title="Principal vs. Compound Interest Share"
          currency={currency}
          data={[
            { name: 'Total Contributions', value: Math.round(result.totalContributions), color: '#D6A84F' },
            { name: 'Compound Interest', value: Math.max(0, Math.round(result.totalInterest)), color: '#087F5B' },
          ]}
        />

        <AssumptionsNote
          lines={[
            `Nominal annual rate ${rate}% compounded ${freq}× per year equals an Effective Annual Rate (EAR) of ${formatPercent(result.effectiveAnnualRate)}.`,
            'Assumes interest remains reinvested and excludes taxes on interest income.',
          ]}
        />

        <div className="mt-5">
          <ResultUtilityBar
            summaryText={summaryText}
            onDownloadCSV={() =>
              downloadCSV(
                'rajinvestbox-compound-interest.csv',
                ['Year', 'Total Contributions', 'Compound Interest', 'Total Value'],
                result.yearlyBreakdown.map((r) => [r.year, r.invested, r.returns, r.totalValue])
              )
            }
          />
        </div>
      </div>
    </div>
  );
}

/* 12. FD CALCULATOR */
export function FDCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [deposit, setDeposit] = useState(500000);
  const [rate, setRate] = useState(7.25);
  const [years, setYears] = useState(5);
  const [freq, setFreq] = useState(4);

  const sym = getCurrencyConfig(currency).symbol;
  const result = useMemo(
    () => calculateFD(deposit, rate, years, freq),
    [deposit, rate, years, freq]
  );

  const handleReset = () => {
    setDeposit(500000);
    setRate(7.25);
    setYears(5);
    setFreq(4);
  };

  const summaryText = `RajInvestBox FD Estimate\nDeposit Principal: ${formatCurrency(deposit, currency)}\nInterest Rate: ${rate}% p.a. | Tenure: ${years} years\nPre-Tax Interest Earned: ${formatCurrency(result.interestEarned, currency)}\nMaturity Value: ${formatCurrency(result.maturityValue, currency)} (Effective Yield: ${formatPercent(result.effectiveAnnualYield)})`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-5"
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <NumericField
          id="fd-deposit"
          label="Fixed Deposit Amount"
          value={deposit}
          onChange={setDeposit}
          min={1000}
          step={10000}
          sliderMax={10000000}
          sliderStep={25000}
          prefix={sym}
        />

        <NumericField
          id="fd-rate"
          label="Annual FD Interest Rate"
          value={rate}
          onChange={setRate}
          min={0.5}
          max={15}
          step={0.05}
          sliderMax={12}
          sliderStep={0.1}
          suffix="%"
        />

        <NumericField
          id="fd-years"
          label="Deposit Tenure"
          value={years}
          onChange={setYears}
          min={0.5}
          max={25}
          step={0.5}
          sliderMax={20}
          sliderStep={0.5}
          suffix="Yrs"
        />

        <div>
          <label
            htmlFor="fd-freq"
            className="block text-sm font-medium text-[#152D27] dark:text-[#ECF6F2] mb-2"
          >
            Interest Compounding
          </label>
          <select
            id="fd-freq"
            value={freq}
            onChange={(e) => setFreq(Number(e.target.value))}
            className="w-full h-11 px-3.5 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337] text-sm font-medium text-[#152D27] dark:text-[#ECF6F2]"
          >
            <option value={4}>Quarterly (Standard Bank FD)</option>
            <option value={12}>Monthly</option>
            <option value={2}>Half-Yearly</option>
            <option value={1}>Annually</option>
          </select>
        </div>

        <FormActionButtons onReset={handleReset} />
      </form>

      <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ResultStat
            label="Deposit Principal"
            value={formatCurrency(result.investedAmount, currency)}
            sublabel={`${years}-year tenure`}
          />
          <ResultStat
            label="Estimated Interest"
            value={formatCurrency(result.interestEarned, currency)}
            emphasis="primary"
            sublabel={`Effective yield: ${formatPercent(result.effectiveAnnualYield)}`}
          />
          <ResultStat
            label="Estimated Maturity Value"
            value={formatCurrency(result.maturityValue, currency)}
            emphasis="accent"
            sublabel="Pre-tax cumulative payout"
          />
        </div>

        <GrowthAreaChart
          title="Fixed Deposit Maturity Progression"
          data={result.yearlyBreakdown}
          xKey="label"
          currency={currency}
          series={[
            { key: 'totalValue', name: 'Maturity Value', color: '#087F5B' },
            { key: 'invested', name: 'Principal Deposit', color: '#D6A84F' },
          ]}
        />

        <AssumptionsNote
          lines={[
            `Cumulative deposit compounded ${freq}× per year at ${rate}% p.a. without premature withdrawal.`,
            'Displayed values are pre-tax; TDS or slab-rate interest taxation applies based on local rules.',
          ]}
        />

        <div className="mt-5">
          <ResultUtilityBar
            summaryText={summaryText}
            onDownloadCSV={() =>
              downloadCSV(
                'rajinvestbox-fd-schedule.csv',
                ['Year', 'Principal', 'Interest Earned', 'Cumulative Value'],
                result.yearlyBreakdown.map((r) => [r.year, r.invested, r.returns, r.totalValue])
              )
            }
          />
        </div>
      </div>
    </div>
  );
}

/* 13. RD CALCULATOR */
export function RDCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [monthly, setMonthly] = useState(5000);
  const [rate, setRate] = useState(7.0);
  const [years, setYears] = useState(5);

  const sym = getCurrencyConfig(currency).symbol;
  const result = useMemo(() => calculateRD(monthly, rate, years), [monthly, rate, years]);

  const handleReset = () => {
    setMonthly(5000);
    setRate(7.0);
    setYears(5);
  };

  const summaryText = `RajInvestBox RD Estimate\nMonthly Deposit: ${formatCurrency(monthly, currency)}\nInterest Rate: ${rate}% p.a. (Quarterly Compounding)\nTenure: ${years} years (${years * 12} months)\nTotal Deposited: ${formatCurrency(result.totalDeposited, currency)}\nEstimated Interest: ${formatCurrency(result.interestEarned, currency)}\nMaturity Value: ${formatCurrency(result.maturityValue, currency)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-5"
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <NumericField
          id="rd-monthly"
          label="Monthly Recurring Deposit"
          value={monthly}
          onChange={setMonthly}
          min={100}
          step={500}
          sliderMax={100000}
          sliderStep={500}
          prefix={sym}
        />

        <NumericField
          id="rd-rate"
          label="Annual RD Interest Rate"
          value={rate}
          onChange={setRate}
          min={0.5}
          max={15}
          step={0.05}
          sliderMax={12}
          sliderStep={0.1}
          suffix="%"
        />

        <NumericField
          id="rd-years"
          label="Deposit Tenure"
          value={years}
          onChange={setYears}
          min={1}
          max={15}
          step={1}
          sliderMax={10}
          suffix="Yrs"
        />

        <FormActionButtons onReset={handleReset} />
      </form>

      <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ResultStat
            label="Total Deposited"
            value={formatCurrency(result.totalDeposited, currency)}
            sublabel={`${years * 12} monthly deposits`}
          />
          <ResultStat
            label="Estimated Interest"
            value={formatCurrency(result.interestEarned, currency)}
            emphasis="primary"
            sublabel="Quarterly compounded"
          />
          <ResultStat
            label="Estimated Maturity Value"
            value={formatCurrency(result.maturityValue, currency)}
            emphasis="accent"
            sublabel="Pre-tax maturity proceeds"
          />
        </div>

        <GrowthAreaChart
          title="Recurring Deposit Growth Over Time"
          data={result.yearlyBreakdown}
          xKey="label"
          currency={currency}
          series={[
            { key: 'totalValue', name: 'Maturity Balance', color: '#087F5B' },
            { key: 'invested', name: 'Total Deposited', color: '#D6A84F' },
          ]}
        />

        <AssumptionsNote
          lines={[
            'Applies standard institutional quarterly compounding to each monthly installment for its remaining months until maturity.',
            'Assumes timely monthly deposits with zero missed installments and excludes applicable income tax.',
          ]}
        />

        <div className="mt-5">
          <ResultUtilityBar
            summaryText={summaryText}
            onDownloadCSV={() =>
              downloadCSV(
                'rajinvestbox-rd-schedule.csv',
                ['Year', 'Total Deposited', 'Interest Earned', 'Accumulated Value'],
                result.yearlyBreakdown.map((r) => [r.year, r.invested, r.returns, r.totalValue])
              )
            }
          />
        </div>
      </div>
    </div>
  );
}

/* 14. PPF CALCULATOR */
export function PPFCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [yearlyDeposit, setYearlyDeposit] = useState(150000);
  const [rate, setRate] = useState(7.1);
  const [years, setYears] = useState(15);

  const sym = getCurrencyConfig(currency).symbol;
  const result = useMemo(
    () => calculatePPF(yearlyDeposit, rate, years),
    [yearlyDeposit, rate, years]
  );

  const handleReset = () => {
    setYearlyDeposit(150000);
    setRate(7.1);
    setYears(15);
  };

  const summaryText = `RajInvestBox PPF Estimate\nAnnual Contribution: ${formatCurrency(yearlyDeposit, currency)}\nAssumed Rate: ${rate}% p.a. | Duration: ${years} years\nTotal Invested: ${formatCurrency(result.totalInvested, currency)}\nTotal Interest: ${formatCurrency(result.totalInterest, currency)}\nEstimated Maturity Value: ${formatCurrency(result.maturityValue, currency)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-5"
      >
        <CurrencySelect value={currency} onChange={setCurrency} />

        <NumericField
          id="ppf-yearly"
          label="Yearly PPF Investment"
          value={yearlyDeposit}
          onChange={setYearlyDeposit}
          min={500}
          step={5000}
          sliderMax={300000}
          sliderStep={5000}
          prefix={sym}
          helperText="India statutory cap: ₹1,50,000/yr"
        />

        <NumericField
          id="ppf-rate"
          label="Expected PPF Interest Rate (p.a.)"
          value={rate}
          onChange={setRate}
          min={1}
          max={12}
          step={0.1}
          sliderMax={10}
          sliderStep={0.1}
          suffix="%"
        />

        <NumericField
          id="ppf-years"
          label="Investment Duration"
          value={years}
          onChange={setYears}
          min={15}
          max={50}
          step={5}
          sliderMax={35}
          sliderStep={5}
          suffix="Yrs"
          helperText="15 yrs + 5-yr extensions"
        />

        <FormActionButtons onReset={handleReset} />
      </form>

      <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ResultStat
            label="Total Invested"
            value={formatCurrency(result.totalInvested, currency)}
            sublabel={`${years} annual contributions`}
          />
          <ResultStat
            label="Estimated Total Interest"
            value={formatCurrency(result.totalInterest, currency)}
            emphasis="primary"
            sublabel="Annual compounding"
          />
          <ResultStat
            label="Estimated Maturity Value"
            value={formatCurrency(result.maturityValue, currency)}
            emphasis="accent"
            sublabel={`${(result.totalInvested > 0 ? result.maturityValue / result.totalInvested : 0).toFixed(2)}× total deposit`}
          />
        </div>

        <GrowthAreaChart
          title="PPF Corpus Accumulation Schedule"
          data={result.yearlyBreakdown}
          xKey="label"
          currency={currency}
          series={[
            { key: 'totalValue', name: 'PPF Balance', color: '#087F5B' },
            { key: 'invested', name: 'Total Deposited', color: '#D6A84F' },
          ]}
        />

        <AssumptionsNote
          lines={[
            `Assumes annual deposits made at the beginning of each fiscal year earning ${rate}% annual compound interest.`,
            'PPF interest rates are notified periodically by government policy and may vary over a 15+ year tenure.',
          ]}
        />

        <div className="mt-5">
          <ResultUtilityBar
            summaryText={summaryText}
            onDownloadCSV={() =>
              downloadCSV(
                'rajinvestbox-ppf-schedule.csv',
                ['Year', 'Total Invested', 'Accumulated Interest', 'Year-End Balance'],
                result.yearlyBreakdown.map((r) => [r.year, r.invested, r.returns, r.totalValue])
              )
            }
          />
        </div>
      </div>
    </div>
  );
}
