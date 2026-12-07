export interface YearlyPoint {
  year: number;
  label: string;
  invested: number;
  returns: number;
  totalValue: number;
  secondaryValue?: number;
}

export interface SIPResult {
  investedAmount: number;
  estimatedReturns: number;
  totalValue: number;
  wealthMultiplier: number;
  yearlyBreakdown: YearlyPoint[];
}

/**
 * SIP Calculator
 * Standard monthly periodic investment model.
 * Supports beginning-of-month (annuity due) and end-of-month (ordinary annuity) plus optional annual step-up.
 */
export function calculateSIP(
  monthlyInvestment: number,
  annualReturnRate: number,
  years: number,
  stepUpPercent = 0,
  timing: 'beginning' | 'end' = 'beginning'
): SIPResult {
  const safeMonthly = Math.max(0, monthlyInvestment);
  const safeYears = Math.max(1, Math.round(years));
  const monthlyRate = annualReturnRate / 100 / 12;
  const stepUpFactor = 1 + Math.max(0, stepUpPercent) / 100;

  let balance = 0;
  let totalInvested = 0;
  let currentMonthly = safeMonthly;
  const yearlyBreakdown: YearlyPoint[] = [];

  for (let y = 1; y <= safeYears; y++) {
    for (let m = 1; m <= 12; m++) {
      if (timing === 'beginning') {
        balance = (balance + currentMonthly) * (1 + monthlyRate);
      } else {
        balance = balance * (1 + monthlyRate) + currentMonthly;
      }
      totalInvested += currentMonthly;
    }

    const estReturns = balance - totalInvested;
    yearlyBreakdown.push({
      year: y,
      label: `Yr ${y}`,
      invested: Math.round(totalInvested),
      returns: Math.round(estReturns),
      totalValue: Math.round(balance),
    });

    currentMonthly = currentMonthly * stepUpFactor;
  }

  const estimatedReturns = balance - totalInvested;
  return {
    investedAmount: totalInvested,
    estimatedReturns,
    totalValue: balance,
    wealthMultiplier: totalInvested > 0 ? balance / totalInvested : 0,
    yearlyBreakdown,
  };
}

export interface SWPResult {
  initialInvestment: number;
  totalWithdrawn: number;
  finalBalance: number;
  totalValueGenerated: number;
  netGain: number;
  depletedAtMonth: number | null;
  yearlyBreakdown: YearlyPoint[];
}

/**
 * SWP Calculator
 * Monthly compounding at r/12 with end-of-month withdrawal.
 */
export function calculateSWP(
  initialInvestment: number,
  monthlyWithdrawal: number,
  annualReturnRate: number,
  years: number
): SWPResult {
  const safeInitial = Math.max(0, initialInvestment);
  const safeWithdrawal = Math.max(0, monthlyWithdrawal);
  const safeYears = Math.max(1, Math.round(years));
  const monthlyRate = annualReturnRate / 100 / 12;

  let balance = safeInitial;
  let totalWithdrawn = 0;
  let depletedAtMonth: number | null = null;
  const yearlyBreakdown: YearlyPoint[] = [];

  for (let y = 1; y <= safeYears; y++) {
    for (let m = 1; m <= 12; m++) {
      const monthIndex = (y - 1) * 12 + m;
      if (balance <= 0) {
        if (depletedAtMonth === null) depletedAtMonth = monthIndex;
        continue;
      }
      balance = balance * (1 + monthlyRate);
      if (balance >= safeWithdrawal) {
        balance -= safeWithdrawal;
        totalWithdrawn += safeWithdrawal;
      } else {
        totalWithdrawn += balance;
        balance = 0;
        if (depletedAtMonth === null) depletedAtMonth = monthIndex;
      }
    }

    yearlyBreakdown.push({
      year: y,
      label: `Yr ${y}`,
      invested: Math.round(totalWithdrawn),
      returns: Math.round(Math.max(0, balance + totalWithdrawn - safeInitial)),
      totalValue: Math.round(balance),
    });
  }

  const totalValueGenerated = totalWithdrawn + balance;
  return {
    initialInvestment: safeInitial,
    totalWithdrawn,
    finalBalance: balance,
    totalValueGenerated,
    netGain: totalValueGenerated - safeInitial,
    depletedAtMonth,
    yearlyBreakdown,
  };
}

export interface LumpsumResult {
  investedAmount: number;
  estimatedReturns: number;
  totalValue: number;
  absoluteReturnPct: number;
  yearlyBreakdown: YearlyPoint[];
}

/**
 * Lumpsum Calculator
 * FV = P * (1 + r/n)^(n*t)
 */
export function calculateLumpsum(
  principal: number,
  annualReturnRate: number,
  years: number,
  compoundingPerYear = 1
): LumpsumResult {
  const P = Math.max(0, principal);
  const r = annualReturnRate / 100;
  const n = Math.max(1, compoundingPerYear);
  const safeYears = Math.max(1, years);
  const fullYears = Math.ceil(safeYears);

  const yearlyBreakdown: YearlyPoint[] = [];
  for (let y = 1; y <= fullYears; y++) {
    const t = y === fullYears ? safeYears : y;
    const val = P * Math.pow(1 + r / n, n * t);
    yearlyBreakdown.push({
      year: y,
      label: `Yr ${Number.isInteger(t) ? t : t.toFixed(1)}`,
      invested: Math.round(P),
      returns: Math.round(val - P),
      totalValue: Math.round(val),
    });
  }

  const totalValue = P * Math.pow(1 + r / n, n * safeYears);
  const estimatedReturns = totalValue - P;

  return {
    investedAmount: P,
    estimatedReturns,
    totalValue,
    absoluteReturnPct: P > 0 ? (estimatedReturns / P) * 100 : 0,
    yearlyBreakdown,
  };
}

export interface MutualFundReturnResult {
  investedAmount: number;
  grossTotalValue: number;
  netTotalValue: number;
  estimatedReturns: number;
  expenseDrag: number;
  effectiveNetRate: number;
  yearlyBreakdown: YearlyPoint[];
}

/**
 * Mutual Fund Return Calculator
 * Supports SIP, Lumpsum, or Combined with Expense Ratio (TER) drag comparison.
 */
export function calculateMutualFundReturn(
  mode: 'sip' | 'lumpsum' | 'combined',
  lumpsumAmount: number,
  monthlySip: number,
  expectedGrossReturn: number,
  expenseRatio: number,
  years: number
): MutualFundReturnResult {
  const safeYears = Math.max(1, Math.round(years));
  const lump = mode === 'sip' ? 0 : Math.max(0, lumpsumAmount);
  const sip = mode === 'lumpsum' ? 0 : Math.max(0, monthlySip);
  const netAnnualRate = expectedGrossReturn - Math.max(0, expenseRatio);

  const grossMonthlyRate = expectedGrossReturn / 100 / 12;
  const netMonthlyRate = netAnnualRate / 100 / 12;

  let grossBal = lump;
  let netBal = lump;
  let invested = lump;
  const yearlyBreakdown: YearlyPoint[] = [];

  for (let y = 1; y <= safeYears; y++) {
    for (let m = 1; m <= 12; m++) {
      grossBal = (grossBal + sip) * (1 + grossMonthlyRate);
      netBal = (netBal + sip) * (1 + netMonthlyRate);
      invested += sip;
    }
    yearlyBreakdown.push({
      year: y,
      label: `Yr ${y}`,
      invested: Math.round(invested),
      returns: Math.round(netBal - invested),
      totalValue: Math.round(netBal),
      secondaryValue: Math.round(grossBal),
    });
  }

  return {
    investedAmount: invested,
    grossTotalValue: grossBal,
    netTotalValue: netBal,
    estimatedReturns: netBal - invested,
    expenseDrag: Math.max(0, grossBal - netBal),
    effectiveNetRate: netAnnualRate,
    yearlyBreakdown,
  };
}

export interface CashFlowEntry {
  id: string;
  date: string; // YYYY-MM-DD
  amount: number; // Negative = outflow/investment, Positive = inflow/redemption
  note?: string;
}

export interface XIRRResult {
  xirrPercent: number | null;
  totalInvested: number;
  totalRedeemed: number;
  netGain: number;
  absoluteReturnPct: number;
  durationDays: number;
  error?: string;
}

/**
 * XIRR Calculator
 * Solves sum( CF_i / (1 + r)^((d_i - d_0)/365) ) = 0
 * Uses Newton-Raphson with safe Bisection fallback over [-0.9999, 100].
 */
export function calculateXIRR(entries: CashFlowEntry[]): XIRRResult {
  const valid = entries
    .filter((e) => e.date && Number.isFinite(e.amount) && e.amount !== 0)
    .map((e) => ({
      time: new Date(`${e.date}T00:00:00Z`).getTime(),
      amount: e.amount,
    }))
    .filter((e) => !Number.isNaN(e.time))
    .sort((a, b) => a.time - b.time);

  const totalInvested = valid.filter((e) => e.amount < 0).reduce((s, e) => s + Math.abs(e.amount), 0);
  const totalRedeemed = valid.filter((e) => e.amount > 0).reduce((s, e) => s + e.amount, 0);
  const netGain = totalRedeemed - totalInvested;
  const absoluteReturnPct = totalInvested > 0 ? (netGain / totalInvested) * 100 : 0;

  if (valid.length < 2) {
    return {
      xirrPercent: null,
      totalInvested,
      totalRedeemed,
      netGain,
      absoluteReturnPct,
      durationDays: 0,
      error: 'Enter at least two dated cash flows (one investment and one redemption/current value).',
    };
  }

  const hasNeg = valid.some((v) => v.amount < 0);
  const hasPos = valid.some((v) => v.amount > 0);
  if (!hasNeg || !hasPos) {
    return {
      xirrPercent: null,
      totalInvested,
      totalRedeemed,
      netGain,
      absoluteReturnPct,
      durationDays: 0,
      error: 'XIRR requires at least one negative cash flow (investment) and one positive cash flow (redemption or current value).',
    };
  }

  const t0 = valid[0].time;
  const tLast = valid[valid.length - 1].time;
  const durationDays = Math.round((tLast - t0) / (1000 * 60 * 60 * 24));
  if (durationDays <= 0) {
    return {
      xirrPercent: null,
      totalInvested,
      totalRedeemed,
      netGain,
      absoluteReturnPct,
      durationDays: 0,
      error: 'Cash flows must span at least two different dates.',
    };
  }

  const flows = valid.map((v) => ({
    amount: v.amount,
    years: (v.time - t0) / (1000 * 60 * 60 * 24 * 365),
  }));

  const npv = (rate: number) =>
    flows.reduce((sum, f) => sum + f.amount / Math.pow(1 + rate, f.years), 0);

  const dNpv = (rate: number) =>
    flows.reduce(
      (sum, f) => sum - (f.years * f.amount) / Math.pow(1 + rate, f.years + 1),
      0
    );

  // Attempt Newton-Raphson from multiple sensible starting guesses
  const guesses = [0.12, 0.0, 0.35, -0.25, 0.75];
  for (const guess of guesses) {
    let rate = guess;
    for (let iter = 0; iter < 100; iter++) {
      if (rate <= -0.999999) break;
      const fVal = npv(rate);
      if (Math.abs(fVal) < 1e-7) {
        return {
          xirrPercent: rate * 100,
          totalInvested,
          totalRedeemed,
          netGain,
          absoluteReturnPct,
          durationDays,
        };
      }
      const dfVal = dNpv(rate);
      if (!Number.isFinite(dfVal) || Math.abs(dfVal) < 1e-12) break;
      const next = rate - fVal / dfVal;
      if (!Number.isFinite(next) || next <= -0.999999 || next > 500) break;
      if (Math.abs(next - rate) < 1e-8) {
        return {
          xirrPercent: next * 100,
          totalInvested,
          totalRedeemed,
          netGain,
          absoluteReturnPct,
          durationDays,
        };
      }
      rate = next;
    }
  }

  // Bisection fallback across bracketed ranges
  const grid = [-0.999, -0.9, -0.75, -0.5, -0.25, -0.1, 0, 0.1, 0.25, 0.5, 1, 2, 5, 10, 50];
  for (let i = 0; i < grid.length - 1; i++) {
    let low = grid[i];
    let high = grid[i + 1];
    let fLow = npv(low);
    const fHigh = npv(high);
    if (fLow * fHigh <= 0) {
      for (let iter = 0; iter < 120; iter++) {
        const mid = (low + high) / 2;
        const fMid = npv(mid);
        if (Math.abs(fMid) < 1e-7 || Math.abs(high - low) < 1e-9) {
          return {
            xirrPercent: mid * 100,
            totalInvested,
            totalRedeemed,
            netGain,
            absoluteReturnPct,
            durationDays,
          };
        }
        if (fLow * fMid <= 0) {
          high = mid;
        } else {
          low = mid;
          fLow = fMid;
        }
      }
    }
  }

  return {
    xirrPercent: null,
    totalInvested,
    totalRedeemed,
    netGain,
    absoluteReturnPct,
    durationDays,
    error: 'Unable to converge on a single XIRR rate for these cash flows. Verify signs and dates.',
  };
}

export interface StockTranche {
  id: string;
  quantity: number;
  price: number;
}

export interface StockAverageResult {
  totalQuantity: number;
  totalInvested: number;
  averagePrice: number;
  currentValue: number | null;
  unrealizedPnL: number | null;
  unrealizedPnLPct: number | null;
  breakevenMovePct: number | null;
}

export function calculateStockAverage(
  tranches: StockTranche[],
  currentMarketPrice?: number
): StockAverageResult {
  const valid = tranches.filter((t) => t.quantity > 0 && t.price >= 0);
  const totalQuantity = valid.reduce((s, t) => s + t.quantity, 0);
  const totalInvested = valid.reduce((s, t) => s + t.quantity * t.price, 0);
  const averagePrice = totalQuantity > 0 ? totalInvested / totalQuantity : 0;

  let currentValue: number | null = null;
  let unrealizedPnL: number | null = null;
  let unrealizedPnLPct: number | null = null;
  let breakevenMovePct: number | null = null;

  if (currentMarketPrice !== undefined && currentMarketPrice > 0 && totalQuantity > 0) {
    currentValue = currentMarketPrice * totalQuantity;
    unrealizedPnL = currentValue - totalInvested;
    unrealizedPnLPct = totalInvested > 0 ? (unrealizedPnL / totalInvested) * 100 : 0;
    breakevenMovePct = ((averagePrice - currentMarketPrice) / currentMarketPrice) * 100;
  }

  return {
    totalQuantity,
    totalInvested,
    averagePrice,
    currentValue,
    unrealizedPnL,
    unrealizedPnLPct,
    breakevenMovePct,
  };
}

export interface StockPnLResult {
  buyValue: number;
  sellValue: number;
  grossPnL: number;
  totalCharges: number;
  netPnL: number;
  roiPercent: number;
  breakevenPrice: number;
}

export function calculateStockPnL(
  buyPrice: number,
  sellPrice: number,
  quantity: number,
  brokeragePercent: number,
  flatFee: number,
  taxPercent: number
): StockPnLResult {
  const qty = Math.max(0, quantity);
  const buyValue = Math.max(0, buyPrice) * qty;
  const sellValue = Math.max(0, sellPrice) * qty;
  const grossPnL = sellValue - buyValue;

  const brokerage = ((buyValue + sellValue) * Math.max(0, brokeragePercent)) / 100 + Math.max(0, flatFee);
  const taxes = (sellValue * Math.max(0, taxPercent)) / 100;
  const totalCharges = brokerage + taxes;
  const netPnL = grossPnL - totalCharges;
  const totalOutlay = buyValue + totalCharges;
  const roiPercent = buyValue > 0 ? (netPnL / buyValue) * 100 : 0;
  const breakevenPrice = qty > 0 ? totalOutlay / qty : 0;

  return {
    buyValue,
    sellValue,
    grossPnL,
    totalCharges,
    netPnL,
    roiPercent,
    breakevenPrice,
  };
}

export interface DividendYieldResult {
  dividendYieldPct: number;
  annualDividendIncome: number;
  monthlyEquivalent: number;
  tenYearTotalDividends: number;
  year10YieldOnCost: number;
  yearlyProjection: { year: string; annualDividend: number; yieldOnCost: number }[];
}

export function calculateDividendYield(
  annualDividendPerShare: number,
  sharePrice: number,
  sharesOwned: number,
  annualDividendGrowthPct: number
): DividendYieldResult {
  const safePrice = Math.max(0, sharePrice);
  const safeDiv = Math.max(0, annualDividendPerShare);
  const safeShares = Math.max(0, sharesOwned);
  const growth = annualDividendGrowthPct / 100;

  const dividendYieldPct = safePrice > 0 ? (safeDiv / safePrice) * 100 : 0;
  const annualDividendIncome = safeDiv * safeShares;
  const monthlyEquivalent = annualDividendIncome / 12;

  const yearlyProjection: { year: string; annualDividend: number; yieldOnCost: number }[] = [];
  let total10 = 0;
  let y10Yoc = dividendYieldPct;

  for (let y = 1; y <= 10; y++) {
    const divPerShare = safeDiv * Math.pow(1 + growth, y - 1);
    const income = divPerShare * safeShares;
    const yoc = safePrice > 0 ? (divPerShare / safePrice) * 100 : 0;
    total10 += income;
    if (y === 10) y10Yoc = yoc;
    yearlyProjection.push({
      year: `Yr ${y}`,
      annualDividend: Math.round(income * 100) / 100,
      yieldOnCost: Math.round(yoc * 100) / 100,
    });
  }

  return {
    dividendYieldPct,
    annualDividendIncome,
    monthlyEquivalent,
    tenYearTotalDividends: total10,
    year10YieldOnCost: y10Yoc,
    yearlyProjection,
  };
}

export interface CAGRResult {
  cagrPercent: number;
  absoluteGain: number;
  absoluteReturnPct: number;
  growthMultiple: number;
  yearlyTrajectory: YearlyPoint[];
}

export function calculateCAGR(
  beginningValue: number,
  endingValue: number,
  years: number
): CAGRResult {
  const start = Math.max(0, beginningValue);
  const end = Math.max(0, endingValue);
  const safeYears = Math.max(0.1, years);

  const cagr = start > 0 && end >= 0 ? Math.pow(end / start, 1 / safeYears) - 1 : 0;
  const absoluteGain = end - start;
  const absoluteReturnPct = start > 0 ? (absoluteGain / start) * 100 : 0;
  const growthMultiple = start > 0 ? end / start : 0;

  const steps = Math.min(40, Math.max(2, Math.ceil(safeYears)));
  const yearlyTrajectory: YearlyPoint[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * safeYears;
    const projected = start * Math.pow(1 + cagr, t);
    yearlyTrajectory.push({
      year: i,
      label: i === 0 ? 'Start' : `Yr ${Number.isInteger(t) ? t : t.toFixed(1)}`,
      invested: Math.round(start),
      returns: Math.round(projected - start),
      totalValue: Math.round(projected),
    });
  }

  return {
    cagrPercent: cagr * 100,
    absoluteGain,
    absoluteReturnPct,
    growthMultiple,
    yearlyTrajectory,
  };
}

export interface RiskRewardResult {
  riskPerShare: number;
  rewardPerShare: number;
  rewardToRiskRatio: number;
  minWinRatePct: number;
  maxCapitalRisk: number;
  suggestedShares: number;
  positionValue: number;
  potentialProfit: number;
  potentialLoss: number;
  isValidSetup: boolean;
  validationMessage?: string;
}

export function calculateRiskReward(
  direction: 'long' | 'short',
  entryPrice: number,
  stopLossPrice: number,
  targetPrice: number,
  accountCapital: number,
  riskPerTradePct: number
): RiskRewardResult {
  const riskPerShare = direction === 'long' ? entryPrice - stopLossPrice : stopLossPrice - entryPrice;
  const rewardPerShare = direction === 'long' ? targetPrice - entryPrice : entryPrice - targetPrice;

  if (entryPrice <= 0 || stopLossPrice <= 0 || targetPrice <= 0) {
    return {
      riskPerShare: 0,
      rewardPerShare: 0,
      rewardToRiskRatio: 0,
      minWinRatePct: 0,
      maxCapitalRisk: 0,
      suggestedShares: 0,
      positionValue: 0,
      potentialProfit: 0,
      potentialLoss: 0,
      isValidSetup: false,
      validationMessage: 'Entry, Stop-Loss, and Target prices must all be greater than zero.',
    };
  }

  if (riskPerShare <= 0) {
    return {
      riskPerShare: 0,
      rewardPerShare: Math.max(0, rewardPerShare),
      rewardToRiskRatio: 0,
      minWinRatePct: 0,
      maxCapitalRisk: 0,
      suggestedShares: 0,
      positionValue: 0,
      potentialProfit: 0,
      potentialLoss: 0,
      isValidSetup: false,
      validationMessage:
        direction === 'long'
          ? 'For a Long trade, Stop-Loss must be below Entry Price.'
          : 'For a Short trade, Stop-Loss must be above Entry Price.',
    };
  }

  if (rewardPerShare <= 0) {
    return {
      riskPerShare,
      rewardPerShare: 0,
      rewardToRiskRatio: 0,
      minWinRatePct: 0,
      maxCapitalRisk: 0,
      suggestedShares: 0,
      positionValue: 0,
      potentialProfit: 0,
      potentialLoss: 0,
      isValidSetup: false,
      validationMessage:
        direction === 'long'
          ? 'For a Long trade, Target Price must be above Entry Price.'
          : 'For a Short trade, Target Price must be below Entry Price.',
    };
  }

  const rewardToRiskRatio = rewardPerShare / riskPerShare;
  const minWinRatePct = (1 / (1 + rewardToRiskRatio)) * 100;
  const maxCapitalRisk = (Math.max(0, accountCapital) * Math.max(0, riskPerTradePct)) / 100;
  const rawShares = riskPerShare > 0 ? Math.floor(maxCapitalRisk / riskPerShare) : 0;
  const maxAffordableShares = entryPrice > 0 ? Math.floor(Math.max(0, accountCapital) / entryPrice) : 0;
  const suggestedShares = Math.min(rawShares, maxAffordableShares);
  const positionValue = suggestedShares * entryPrice;
  const potentialLoss = suggestedShares * riskPerShare;
  const potentialProfit = suggestedShares * rewardPerShare;

  return {
    riskPerShare,
    rewardPerShare,
    rewardToRiskRatio,
    minWinRatePct,
    maxCapitalRisk,
    suggestedShares,
    positionValue,
    potentialProfit,
    potentialLoss,
    isValidSetup: true,
  };
}

export interface CompoundInterestResult {
  principal: number;
  totalContributions: number;
  totalInterest: number;
  totalValue: number;
  effectiveAnnualRate: number;
  yearlyBreakdown: YearlyPoint[];
}

export function calculateCompoundInterest(
  principal: number,
  annualRate: number,
  years: number,
  compoundingPerYear: number,
  monthlyContribution = 0
): CompoundInterestResult {
  const P = Math.max(0, principal);
  const r = annualRate / 100;
  const n = Math.max(1, compoundingPerYear);
  const safeYears = Math.max(1, Math.round(years));
  const extraMonthly = Math.max(0, monthlyContribution);

  const effectiveAnnualRate = (Math.pow(1 + r / n, n) - 1) * 100;
  const effectiveMonthlyRate = Math.pow(1 + r / n, n / 12) - 1;

  let balance = P;
  let totalContributed = P;
  const yearlyBreakdown: YearlyPoint[] = [];

  for (let y = 1; y <= safeYears; y++) {
    for (let m = 1; m <= 12; m++) {
      balance = balance * (1 + effectiveMonthlyRate) + extraMonthly;
      totalContributed += extraMonthly;
    }
    yearlyBreakdown.push({
      year: y,
      label: `Yr ${y}`,
      invested: Math.round(totalContributed),
      returns: Math.round(balance - totalContributed),
      totalValue: Math.round(balance),
    });
  }

  return {
    principal: P,
    totalContributions: totalContributed,
    totalInterest: balance - totalContributed,
    totalValue: balance,
    effectiveAnnualRate,
    yearlyBreakdown,
  };
}

export interface FDResult {
  investedAmount: number;
  interestEarned: number;
  maturityValue: number;
  effectiveAnnualYield: number;
  yearlyBreakdown: YearlyPoint[];
}

export function calculateFD(
  depositAmount: number,
  annualInterestRate: number,
  years: number,
  compoundingPerYear = 4
): FDResult {
  const P = Math.max(0, depositAmount);
  const r = annualInterestRate / 100;
  const n = Math.max(1, compoundingPerYear);
  const safeYears = Math.max(0.25, years);

  const maturityValue = P * Math.pow(1 + r / n, n * safeYears);
  const interestEarned = maturityValue - P;
  const effectiveAnnualYield = (Math.pow(1 + r / n, n) - 1) * 100;

  const steps = Math.max(1, Math.ceil(safeYears));
  const yearlyBreakdown: YearlyPoint[] = [];
  for (let y = 1; y <= steps; y++) {
    const t = y === steps ? safeYears : y;
    const val = P * Math.pow(1 + r / n, n * t);
    yearlyBreakdown.push({
      year: y,
      label: `Yr ${Number.isInteger(t) ? t : t.toFixed(1)}`,
      invested: Math.round(P),
      returns: Math.round(val - P),
      totalValue: Math.round(val),
    });
  }

  return {
    investedAmount: P,
    interestEarned,
    maturityValue,
    effectiveAnnualYield,
    yearlyBreakdown,
  };
}

export interface RDResult {
  totalDeposited: number;
  interestEarned: number;
  maturityValue: number;
  yearlyBreakdown: YearlyPoint[];
}

/**
 * Standard Bank Recurring Deposit with quarterly compounding:
 * Each monthly deposit P compounds quarterly for its remaining duration m_i months:
 * FV_i = P * (1 + r/4)^(m_i / 3)
 */
export function calculateRD(
  monthlyDeposit: number,
  annualInterestRate: number,
  years: number
): RDResult {
  const P = Math.max(0, monthlyDeposit);
  const r = annualInterestRate / 100;
  const safeYears = Math.max(1, Math.round(years));
  const totalMonths = safeYears * 12;

  const valueAtMonth = (monthsElapsed: number) => {
    let sum = 0;
    for (let k = 0; k < monthsElapsed; k++) {
      const remainingMonths = monthsElapsed - k;
      sum += P * Math.pow(1 + r / 4, remainingMonths / 3);
    }
    return sum;
  };

  const yearlyBreakdown: YearlyPoint[] = [];
  for (let y = 1; y <= safeYears; y++) {
    const m = y * 12;
    const deposited = P * m;
    const val = valueAtMonth(m);
    yearlyBreakdown.push({
      year: y,
      label: `Yr ${y}`,
      invested: Math.round(deposited),
      returns: Math.round(val - deposited),
      totalValue: Math.round(val),
    });
  }

  const maturityValue = valueAtMonth(totalMonths);
  const totalDeposited = P * totalMonths;

  return {
    totalDeposited,
    interestEarned: maturityValue - totalDeposited,
    maturityValue,
    yearlyBreakdown,
  };
}

export interface PPFResult {
  totalInvested: number;
  totalInterest: number;
  maturityValue: number;
  yearlyBreakdown: YearlyPoint[];
}

/**
 * PPF Calculator
 * Yearly compounding model where annual contribution earns interest each year.
 * Default duration is 15 years (extendable in 5-year blocks).
 */
export function calculatePPF(
  yearlyInvestment: number,
  annualInterestRate: number,
  years: number
): PPFResult {
  const P = Math.max(0, yearlyInvestment);
  const r = annualInterestRate / 100;
  const safeYears = Math.max(1, Math.round(years));

  let balance = 0;
  let invested = 0;
  const yearlyBreakdown: YearlyPoint[] = [];

  for (let y = 1; y <= safeYears; y++) {
    invested += P;
    const interest = (balance + P) * r;
    balance = balance + P + interest;
    yearlyBreakdown.push({
      year: y,
      label: `Yr ${y}`,
      invested: Math.round(invested),
      returns: Math.round(balance - invested),
      totalValue: Math.round(balance),
    });
  }

  return {
    totalInvested: invested,
    totalInterest: balance - invested,
    maturityValue: balance,
    yearlyBreakdown,
  };
}

export interface RetirementResult {
  yearsToRetirement: number;
  yearsInRetirement: number;
  monthlyExpenseAtRetirement: number;
  requiredCorpus: number;
  existingSavingsFutureValue: number;
  corpusGap: number;
  requiredMonthlySIP: number;
  yearlyProjection: { age: number; label: string; corpus: number; phase: 'Accumulation' | 'Retirement' }[];
}

export function calculateRetirement(
  currentAge: number,
  retirementAge: number,
  lifeExpectancy: number,
  currentMonthlyExpense: number,
  inflationRate: number,
  preRetirementReturn: number,
  postRetirementReturn: number,
  existingSavings: number
): RetirementResult {
  const yearsToRetirement = Math.max(1, Math.round(retirementAge - currentAge));
  const yearsInRetirement = Math.max(1, Math.round(lifeExpectancy - retirementAge));

  const inf = inflationRate / 100;
  const preR = preRetirementReturn / 100;
  const postR = postRetirementReturn / 100;

  // Inflation-adjusted monthly expense at the start of retirement
  const monthlyExpenseAtRetirement = currentMonthlyExpense * Math.pow(1 + inf, yearsToRetirement);
  const annualExpenseAtRetirement = monthlyExpenseAtRetirement * 12;

  // Real rate of return during retirement
  const realRate = (1 + postR) / (1 + inf) - 1;

  // Present value at retirement age of an inflation-growing annuity due
  let requiredCorpus: number;
  if (Math.abs(realRate) < 1e-6) {
    requiredCorpus = annualExpenseAtRetirement * yearsInRetirement;
  } else {
    requiredCorpus =
      annualExpenseAtRetirement *
      ((1 - Math.pow(1 + realRate, -yearsInRetirement)) / realRate) *
      (1 + realRate);
  }

  const existingSavingsFutureValue = Math.max(0, existingSavings) * Math.pow(1 + preR, yearsToRetirement);
  const corpusGap = Math.max(0, requiredCorpus - existingSavingsFutureValue);

  // Required Monthly SIP to accumulate corpusGap (beginning-of-month contributions)
  const monthlyPreR = preR / 12;
  const monthsToRetire = yearsToRetirement * 12;
  let requiredMonthlySIP = 0;
  if (corpusGap > 0) {
    if (Math.abs(monthlyPreR) < 1e-8) {
      requiredMonthlySIP = corpusGap / monthsToRetire;
    } else {
      const factor = ((Math.pow(1 + monthlyPreR, monthsToRetire) - 1) / monthlyPreR) * (1 + monthlyPreR);
      requiredMonthlySIP = corpusGap / factor;
    }
  }

  // Build full lifecycle corpus trajectory (accumulation + drawdown)
  const yearlyProjection: { age: number; label: string; corpus: number; phase: 'Accumulation' | 'Retirement' }[] = [];
  let corpus = Math.max(0, existingSavings);
  yearlyProjection.push({
    age: currentAge,
    label: `Age ${currentAge}`,
    corpus: Math.round(corpus),
    phase: 'Accumulation',
  });

  for (let y = 1; y <= yearsToRetirement; y++) {
    for (let m = 1; m <= 12; m++) {
      corpus = (corpus + requiredMonthlySIP) * (1 + monthlyPreR);
    }
    yearlyProjection.push({
      age: currentAge + y,
      label: `Age ${currentAge + y}`,
      corpus: Math.round(corpus),
      phase: 'Accumulation',
    });
  }

  let currentAnnualDraw = annualExpenseAtRetirement;
  for (let y = 1; y <= yearsInRetirement; y++) {
    corpus = Math.max(0, (corpus - currentAnnualDraw) * (1 + postR));
    currentAnnualDraw = currentAnnualDraw * (1 + inf);
    yearlyProjection.push({
      age: retirementAge + y,
      label: `Age ${retirementAge + y}`,
      corpus: Math.round(corpus),
      phase: 'Retirement',
    });
  }

  return {
    yearsToRetirement,
    yearsInRetirement,
    monthlyExpenseAtRetirement,
    requiredCorpus,
    existingSavingsFutureValue,
    corpusGap,
    requiredMonthlySIP,
    yearlyProjection,
  };
}

export interface InflationResult {
  currentAmount: number;
  futureCost: number;
  purchasingPower: number;
  totalIncrease: number;
  cumulativeInflationPct: number;
  purchasingPowerLossPct: number;
  yearlyBreakdown: { year: string; futureCost: number; purchasingPower: number }[];
}

export function calculateInflation(
  currentAmount: number,
  annualInflationRate: number,
  years: number
): InflationResult {
  const amt = Math.max(0, currentAmount);
  const inf = annualInflationRate / 100;
  const safeYears = Math.max(1, Math.round(years));

  const futureCost = amt * Math.pow(1 + inf, safeYears);
  const purchasingPower = amt / Math.pow(1 + inf, safeYears);
  const totalIncrease = futureCost - amt;
  const cumulativeInflationPct = amt > 0 ? ((futureCost - amt) / amt) * 100 : 0;
  const purchasingPowerLossPct = amt > 0 ? ((amt - purchasingPower) / amt) * 100 : 0;

  const yearlyBreakdown: { year: string; futureCost: number; purchasingPower: number }[] = [];
  for (let y = 0; y <= safeYears; y++) {
    yearlyBreakdown.push({
      year: y === 0 ? 'Today' : `Yr ${y}`,
      futureCost: Math.round(amt * Math.pow(1 + inf, y)),
      purchasingPower: Math.round(amt / Math.pow(1 + inf, y)),
    });
  }

  return {
    currentAmount: amt,
    futureCost,
    purchasingPower,
    totalIncrease,
    cumulativeInflationPct,
    purchasingPowerLossPct,
    yearlyBreakdown,
  };
}

export interface PortfolioAssetInput {
  id: string;
  name: string;
  allocationPct: number;
  expectedReturnPct: number;
  color: string;
}

export interface PortfolioAllocationResult {
  totalPercentage: number;
  isBalanced: boolean;
  weightedExpectedReturn: number;
  projected10YearValue: number;
  projected10YearGain: number;
  allocations: {
    id: string;
    name: string;
    allocationPct: number;
    amount: number;
    expectedReturnPct: number;
    projected10Year: number;
    color: string;
  }[];
}

export function calculatePortfolioAllocation(
  totalCapital: number,
  assets: PortfolioAssetInput[],
  horizonYears = 10
): PortfolioAllocationResult {
  const capital = Math.max(0, totalCapital);
  const totalPercentage = assets.reduce((s, a) => s + Math.max(0, a.allocationPct), 0);
  const isBalanced = Math.abs(totalPercentage - 100) < 0.01;

  const weightedExpectedReturn =
    totalPercentage > 0
      ? assets.reduce((s, a) => s + (Math.max(0, a.allocationPct) / totalPercentage) * a.expectedReturnPct, 0)
      : 0;

  const allocations = assets.map((a) => {
    const pct = Math.max(0, a.allocationPct);
    const amount = (capital * pct) / 100;
    const projected10Year = amount * Math.pow(1 + a.expectedReturnPct / 100, horizonYears);
    return {
      id: a.id,
      name: a.name,
      allocationPct: pct,
      amount,
      expectedReturnPct: a.expectedReturnPct,
      projected10Year,
      color: a.color,
    };
  });

  const projected10YearValue = allocations.reduce((s, a) => s + a.projected10Year, 0);

  return {
    totalPercentage,
    isBalanced,
    weightedExpectedReturn,
    projected10YearValue,
    projected10YearGain: projected10YearValue - capital,
    allocations,
  };
}

export interface InvestmentGoalResult {
  inflationAdjustedGoal: number;
  existingSavingsFV: number;
  fundingGap: number;
  requiredMonthlySIP: number;
  requiredLumpsumToday: number;
  totalSipContribution: number;
  estimatedReturns: number;
  yearlyBreakdown: YearlyPoint[];
}

export function calculateInvestmentGoal(
  targetGoalToday: number,
  years: number,
  expectedReturnRate: number,
  inflationRate: number,
  existingSavings: number
): InvestmentGoalResult {
  const safeYears = Math.max(1, Math.round(years));
  const r = expectedReturnRate / 100;
  const inf = Math.max(0, inflationRate) / 100;
  const existing = Math.max(0, existingSavings);

  const inflationAdjustedGoal = Math.max(0, targetGoalToday) * Math.pow(1 + inf, safeYears);
  const existingSavingsFV = existing * Math.pow(1 + r, safeYears);
  const fundingGap = Math.max(0, inflationAdjustedGoal - existingSavingsFV);

  const monthlyRate = r / 12;
  const months = safeYears * 12;

  let requiredMonthlySIP = 0;
  if (fundingGap > 0) {
    if (Math.abs(monthlyRate) < 1e-8) {
      requiredMonthlySIP = fundingGap / months;
    } else {
      const factor = ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
      requiredMonthlySIP = fundingGap / factor;
    }
  }

  const requiredLumpsumToday = fundingGap / Math.pow(1 + r, safeYears);
  const totalSipContribution = requiredMonthlySIP * months + existing;

  let balance = existing;
  let invested = existing;
  const yearlyBreakdown: YearlyPoint[] = [];

  for (let y = 1; y <= safeYears; y++) {
    for (let m = 1; m <= 12; m++) {
      balance = (balance + requiredMonthlySIP) * (1 + monthlyRate);
      invested += requiredMonthlySIP;
    }
    yearlyBreakdown.push({
      year: y,
      label: `Yr ${y}`,
      invested: Math.round(invested),
      returns: Math.round(balance - invested),
      totalValue: Math.round(balance),
    });
  }

  return {
    inflationAdjustedGoal,
    existingSavingsFV,
    fundingGap,
    requiredMonthlySIP,
    requiredLumpsumToday,
    totalSipContribution,
    estimatedReturns: Math.max(0, balance - invested),
    yearlyBreakdown,
  };
}
