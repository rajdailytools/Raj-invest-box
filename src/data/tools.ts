export type ToolCategoryId =
  | 'mutual-funds'
  | 'stock-market'
  | 'savings-investment'
  | 'wealth-planning';

export type ToolSlug =
  | 'sip-calculator'
  | 'swp-calculator'
  | 'lumpsum-calculator'
  | 'mutual-fund-return-calculator'
  | 'xirr-calculator'
  | 'stock-average-calculator'
  | 'stock-profit-loss-calculator'
  | 'dividend-yield-calculator'
  | 'cagr-calculator'
  | 'risk-reward-calculator'
  | 'compound-interest-calculator'
  | 'fd-calculator'
  | 'rd-calculator'
  | 'ppf-calculator'
  | 'retirement-planning-calculator'
  | 'inflation-calculator'
  | 'portfolio-allocation-calculator'
  | 'investment-goal-calculator';

export interface ToolCategoryMeta {
  id: ToolCategoryId;
  name: string;
  shortName: string;
  description: string;
  count: number;
}

export interface ToolDefinition {
  id: ToolSlug;
  slug: ToolSlug;
  path: `/tools/${ToolSlug}`;
  name: string;
  shortName: string;
  category: ToolCategoryId;
  categoryName: string;
  iconName:
    | 'TrendingUp'
    | 'ArrowDownCircle'
    | 'Landmark'
    | 'BarChart3'
    | 'CalendarRange'
    | 'Layers'
    | 'Scale'
    | 'Percent'
    | 'LineChart'
    | 'ShieldAlert'
    | 'Repeat'
    | 'Vault'
    | 'PiggyBank'
    | 'Building2'
    | 'Compass'
    | 'Flame'
    | 'PieChart'
    | 'Target';
  popular?: boolean;
  seoTitle: string;
  seoDescription: string;
  shortDescription: string;
  longDescription: string;
  formula: string;
  formulaVariables: { symbol: string; meaning: string }[];
  compoundingAssumption: string;
  exampleCalculation: {
    title: string;
    inputs: string[];
    outcome: string;
    explanation: string;
  };
  howToUse: string[];
  howItWorks: string;
  relatedIds: ToolSlug[];
  faqs: { question: string; answer: string }[];
}

export const TOOL_CATEGORIES: ToolCategoryMeta[] = [
  {
    id: 'mutual-funds',
    name: 'Mutual Fund Tools',
    shortName: 'Mutual Funds',
    description:
      'Estimate systematic investment plans, regular withdrawals, lumpsum growth, expense-adjusted returns, and irregular cash-flow XIRR.',
    count: 5,
  },
  {
    id: 'stock-market',
    name: 'Stock Market Tools',
    shortName: 'Stock Tools',
    description:
      'Compute weighted average share price, brokerage-adjusted profit and loss, dividend yield, annualized CAGR, and trade risk-reward ratios.',
    count: 5,
  },
  {
    id: 'savings-investment',
    name: 'Savings & Investment Tools',
    shortName: 'Savings & Fixed Income',
    description:
      'Model multi-frequency compound interest, bank fixed deposits, recurring deposits, and long-term Public Provident Fund schedules.',
    count: 4,
  },
  {
    id: 'wealth-planning',
    name: 'Wealth Planning Tools',
    shortName: 'Wealth Planning',
    description:
      'Build inflation-aware retirement blueprints, measure purchasing power erosion, balance asset classes, and plan targeted financial goals.',
    count: 4,
  },
];

export const TOOLS: ToolDefinition[] = [
  // CATEGORY A – MUTUAL FUND TOOLS (5)
  {
    id: 'sip-calculator',
    slug: 'sip-calculator',
    path: '/tools/sip-calculator',
    name: 'SIP Calculator',
    shortName: 'SIP Calculator',
    category: 'mutual-funds',
    categoryName: 'Mutual Fund Tools',
    iconName: 'TrendingUp',
    popular: true,
    seoTitle: 'SIP Calculator – Systematic Investment Plan Return Estimator | RajInvestBox',
    seoDescription:
      'Estimate mutual fund SIP wealth growth with monthly compounding, optional annual step-up, and interactive growth charts on RajInvestBox.',
    shortDescription:
      'Estimate future wealth from disciplined monthly mutual fund investments with optional annual step-up.',
    longDescription:
      'Project how consistent monthly investments compound over time across different return expectations, investment horizons, and optional annual contribution increases.',
    formula: 'FV = P × [ ((1 + i)^n − 1) / i ] × (1 + i)',
    formulaVariables: [
      { symbol: 'FV', meaning: 'Estimated future value of your SIP corpus' },
      { symbol: 'P', meaning: 'Monthly SIP installment amount' },
      { symbol: 'i', meaning: 'Periodic monthly rate of return (Annual Rate ÷ 12 ÷ 100)' },
      { symbol: 'n', meaning: 'Total number of monthly installments (Years × 12)' },
    ],
    compoundingAssumption:
      'Assumes constant periodic compounding at nominal monthly rate (Annual Rate / 12). You can switch between beginning-of-month (annuity due) and end-of-month (ordinary annuity) contribution timing.',
    exampleCalculation: {
      title: '10-Year Disciplined Monthly SIP',
      inputs: ['Monthly SIP: ₹10,000', 'Expected Annual Return: 12%', 'Duration: 10 years', 'Step-up: 0%'],
      outcome: 'Total Invested: ₹12,00,000 · Estimated Returns: ₹11,23,391 · Estimated Total Value: ₹23,23,391',
      explanation:
        'Using beginning-of-month installments at 1% monthly compounding over 120 months, nearly half of the illustrative corpus comes from compounded returns.',
    },
    howToUse: [
      'Choose your preferred display currency from the selector.',
      'Enter your planned monthly SIP amount and expected annual return rate.',
      'Select your investment tenure in years and optionally add an annual step-up percentage.',
      'Review the Invested vs. Estimated Returns breakdown and year-by-year growth chart.',
    ],
    howItWorks:
      'Each monthly contribution compounds individually for the remaining months of your horizon. Earlier installments stay invested longer and generate disproportionately larger compounding gains, while optional annual step-ups accelerate capital accumulation as income grows.',
    relatedIds: ['lumpsum-calculator', 'mutual-fund-return-calculator', 'xirr-calculator', 'investment-goal-calculator'],
    faqs: [
      {
        question: 'Does a SIP guarantee the estimated return shown by the calculator?',
        answer:
          'No. Mutual fund returns fluctuate with underlying equity or debt markets. The calculator models a constant hypothetical annual rate for planning purposes only.',
      },
      {
        question: 'What is the difference between beginning-of-month and end-of-month SIP timing?',
        answer:
          'Beginning-of-month (annuity due) assumes each installment is invested on day one of the month and earns that month’s return, producing a slightly higher future value than end-of-month (ordinary annuity).',
      },
      {
        question: 'How does an annual Step-Up SIP change the outcome?',
        answer:
          'A Step-Up SIP increases your monthly installment by a fixed percentage every year (for example, 10% annually), which can meaningfully expand your long-term corpus as your earnings rise.',
      },
    ],
  },
  {
    id: 'swp-calculator',
    slug: 'swp-calculator',
    path: '/tools/swp-calculator',
    name: 'SWP Calculator',
    shortName: 'SWP Calculator',
    category: 'mutual-funds',
    categoryName: 'Mutual Fund Tools',
    iconName: 'ArrowDownCircle',
    popular: false,
    seoTitle: 'SWP Calculator – Systematic Withdrawal Plan Estimator | RajInvestBox',
    seoDescription:
      'Plan regular monthly cash flows from your mutual fund corpus and check balance sustainability with the RajInvestBox SWP Calculator.',
    shortDescription:
      'Model regular monthly withdrawals from an investment corpus while tracking remaining balance longevity.',
    longDescription:
      'Simulate periodic payouts from an existing mutual fund or investment pool to see total cash withdrawn, remaining balance, and whether your corpus sustains the chosen withdrawal pace.',
    formula: 'B_t = B_(t−1) × (1 + r/12) − W',
    formulaVariables: [
      { symbol: 'B_t', meaning: 'Remaining portfolio balance at the end of month t' },
      { symbol: 'B_(t−1)', meaning: 'Portfolio balance at the beginning of month t' },
      { symbol: 'r', meaning: 'Expected annual return rate (decimal)' },
      { symbol: 'W', meaning: 'Fixed monthly withdrawal taken at month end' },
    ],
    compoundingAssumption:
      'Models monthly portfolio growth at r/12 followed by end-of-month withdrawal W. If the remaining balance falls below W, the final withdrawal equals the remaining balance and depletion month is reported.',
    exampleCalculation: {
      title: '10-Year Monthly Income Withdrawal Plan',
      inputs: ['Initial Corpus: ₹25,00,000', 'Monthly Withdrawal: ₹20,000', 'Expected Annual Return: 8%', 'Tenure: 10 years'],
      outcome: 'Total Withdrawn: ₹24,00,000 · Final Remaining Balance: ₹18,92,487',
      explanation:
        'Because the annual withdrawal rate (9.6% of initial corpus) slightly exceeds the 8% return, the balance gradually tapers while still preserving a substantial corpus after 10 years.',
    },
    howToUse: [
      'Enter your starting investment corpus.',
      'Set the fixed monthly withdrawal amount you intend to receive.',
      'Enter a conservative expected annual return rate and withdrawal period.',
      'Check if the corpus remains positive throughout the tenure or when depletion occurs.',
    ],
    howItWorks:
      'Every month, the calculator applies one month of hypothetical return to the remaining balance and subtracts your scheduled withdrawal. Tracking both cumulative cash withdrawn and ending corpus helps balance income needs against longevity risk.',
    relatedIds: ['retirement-planning-calculator', 'sip-calculator', 'lumpsum-calculator', 'inflation-calculator'],
    faqs: [
      {
        question: 'What happens if my withdrawal rate is higher than the expected return?',
        answer:
          'When withdrawals exceed portfolio earnings, part of each payout comes from principal. Over time this reduces your remaining balance and can deplete the corpus before your target horizon.',
      },
      {
        question: 'Does the SWP calculator account for sequence-of-returns risk or taxes?',
        answer:
          'No. Real-world market downturns early in a withdrawal period and capital gains taxes can reduce longevity compared to a constant-return illustration.',
      },
    ],
  },
  {
    id: 'lumpsum-calculator',
    slug: 'lumpsum-calculator',
    path: '/tools/lumpsum-calculator',
    name: 'Lumpsum Calculator',
    shortName: 'Lumpsum Calculator',
    category: 'mutual-funds',
    categoryName: 'Mutual Fund Tools',
    iconName: 'Landmark',
    popular: true,
    seoTitle: 'Lumpsum Calculator – One-Time Investment Growth Estimator | RajInvestBox',
    seoDescription:
      'Calculate the projected future value of a one-time mutual fund or capital investment with customizable compounding on RajInvestBox.',
    shortDescription:
      'Project long-term wealth creation from a single one-time investment across customizable compounding frequencies.',
    longDescription:
      'Evaluate how a single upfront investment grows over time using standard compound growth math, with visual breakdowns comparing principal and accumulated gains.',
    formula: 'FV = P × (1 + r / n)^(n × t)',
    formulaVariables: [
      { symbol: 'FV', meaning: 'Estimated future value at maturity' },
      { symbol: 'P', meaning: 'Initial one-time investment amount' },
      { symbol: 'r', meaning: 'Expected annual return rate (decimal)' },
      { symbol: 'n', meaning: 'Compounding periods per year (default 1 for annual)' },
      { symbol: 't', meaning: 'Investment horizon in years' },
    ],
    compoundingAssumption:
      'Defaults to annual compounding (FV = P × (1 + r)^t), matching standard mutual fund CAGR conventions, with options for semi-annual, quarterly, or monthly compounding.',
    exampleCalculation: {
      title: '15-Year One-Time Growth Illustration',
      inputs: ['Lumpsum Amount: ₹5,00,000', 'Expected Return: 12% p.a.', 'Duration: 15 years', 'Compounding: Annual'],
      outcome: 'Invested: ₹5,00,000 · Estimated Returns: ₹22,36,783 · Total Value: ₹27,36,783',
      explanation:
        'At 12% compounded annually, the illustrative investment grows to more than 5.47× its starting capital over 15 years.',
    },
    howToUse: [
      'Select your currency and input the one-time capital amount.',
      'Specify your expected annual rate of return and holding period.',
      'Select the compounding frequency (Annual is standard for equity/mutual fund estimates).',
      'Inspect the projected value, absolute return percentage, and yearly trajectory chart.',
    ],
    howItWorks:
      'Unlike periodic SIP contributions, a lumpsum deploys 100% of your capital on day one. Every year’s return is reinvested and earns returns of its own, creating an exponential compounding curve over longer horizons.',
    relatedIds: ['sip-calculator', 'cagr-calculator', 'compound-interest-calculator', 'mutual-fund-return-calculator'],
    faqs: [
      {
        question: 'When is a Lumpsum calculator more appropriate than a SIP calculator?',
        answer:
          'Use the Lumpsum calculator when deploying a single upfront sum—such as a bonus, maturity proceeds, or inheritance—rather than recurring monthly contributions.',
      },
      {
        question: 'Why does changing compounding frequency alter the total value?',
        answer:
          'More frequent compounding (such as quarterly or monthly) reinvests interim gains earlier within each year, resulting in a slightly higher effective annual yield.',
      },
    ],
  },
  {
    id: 'mutual-fund-return-calculator',
    slug: 'mutual-fund-return-calculator',
    path: '/tools/mutual-fund-return-calculator',
    name: 'Mutual Fund Return Calculator',
    shortName: 'MF Return Calculator',
    category: 'mutual-funds',
    categoryName: 'Mutual Fund Tools',
    iconName: 'BarChart3',
    popular: false,
    seoTitle: 'Mutual Fund Return Calculator – Gross vs Net TER Impact | RajInvestBox',
    seoDescription:
      'Calculate mutual fund returns for SIP, lumpsum, or hybrid contributions while measuring long-term Expense Ratio (TER) impact.',
    shortDescription:
      'Model SIP, Lumpsum, or combined mutual fund investments and quantify how expense ratios affect net wealth.',
    longDescription:
      'Compare gross portfolio growth against net post-expense wealth across SIP-only, Lumpsum-only, or hybrid investing styles to understand the real long-term cost of fund expense ratios.',
    formula: 'Net Rate = Gross Annual Return − Expense Ratio (TER)',
    formulaVariables: [
      { symbol: 'Gross Return', meaning: 'Expected annual portfolio return before fund fees' },
      { symbol: 'TER', meaning: 'Annual Total Expense Ratio charged by the fund (%)' },
      { symbol: 'Expense Drag', meaning: 'Difference between gross projected corpus and net projected corpus' },
    ],
    compoundingAssumption:
      'Compounds monthly at (Gross Return / 12) for the gross projection and ((Gross Return − Expense Ratio) / 12) for the net projection, with beginning-of-month SIP contributions where enabled.',
    exampleCalculation: {
      title: 'Impact of 1.25% Expense Ratio Over 15 Years',
      inputs: ['Mode: Combined', 'Lumpsum: ₹2,00,000', 'Monthly SIP: ₹10,000', 'Gross Return: 12%', 'TER: 1.25%', 'Years: 15'],
      outcome: 'Total Invested: ₹20,00,000 · Net Corpus: ₹54,19,824 · Expense Ratio Drag: ₹7,72,566',
      explanation:
        'A seemingly small 1.25% annual fee compounds alongside your money, reducing illustrative 15-year net wealth by over ₹7.7 lakh compared to zero-fee compounding.',
    },
    howToUse: [
      'Choose SIP Only, Lumpsum Only, or Combined mode.',
      'Input your upfront amount and/or monthly contribution.',
      'Enter expected gross annual return and the fund’s Total Expense Ratio (TER).',
      'Compare Gross vs. Net growth curves to see fee drag clearly.',
    ],
    howItWorks:
      'The calculator runs two parallel monthly compounding simulations: one at the gross expected return and one reduced by the fund’s annual expense ratio. The gap between the two curves reveals cumulative fee drag.',
    relatedIds: ['sip-calculator', 'lumpsum-calculator', 'xirr-calculator', 'cagr-calculator'],
    faqs: [
      {
        question: 'Why does the Expense Ratio matter so much over long periods?',
        answer:
          'Because expense ratios are deducted continuously from fund assets every year, you lose not only the fee itself but also all future compounding that fee would have generated.',
      },
      {
        question: 'Does this calculator include exit loads or capital gains taxes?',
        answer:
          'No. Exit loads and short- or long-term capital gains taxes depend on your holding period, asset category, and jurisdiction, and should be factored separately.',
      },
    ],
  },
  {
    id: 'xirr-calculator',
    slug: 'xirr-calculator',
    path: '/tools/xirr-calculator',
    name: 'XIRR Calculator',
    shortName: 'XIRR Calculator',
    category: 'mutual-funds',
    categoryName: 'Mutual Fund Tools',
    iconName: 'CalendarRange',
    popular: true,
    seoTitle: 'XIRR Calculator – Extended Internal Rate of Return Tool | RajInvestBox',
    seoDescription:
      'Compute exact annualized XIRR for irregular dated investments, SIPs, partial withdrawals, and current portfolio values on RajInvestBox.',
    shortDescription:
      'Calculate the exact annualized Extended Internal Rate of Return for irregular dated cash flows and SIPs.',
    longDescription:
      'Solve for the true annualized rate of return across arbitrary investment dates, top-ups, partial redemptions, and current portfolio valuation using exact day-count numerical iteration.',
    formula: 'Σ [ CF_i / (1 + XIRR)^((d_i − d_0) / 365) ] = 0',
    formulaVariables: [
      { symbol: 'CF_i', meaning: 'Cash flow on date i (negative for investments, positive for redemptions/current value)' },
      { symbol: 'd_i − d_0', meaning: 'Exact calendar days elapsed since the first cash flow date' },
      { symbol: 'XIRR', meaning: 'Annualized Extended Internal Rate of Return solving NPV = 0' },
    ],
    compoundingAssumption:
      'Uses an exact 365-day year basis matching spreadsheet XIRR conventions, solved via Newton-Raphson iteration with bracketed bisection fallback for numerical stability.',
    exampleCalculation: {
      title: 'Irregular Equity Fund Contributions & Valuation',
      inputs: [
        '2024-01-15: -₹50,000 (Initial buy)',
        '2024-07-10: -₹30,000 (Top-up)',
        '2025-02-05: -₹20,000 (Top-up)',
        '2026-01-15: +₹1,26,500 (Current value)',
      ],
      outcome: 'Total Invested: ₹1,00,000 · Net Gain: ₹26,500 · Annualized XIRR: ~15.42%',
      explanation:
        'Because half the capital was invested later in the timeline, the true annualized XIRR is higher than a simple 2-year CAGR on total capital.',
    },
    howToUse: [
      'Enter each investment as a negative number (cash outflow) with its exact transaction date.',
      'Enter any partial withdrawals or your final/current portfolio value as a positive number (cash inflow).',
      'Add or remove rows to match your real transaction history.',
      'Click Calculate to solve for exact annualized XIRR, absolute return, and net gain.',
    ],
    howItWorks:
      'Because there is no closed-form algebraic formula for irregular cash flows, the calculator iteratively solves for the single annualized discount rate that makes the Net Present Value (NPV) of all dated cash flows equal zero.',
    relatedIds: ['cagr-calculator', 'sip-calculator', 'mutual-fund-return-calculator', 'stock-profit-loss-calculator'],
    faqs: [
      {
        question: 'Why must investments be entered as negative numbers in XIRR?',
        answer:
          'Standard cash-flow sign convention treats money leaving your wallet (investments) as negative outflows and money returning to you (withdrawals or current portfolio value) as positive inflows.',
      },
      {
        question: 'When should I use XIRR instead of CAGR?',
        answer:
          'Use CAGR for a single upfront investment with one ending value. Use XIRR whenever you have multiple investments, SIP installments, or partial withdrawals on different dates.',
      },
    ],
  },

  // CATEGORY B – STOCK MARKET TOOLS (5)
  {
    id: 'stock-average-calculator',
    slug: 'stock-average-calculator',
    path: '/tools/stock-average-calculator',
    name: 'Stock Average Calculator',
    shortName: 'Stock Average',
    category: 'stock-market',
    categoryName: 'Stock Market Tools',
    iconName: 'Layers',
    popular: true,
    seoTitle: 'Stock Average Calculator – Weighted Average Share Price | RajInvestBox',
    seoDescription:
      'Calculate weighted average stock purchase price across multiple buy tranches and check breakeven moves on RajInvestBox.',
    shortDescription:
      'Compute weighted average buy price across multiple share purchases and analyze breakeven distance.',
    longDescription:
      'Track staggered stock entries across unlimited purchase lots to calculate your true weighted average cost per share, total capital deployed, and unrealized gain or loss at any market price.',
    formula: 'Average Price = Σ (Quantity_i × Price_i) / Σ Quantity_i',
    formulaVariables: [
      { symbol: 'Quantity_i', meaning: 'Number of shares bought in tranche i' },
      { symbol: 'Price_i', meaning: 'Purchase price per share in tranche i' },
      { symbol: 'Total Cost', meaning: 'Sum of all tranche purchase costs' },
    ],
    compoundingAssumption:
      'Uses exact weighted arithmetic mean across all valid buy lots. Optional current market price calculates unrealized P&L excluding brokerage and taxes.',
    exampleCalculation: {
      title: 'Averaging Down Across Two Buy Tranches',
      inputs: ['Tranche 1: 100 shares @ $50.00', 'Tranche 2: 150 shares @ $40.00', 'Current Market Price: $46.00'],
      outcome: 'Total Shares: 250 · Total Invested: $11,000 · Weighted Average Price: $44.00 · Unrealized Gain: +$500 (+4.55%)',
      explanation:
        'Buying a larger second lot at $40 lowers the weighted cost basis below the simple midpoint of $45 down to $44.00 per share.',
    },
    howToUse: [
      'Enter the quantity and purchase price for each stock buy order.',
      'Use Add Purchase Tranche to include additional lots.',
      'Optionally enter the current market price to see unrealized P&L and breakeven move needed.',
      'Compare each lot against your weighted average line in the visual chart.',
    ],
    howItWorks:
      'The calculator multiplies each tranche’s share count by its execution price, sums the total cost across all entries, and divides by the total share quantity to derive your exact cost basis.',
    relatedIds: ['stock-profit-loss-calculator', 'risk-reward-calculator', 'dividend-yield-calculator', 'cagr-calculator'],
    faqs: [
      {
        question: 'Does averaging down always reduce investment risk?',
        answer:
          'No. While buying more shares at a lower price lowers your average cost per share, it also increases your total capital exposed to that single company.',
      },
      {
        question: 'Does the average price include fractional shares?',
        answer:
          'Yes. You can enter decimal share quantities and decimal prices to support fractional equity investing.',
      },
    ],
  },
  {
    id: 'stock-profit-loss-calculator',
    slug: 'stock-profit-loss-calculator',
    path: '/tools/stock-profit-loss-calculator',
    name: 'Stock Profit and Loss Calculator',
    shortName: 'Stock Profit & Loss',
    category: 'stock-market',
    categoryName: 'Stock Market Tools',
    iconName: 'Scale',
    popular: false,
    seoTitle: 'Stock Profit and Loss Calculator – Net ROI & Breakeven Tool | RajInvestBox',
    seoDescription:
      'Calculate gross profit, brokerage, tax charges, net P&L, ROI percentage, and breakeven sell price for stock trades.',
    shortDescription:
      'Determine gross and net trade profit, transaction charges, ROI percentage, and breakeven sell price.',
    longDescription:
      'Evaluate complete equity trade economics by incorporating buy price, sell price, quantity, brokerage percentages, flat order fees, and sell-side regulatory taxes.',
    formula: 'Net P&L = (Sell Price − Buy Price) × Qty − Total Charges',
    formulaVariables: [
      { symbol: 'Gross P&L', meaning: '(Sell Price − Buy Price) × Share Quantity' },
      { symbol: 'Total Charges', meaning: 'Brokerage on turnover + Flat order fees + Sell-side taxes' },
      { symbol: 'ROI %', meaning: '(Net P&L ÷ Total Buy Value) × 100' },
    ],
    compoundingAssumption:
      'Applies brokerage percentage to combined buy + sell turnover, adds any flat per-trade fee, and applies tax/regulatory percentage to sell turnover.',
    exampleCalculation: {
      title: 'Swing Trade Net Profitability Check',
      inputs: ['Buy Price: $120', 'Sell Price: $138', 'Quantity: 50 shares', 'Brokerage: 0.10%', 'Flat Fee: $5', 'Tax/Fees: 0.05%'],
      outcome: 'Gross Profit: $900.00 · Total Charges: $21.35 · Net Profit: $878.65 · Net ROI: +14.64%',
      explanation:
        'Transaction fees raise the true breakeven sell price from $120.00 to $120.43 per share, clarifying actual net profitability.',
    },
    howToUse: [
      'Enter your buy price, sell price, and total share quantity.',
      'Add your broker’s percentage fee, any flat fee, and applicable transaction tax rate.',
      'Review Gross P&L vs. Net P&L, Return on Investment, and Breakeven Sell Price.',
    ],
    howItWorks:
      'The calculator computes buy outlay and sell proceeds separately, deducts proportional brokerage, flat commissions, and statutory charges, and reports both net currency gain/loss and percentage ROI.',
    relatedIds: ['stock-average-calculator', 'risk-reward-calculator', 'cagr-calculator', 'dividend-yield-calculator'],
    faqs: [
      {
        question: 'What is the breakeven sell price?',
        answer:
          'Breakeven sell price is the minimum per-share exit price required to cover both your original buy outlay and all round-trip brokerage and transaction charges.',
      },
      {
        question: 'Does this include income or capital gains tax?',
        answer:
          'This tool models transaction-level taxes (such as STT or exchange levies). Capital gains tax depends on your holding period, total annual gains, and local tax bracket.',
      },
    ],
  },
  {
    id: 'dividend-yield-calculator',
    slug: 'dividend-yield-calculator',
    path: '/tools/dividend-yield-calculator',
    name: 'Dividend Yield Calculator',
    shortName: 'Dividend Yield',
    category: 'stock-market',
    categoryName: 'Stock Market Tools',
    iconName: 'Percent',
    popular: false,
    seoTitle: 'Dividend Yield Calculator – Income & Yield-on-Cost Projector | RajInvestBox',
    seoDescription:
      'Calculate stock dividend yield percentage, annual passive dividend income, and 10-year yield-on-cost growth on RajInvestBox.',
    shortDescription:
      'Calculate stock dividend yield percentage, annual dividend cash flow, and projected yield-on-cost.',
    longDescription:
      'Measure cash income produced by dividend-paying equities or ETFs relative to share price, and visualize how hypothetical annual dividend growth builds yield-on-cost over a decade.',
    formula: 'Dividend Yield (%) = (Annual Dividend per Share ÷ Share Price) × 100',
    formulaVariables: [
      { symbol: 'Annual Dividend', meaning: 'Total cash dividend paid per share over 12 months' },
      { symbol: 'Share Price', meaning: 'Current market price (or your purchase cost basis) per share' },
      { symbol: 'Yield on Cost', meaning: 'Future annual dividend divided by original purchase price' },
    ],
    compoundingAssumption:
      'Computes trailing or forward annual yield directly from Annual Dividend / Share Price. The 10-year chart illustrates hypothetical annual dividend growth without reinvesting dividends (DRIP).',
    exampleCalculation: {
      title: 'Dividend Income Stock Analysis',
      inputs: ['Annual Dividend/Share: $3.20', 'Share Price: $80.00', 'Shares Owned: 250', 'Expected Dividend Growth: 6%/yr'],
      outcome: 'Dividend Yield: 4.00% · Annual Dividend Income: $800.00 · Year-10 Yield on Cost: 6.76%',
      explanation:
        'A 4% starting yield growing at an illustrative 6% annually increases cash income from $800 in Year 1 to $1,351.58 in Year 10.',
    },
    howToUse: [
      'Enter the annual dividend per share (multiply quarterly dividends by 4 if needed).',
      'Input the current share price and the number of shares you hold or plan to buy.',
      'Optionally adjust the expected annual dividend growth rate to inspect 10-year income trends.',
    ],
    howItWorks:
      'Dividend yield standardizes cash payouts across stocks of different share prices. Pairing current yield with dividend growth lets income-focused investors evaluate both immediate cash flow and long-term income expansion.',
    relatedIds: ['stock-profit-loss-calculator', 'cagr-calculator', 'stock-average-calculator', 'compound-interest-calculator'],
    faqs: [
      {
        question: 'Is a very high dividend yield always attractive?',
        answer:
          'Not necessarily. An unusually high yield can happen when a stock’s price falls sharply due to business stress, which may signal a future dividend cut.',
      },
      {
        question: 'Are company dividends guaranteed?',
        answer:
          'No. Dividends are declared by a company’s board of directors and can be increased, reduced, or suspended based on earnings and capital priorities.',
      },
    ],
  },
  {
    id: 'cagr-calculator',
    slug: 'cagr-calculator',
    path: '/tools/cagr-calculator',
    name: 'CAGR Calculator',
    shortName: 'CAGR Calculator',
    category: 'stock-market',
    categoryName: 'Stock Market Tools',
    iconName: 'LineChart',
    popular: true,
    seoTitle: 'CAGR Calculator – Compound Annual Growth Rate Tool | RajInvestBox',
    seoDescription:
      'Compute Compound Annual Growth Rate (CAGR), absolute return, and wealth growth multiple between any two investment values.',
    shortDescription:
      'Calculate Compound Annual Growth Rate (CAGR) to compare multi-year investment performance cleanly.',
    longDescription:
      'Convert any starting value, ending value, and holding duration—including decimal years—into a standardized annualized Compound Annual Growth Rate for apples-to-apples comparisons.',
    formula: 'CAGR = (Ending Value ÷ Beginning Value)^(1 / Years) − 1',
    formulaVariables: [
      { symbol: 'Ending Value', meaning: 'Final or current value of the investment' },
      { symbol: 'Beginning Value', meaning: 'Initial investment amount (must be > 0)' },
      { symbol: 'Years', meaning: 'Total investment duration in years (decimals supported)' },
    ],
    compoundingAssumption:
      'Represents the smooth constant annual compounding rate that takes Beginning Value to Ending Value over the exact specified years, ignoring interim volatility.',
    exampleCalculation: {
      title: '5-Year Equity Portfolio Annualized Return',
      inputs: ['Beginning Value: $10,000', 'Ending Value: $19,254', 'Duration: 5 years'],
      outcome: 'CAGR: 14.00% · Absolute Gain: $9,254 · Growth Multiple: 1.93×',
      explanation:
        'An investment growing from $10,000 to $19,254 over 5 years delivered an equivalent smoothed annual return of 14.00% per year.',
    },
    howToUse: [
      'Enter the initial investment value (Beginning Value).',
      'Enter the final or current investment value (Ending Value).',
      'Input the exact holding period in years (e.g., 3.5 for 3 years and 6 months).',
      'Review annualized CAGR %, absolute return, growth multiple, and smooth trajectory chart.',
    ],
    howItWorks:
      'CAGR translates total multi-year growth into a single annualized rate. Unlike simple average annual return, CAGR accounts for compounding effects and allows fair comparison between investments held for different lengths of time.',
    relatedIds: ['xirr-calculator', 'lumpsum-calculator', 'compound-interest-calculator', 'stock-profit-loss-calculator'],
    faqs: [
      {
        question: 'Can CAGR be negative?',
        answer:
          'Yes. If the Ending Value is lower than the Beginning Value, CAGR will be negative, reflecting the annualized rate of decline.',
      },
      {
        question: 'Does CAGR measure investment risk or volatility?',
        answer:
          'No. Two investments can share the same 5-year CAGR even if one rose smoothly and the other experienced a severe drawdown along the way.',
      },
    ],
  },
  {
    id: 'risk-reward-calculator',
    slug: 'risk-reward-calculator',
    path: '/tools/risk-reward-calculator',
    name: 'Risk-Reward Calculator',
    shortName: 'Risk-Reward',
    category: 'stock-market',
    categoryName: 'Stock Market Tools',
    iconName: 'ShieldAlert',
    popular: false,
    seoTitle: 'Risk-Reward Calculator – Trade Ratio & Position Sizing | RajInvestBox',
    seoDescription:
      'Calculate trade risk-reward ratio, breakeven win rate, and disciplined position size for long and short setups on RajInvestBox.',
    shortDescription:
      'Analyze trade risk-reward ratio, minimum breakeven win rate, and capital-based position sizing.',
    longDescription:
      'Structure disciplined equity trades before execution by evaluating downside stop-loss distance, upside target potential, required win rate, and maximum share quantity within your capital risk limit.',
    formula: 'Reward-to-Risk Ratio = |Target − Entry| ÷ |Entry − Stop Loss|',
    formulaVariables: [
      { symbol: 'Risk / Share', meaning: 'Distance between Entry Price and Stop-Loss Price' },
      { symbol: 'Reward / Share', meaning: 'Distance between Target Price and Entry Price' },
      { symbol: 'Min Win Rate', meaning: '1 ÷ (1 + Reward-to-Risk Ratio) × 100 for breakeven expectancy' },
    ],
    compoundingAssumption:
      'Position size is floored to whole shares so downside risk never exceeds Account Capital × Risk % per trade, and total position value never exceeds available account capital.',
    exampleCalculation: {
      title: 'Long Swing Trade with 1% Account Risk',
      inputs: ['Direction: Long', 'Entry: $100', 'Stop-Loss: $95', 'Target: $115', 'Account: $25,000', 'Risk/Trade: 1%'],
      outcome: 'Risk-Reward Ratio: 1 : 3.00 · Breakeven Win Rate: 25.0% · Suggested Size: 50 shares ($5,000)',
      explanation:
        'Risking $5 per share to target $15 yields a 1:3 ratio. At 1% risk ($250 max loss), sizing 50 shares caps downside while targeting $750 upside.',
    },
    howToUse: [
      'Select Long (buy first) or Short (sell first) trade direction.',
      'Enter your planned Entry Price, Stop-Loss Price, and Target Price.',
      'Input your total trading capital and maximum percentage risked per trade (commonly 0.5%–2%).',
      'Inspect the Risk-Reward ratio, minimum breakeven win rate, and disciplined share quantity.',
    ],
    howItWorks:
      'The tool validates that your stop-loss and target lie on the correct sides of entry, calculates exact per-share risk and reward, derives your breakeven win rate, and computes position size strictly bounded by your chosen capital risk budget.',
    relatedIds: ['stock-profit-loss-calculator', 'stock-average-calculator', 'portfolio-allocation-calculator', 'cagr-calculator'],
    faqs: [
      {
        question: 'What does minimum breakeven win rate mean?',
        answer:
          'Ignoring commissions and slippage, a 1:2 risk-reward ratio requires winning only 33.3% of trades to break even, while a 1:3 ratio requires only 25%.',
      },
      {
        question: 'Does a stop-loss guarantee execution at the exact price?',
        answer:
          'No. Market gaps or low liquidity can cause slippage where an order fills below your stop-loss price in real trading.',
      },
    ],
  },

  // CATEGORY C – SAVINGS AND INVESTMENT TOOLS (4)
  {
    id: 'compound-interest-calculator',
    slug: 'compound-interest-calculator',
    path: '/tools/compound-interest-calculator',
    name: 'Compound Interest Calculator',
    shortName: 'Compound Interest',
    category: 'savings-investment',
    categoryName: 'Savings & Investment Tools',
    iconName: 'Repeat',
    popular: true,
    seoTitle: 'Compound Interest Calculator – Multi-Frequency Growth Tool | RajInvestBox',
    seoDescription:
      'Calculate compound interest with daily, monthly, quarterly, or annual compounding and optional monthly contributions on RajInvestBox.',
    shortDescription:
      'Visualize multi-frequency compound interest with optional recurring monthly contributions and effective annual yield.',
    longDescription:
      'Explore the mechanics of compounding across daily, monthly, quarterly, half-yearly, or annual compounding schedules, with support for both initial principal and regular monthly additions.',
    formula: 'A = P × (1 + r / n)^(n × t)',
    formulaVariables: [
      { symbol: 'A', meaning: 'Final accumulated amount (Principal + Compound Interest)' },
      { symbol: 'P', meaning: 'Starting principal balance' },
      { symbol: 'r', meaning: 'Nominal annual interest rate (decimal)' },
      { symbol: 'n', meaning: 'Compounding frequency per year (1, 2, 4, 12, or 365)' },
      { symbol: 't', meaning: 'Time horizon in years' },
    ],
    compoundingAssumption:
      'Converts nominal rate r compounded n times per year into the exact equivalent monthly effective rate when optional monthly contributions are added, and displays the Effective Annual Rate (EAR).',
    exampleCalculation: {
      title: '10-Year Quarterly Compounding with Principal Only',
      inputs: ['Principal: $25,000', 'Annual Rate: 8%', 'Compounding: Quarterly (4×/yr)', 'Duration: 10 years', 'Monthly Addition: $0'],
      outcome: 'Principal: $25,000 · Compound Interest: $30,201 · Final Value: $55,201 · EAR: 8.24%',
      explanation:
        'Quarterly compounding pushes the effective annual yield from 8.00% to 8.24%, generating more than $30,200 in interest over a decade.',
    },
    howToUse: [
      'Enter your starting principal and nominal annual interest rate.',
      'Choose how often interest compounds (Annually, Half-Yearly, Quarterly, Monthly, or Daily).',
      'Optionally add a recurring monthly contribution to model ongoing savings.',
      'Inspect total contributions, compound interest earned, Effective Annual Rate, and growth chart.',
    ],
    howItWorks:
      'Compound interest adds each period’s earned interest back into the principal base so subsequent periods earn interest on both original capital and accumulated interest.',
    relatedIds: ['lumpsum-calculator', 'fd-calculator', 'ppf-calculator', 'sip-calculator'],
    faqs: [
      {
        question: 'What is Effective Annual Rate (EAR)?',
        answer:
          'EAR is the true annualized interest rate earned after accounting for intra-year compounding. For example, 8% nominal compounded quarterly equals an 8.243% effective annual rate.',
      },
      {
        question: 'How does compound interest differ from simple interest?',
        answer:
          'Simple interest is calculated only on the original principal every year, whereas compound interest calculates interest on principal plus previously accumulated interest.',
      },
    ],
  },
  {
    id: 'fd-calculator',
    slug: 'fd-calculator',
    path: '/tools/fd-calculator',
    name: 'FD Calculator',
    shortName: 'FD Calculator',
    category: 'savings-investment',
    categoryName: 'Savings & Investment Tools',
    iconName: 'Vault',
    popular: false,
    seoTitle: 'FD Calculator – Fixed Deposit Maturity & Interest Estimator | RajInvestBox',
    seoDescription:
      'Estimate Fixed Deposit maturity value, quarterly compounded interest earned, and effective annual yield with the RajInvestBox FD Calculator.',
    shortDescription:
      'Calculate Fixed Deposit maturity value, cumulative interest earned, and effective annual yield.',
    longDescription:
      'Project term deposit returns using standard quarterly bank compounding (or custom payout frequencies) to compare interest yields across deposit durations.',
    formula: 'M = P × (1 + r / n)^(n × t)',
    formulaVariables: [
      { symbol: 'M', meaning: 'Maturity amount payable at end of tenure' },
      { symbol: 'P', meaning: 'Fixed deposit principal amount' },
      { symbol: 'r', meaning: 'Annual FD interest rate (decimal)' },
      { symbol: 'n', meaning: 'Compounding frequency (standard banks use quarterly, n = 4)' },
      { symbol: 't', meaning: 'Deposit tenure in years' },
    ],
    compoundingAssumption:
      'Defaults to standard quarterly cumulative compounding (n = 4) used by most banks for cumulative Fixed Deposits. Pre-tax interest is displayed; TDS and income tax vary by jurisdiction.',
    exampleCalculation: {
      title: '5-Year Cumulative Bank Fixed Deposit',
      inputs: ['Deposit: ₹5,00,000', 'Interest Rate: 7.25% p.a.', 'Tenure: 5 years', 'Compounding: Quarterly'],
      outcome: 'Principal: ₹5,00,000 · Interest Earned: ₹2,16,130 · Maturity Value: ₹7,16,130 · Effective Yield: 7.45%',
      explanation:
        'Quarterly compounding lifts the effective annual yield to 7.45%, adding over ₹2.16 lakh in pre-tax interest across 5 years.',
    },
    howToUse: [
      'Input your Fixed Deposit principal amount.',
      'Set the annual interest rate offered by your bank or institution.',
      'Choose the deposit duration in years and confirm the compounding frequency.',
      'Review maturity amount, pre-tax interest earned, and year-by-year growth.',
    ],
    howItWorks:
      'In a cumulative Fixed Deposit, interest accrued each quarter is reinvested into the deposit principal until maturity, producing slightly higher returns than annual payout FDs.',
    relatedIds: ['rd-calculator', 'ppf-calculator', 'compound-interest-calculator', 'inflation-calculator'],
    faqs: [
      {
        question: 'Why do most banks compound Fixed Deposits quarterly?',
        answer:
          'Quarterly compounding is the standard banking convention for cumulative term deposits of 6 months or longer, resulting in a slightly higher maturity amount than annual compounding.',
      },
      {
        question: 'Is FD interest taxable?',
        answer:
          'In most countries, Fixed Deposit interest is taxable according to your income tax slab. Always consider post-tax, inflation-adjusted returns when comparing fixed income options.',
      },
    ],
  },
  {
    id: 'rd-calculator',
    slug: 'rd-calculator',
    path: '/tools/rd-calculator',
    name: 'RD Calculator',
    shortName: 'RD Calculator',
    category: 'savings-investment',
    categoryName: 'Savings & Investment Tools',
    iconName: 'PiggyBank',
    popular: false,
    seoTitle: 'RD Calculator – Recurring Deposit Maturity Calculator | RajInvestBox',
    seoDescription:
      'Calculate Recurring Deposit maturity amount and quarterly compounded interest on monthly deposits with the RajInvestBox RD Calculator.',
    shortDescription:
      'Estimate Recurring Deposit maturity proceeds using standard bank quarterly compounding on monthly deposits.',
    longDescription:
      'Model disciplined monthly Recurring Deposits with accurate quarterly compounding applied to each individual installment across your deposit tenure.',
    formula: 'M = Σ [ P × (1 + r / 4)^(m_k / 3) ]',
    formulaVariables: [
      { symbol: 'M', meaning: 'Total RD maturity value' },
      { symbol: 'P', meaning: 'Fixed monthly RD deposit amount' },
      { symbol: 'r', meaning: 'Annual RD interest rate (decimal)' },
      { symbol: 'm_k', meaning: 'Months remaining until maturity for installment k' },
    ],
    compoundingAssumption:
      'Applies standard bank quarterly compounding individually to every monthly installment for its remaining tenure (m_k / 3 quarters), matching institutional RD maturity schedules.',
    exampleCalculation: {
      title: '5-Year Monthly Recurring Deposit',
      inputs: ['Monthly Deposit: ₹5,000', 'Interest Rate: 7.0% p.a.', 'Tenure: 5 years (60 months)'],
      outcome: 'Total Deposited: ₹3,00,000 · Interest Earned: ₹59,664 · Maturity Value: ₹3,59,664',
      explanation:
        'Your first ₹5,000 installment earns quarterly compounded interest for all 60 months, while your final installment earns interest for 1 month.',
    },
    howToUse: [
      'Enter your fixed monthly Recurring Deposit amount.',
      'Set the annual interest rate and deposit duration in years.',
      'Inspect total deposited capital, pre-tax interest earned, and annual schedule chart.',
    ],
    howItWorks:
      'Unlike an FD where the full sum earns interest from day one, an RD builds balance every month. The calculator compounds each installment for its exact remaining quarters and sums them to compute exact maturity value.',
    relatedIds: ['fd-calculator', 'sip-calculator', 'ppf-calculator', 'compound-interest-calculator'],
    faqs: [
      {
        question: 'Why does an RD earn less interest than an FD of the same total amount?',
        answer:
          'In an FD, 100% of the capital earns interest from day one. In an RD, deposits enter gradually every month, so average invested capital during the tenure is roughly half the total.',
      },
      {
        question: 'Can I compare an RD against a Mutual Fund SIP?',
        answer:
          'Yes. RDs typically offer fixed, contractually stated bank interest rates, whereas mutual fund SIPs carry market risk with historically higher long-term return potential but no guarantees.',
      },
    ],
  },
  {
    id: 'ppf-calculator',
    slug: 'ppf-calculator',
    path: '/tools/ppf-calculator',
    name: 'PPF Calculator',
    shortName: 'PPF Calculator',
    category: 'savings-investment',
    categoryName: 'Savings & Investment Tools',
    iconName: 'Building2',
    popular: false,
    seoTitle: 'PPF Calculator – Public Provident Fund Maturity Estimator | RajInvestBox',
    seoDescription:
      'Calculate Public Provident Fund (PPF) maturity value, annual compounding interest, and 15+ year extension scenarios on RajInvestBox.',
    shortDescription:
      'Project long-term Public Provident Fund accumulation across standard 15-year terms and 5-year extensions.',
    longDescription:
      'Model annual Public Provident Fund contributions with yearly interest compounding across the standard 15-year lock-in period or extended 20-, 25-, and 30-year wealth horizons.',
    formula: 'Balance_y = (Balance_(y−1) + C_y) × (1 + r)',
    formulaVariables: [
      { symbol: 'C_y', meaning: 'Annual PPF contribution deposited at start of fiscal year y' },
      { symbol: 'r', meaning: 'Annual PPF interest rate (decimal, subject to periodic government revisions)' },
      { symbol: 'y', meaning: 'Number of years (standard PPF maturity is 15 years, extendable in 5-year blocks)' },
    ],
    compoundingAssumption:
      'Models annual deposits invested before the 5th of April each financial year so the full year’s contribution earns annual compounding interest. Actual statutory PPF rates and contribution limits (e.g., ₹1,50,000/yr in India) are set by policy and may change.',
    exampleCalculation: {
      title: '15-Year Standard PPF Contribution Plan',
      inputs: ['Annual Investment: ₹1,50,000', 'Interest Rate: 7.1% p.a.', 'Duration: 15 years'],
      outcome: 'Total Invested: ₹22,50,000 · Total Interest: ₹18,18,209 · Maturity Value: ₹40,68,209',
      explanation:
        'Consistent annual deposits at an illustrative 7.1% compounded annually grow to over ₹40.68 lakh in 15 years, with compounding accelerating sharply if extended to 20 or 25 years.',
    },
    howToUse: [
      'Enter your planned annual PPF deposit amount.',
      'Verify or adjust the prevailing PPF interest rate.',
      'Select 15 years (standard term) or test 20, 25, or 30-year extension scenarios.',
      'Review total contributions, compounded interest, and yearly balance chart.',
    ],
    howItWorks:
      'PPF interest is calculated monthly on the lowest balance between the 5th and end of each month and credited annually at fiscal year-end. Depositing early in the financial year maximizes each year’s credited interest.',
    relatedIds: ['fd-calculator', 'rd-calculator', 'retirement-planning-calculator', 'compound-interest-calculator'],
    faqs: [
      {
        question: 'Can PPF interest rates change during the 15-year tenure?',
        answer:
          'Yes. PPF interest rates are reviewed periodically by the government, so actual maturity value will reflect rate changes over time rather than a single fixed rate.',
      },
      {
        question: 'Why does extending a PPF account beyond 15 years grow so quickly?',
        answer:
          'By Year 15, your accumulated balance is already substantial, so each additional 5-year extension generates large annual interest credits on the entire existing corpus.',
      },
    ],
  },

  // CATEGORY D – WEALTH PLANNING TOOLS (4)
  {
    id: 'retirement-planning-calculator',
    slug: 'retirement-planning-calculator',
    path: '/tools/retirement-planning-calculator',
    name: 'Retirement Planning Calculator',
    shortName: 'Retirement Planner',
    category: 'wealth-planning',
    categoryName: 'Wealth Planning Tools',
    iconName: 'Compass',
    popular: true,
    seoTitle: 'Retirement Planning Calculator – Corpus & Monthly SIP Planner | RajInvestBox',
    seoDescription:
      'Calculate inflation-adjusted retirement corpus, future monthly expenses, and required monthly SIP with lifecycle charts on RajInvestBox.',
    shortDescription:
      'Build an inflation-adjusted retirement corpus roadmap with accumulation and drawdown lifecycle projections.',
    longDescription:
      'Estimate how much you need to retire comfortably by combining inflation-adjusted living expenses, existing retirement savings, pre-retirement growth, and post-retirement real return assumptions.',
    formula: 'Corpus = E_ret × [ (1 − (1 + r_real)^−N) / r_real ] × (1 + r_real)',
    formulaVariables: [
      { symbol: 'E_ret', meaning: 'Inflation-adjusted annual living expense at retirement age' },
      { symbol: 'r_real', meaning: 'Real post-retirement return = ((1 + r_post) ÷ (1 + inflation)) − 1' },
      { symbol: 'N', meaning: 'Expected years spent in retirement (Life Expectancy − Retirement Age)' },
    ],
    compoundingAssumption:
      'Inflates today’s monthly expenses to retirement age, discounts post-retirement withdrawals using the exact Fisher real rate of return, compounds existing savings at the pre-retirement rate, and calculates required monthly SIP (beginning-of-month) to close any corpus gap.',
    exampleCalculation: {
      title: 'Retiring at 60 Starting at Age 30',
      inputs: [
        'Current Age: 30 · Retirement Age: 60 · Life Expectancy: 85',
        'Current Monthly Expense: ₹60,000 · Inflation: 6%',
        'Pre-Retirement Return: 11% · Post-Retirement Return: 7.5%',
        'Existing Savings: ₹5,00,000',
      ],
      outcome:
        'Monthly Expense at 60: ₹3,44,610 · Required Corpus: ₹8.79 Cr · Required Monthly SIP: ₹26,800 (illustrative)',
      explanation:
        'Long-term inflation dramatically increases future living costs, while starting early lets compounding keep the required monthly SIP achievable.',
    },
    howToUse: [
      'Set your Current Age, Target Retirement Age, and planned Life Expectancy.',
      'Enter your current monthly lifestyle expenses and expected long-term inflation rate.',
      'Adjust pre-retirement and more conservative post-retirement expected return rates.',
      'Include any existing retirement savings to calculate the exact corpus gap and monthly SIP needed.',
    ],
    howItWorks:
      'The planner models two distinct life stages: an accumulation phase where existing savings and monthly SIPs compound toward retirement, followed by a retirement drawdown phase where inflation-indexed annual expenses are withdrawn from the portfolio.',
    relatedIds: ['inflation-calculator', 'swp-calculator', 'sip-calculator', 'portfolio-allocation-calculator'],
    faqs: [
      {
        question: 'Why should post-retirement return expectations usually be lower than pre-retirement returns?',
        answer:
          'During retirement, portfolios typically shift toward lower-volatility income and debt assets to protect against major market downturns while drawing living expenses.',
      },
      {
        question: 'Does this account for pension income or healthcare spikes?',
        answer:
          'This tool models expenses funded purely from your retirement corpus. If you expect guaranteed pension income, you may reduce the current monthly expense input accordingly, while keeping a buffer for healthcare.',
      },
    ],
  },
  {
    id: 'inflation-calculator',
    slug: 'inflation-calculator',
    path: '/tools/inflation-calculator',
    name: 'Inflation Calculator',
    shortName: 'Inflation Calculator',
    category: 'wealth-planning',
    categoryName: 'Wealth Planning Tools',
    iconName: 'Flame',
    popular: false,
    seoTitle: 'Inflation Calculator – Future Cost & Purchasing Power Erosion | RajInvestBox',
    seoDescription:
      'Calculate the future cost of expenses and measure purchasing power erosion over time with the RajInvestBox Inflation Calculator.',
    shortDescription:
      'Measure how annual inflation raises future living costs and erodes the purchasing power of idle cash.',
    longDescription:
      'Quantify both sides of inflation: what today’s expenses or goals will cost in the future, and how much purchasing power a fixed sum of cash retains after years of compounding price increases.',
    formula: 'Future Cost = PV × (1 + i)^n   |   Purchasing Power = PV ÷ (1 + i)^n',
    formulaVariables: [
      { symbol: 'PV', meaning: 'Current cost or cash amount in today’s money' },
      { symbol: 'i', meaning: 'Expected annual inflation rate (decimal)' },
      { symbol: 'n', meaning: 'Number of years into the future' },
    ],
    compoundingAssumption:
      'Assumes a steady annual compounded inflation rate i over n years. Real-world inflation fluctuates year to year and differs by category (education, healthcare, housing).',
    exampleCalculation: {
      title: '15-Year Impact of 6% Annual Inflation',
      inputs: ['Current Cost / Cash: ₹1,00,000', 'Annual Inflation: 6%', 'Time Horizon: 15 years'],
      outcome: 'Future Equivalent Cost: ₹2,39,656 · Purchasing Power of ₹1,00,000: ₹41,727 (−58.3%)',
      explanation:
        'At 6% annual inflation, goods costing ₹1,00,000 today would cost nearly ₹2.40 lakh in 15 years, while uninvested cash loses more than half its real buying power.',
    },
    howToUse: [
      'Enter a current expense, goal cost, or cash sum.',
      'Select an expected annual inflation rate (for example, 3%–7% depending on region and expense type).',
      'Choose the number of years and review both future cost escalation and purchasing power decline.',
    ],
    howItWorks:
      'Inflation compounds just like investment returns—except in reverse against idle cash. Comparing future cost and remaining purchasing power illustrates why long-term savings must aim to outpace inflation.',
    relatedIds: ['retirement-planning-calculator', 'investment-goal-calculator', 'fd-calculator', 'compound-interest-calculator'],
    faqs: [
      {
        question: 'Why do education and healthcare often need higher inflation assumptions?',
        answer:
          'Headline consumer inflation (CPI) averages a broad basket of goods, whereas tuition and medical expenses historically rise faster than general CPI in many countries.',
      },
      {
        question: 'What is a real rate of return?',
        answer:
          'Real return measures investment growth after removing inflation, showing the true increase in your purchasing power.',
      },
    ],
  },
  {
    id: 'portfolio-allocation-calculator',
    slug: 'portfolio-allocation-calculator',
    path: '/tools/portfolio-allocation-calculator',
    name: 'Portfolio Allocation Calculator',
    shortName: 'Portfolio Allocation',
    category: 'wealth-planning',
    categoryName: 'Wealth Planning Tools',
    iconName: 'PieChart',
    popular: false,
    seoTitle: 'Portfolio Allocation Calculator – Asset Mix & Weighted Return | RajInvestBox',
    seoDescription:
      'Design a diversified portfolio across Equity, Debt, Gold, International Equity, and Cash with weighted return estimates on RajInvestBox.',
    shortDescription:
      'Allocate capital across Equity, Debt, Gold, Global Equity, and Cash with blended return projections.',
    longDescription:
      'Structure your investment mix across five core asset classes, apply risk-profile presets or custom percentages, calculate capital per asset, and model an illustrative 10-year blended trajectory.',
    formula: 'Weighted Return = Σ (Weight_i × Expected Return_i)',
    formulaVariables: [
      { symbol: 'Weight_i', meaning: 'Percentage share allocated to asset class i (total must equal 100%)' },
      { symbol: 'Expected Return_i', meaning: 'Hypothetical long-term annual return for asset class i' },
      { symbol: 'Blended Projection', meaning: 'Sum of individual asset class compounded projections over horizon' },
    ],
    compoundingAssumption:
      'Validates that weights sum to 100%. Calculates capital split immediately and projects each asset independently at its hypothetical return rate (without assuming periodic rebalancing) for educational comparison.',
    exampleCalculation: {
      title: 'Balanced Growth Portfolio ($100,000)',
      inputs: ['Domestic Equity: 50% (11%)', 'Debt/Bonds: 25% (6.5%)', 'International Equity: 15% (10%)', 'Gold: 5% (7.5%)', 'Cash: 5% (4%)'],
      outcome: 'Weighted Expected Return: 9.20% · Illustrative 10-Year Value: $248,650',
      explanation:
        'Combining growth-oriented equities with stabilizing debt, gold, and liquid cash smooths portfolio concentration while targeting balanced long-term compounding.',
    },
    howToUse: [
      'Enter your total investable portfolio amount and select a horizon.',
      'Start with a preset profile (Conservative, Moderate, Growth, Aggressive) or customize each asset weight.',
      'Ensure total allocation equals 100% (or click Auto-Balance to normalize weights).',
      'Inspect capital allocation per asset class, weighted expected return, and visual allocation charts.',
    ],
    howItWorks:
      'Asset allocation determines how your capital is distributed across distinct return and risk drivers. This tool translates percentages into exact currency allocations and shows how blended expected returns compound.',
    relatedIds: ['retirement-planning-calculator', 'investment-goal-calculator', 'sip-calculator', 'risk-reward-calculator'],
    faqs: [
      {
        question: 'Are the risk profile presets personalized financial advice?',
        answer:
          'No. The Conservative, Moderate, Growth, and Aggressive presets are strictly educational starting templates. Your actual allocation depends on your goals, time horizon, liquidity needs, and risk tolerance.',
      },
      {
        question: 'Why should portfolios be rebalanced periodically?',
        answer:
          'Over time, faster-growing assets expand beyond their target weight. Periodic rebalancing restores your intended risk profile by trimming overweight assets and adding to underweight ones.',
      },
    ],
  },
  {
    id: 'investment-goal-calculator',
    slug: 'investment-goal-calculator',
    path: '/tools/investment-goal-calculator',
    name: 'Investment Goal Calculator',
    shortName: 'Investment Goal',
    category: 'wealth-planning',
    categoryName: 'Wealth Planning Tools',
    iconName: 'Target',
    popular: false,
    seoTitle: 'Investment Goal Calculator – Required SIP & Lumpsum Planner | RajInvestBox',
    seoDescription:
      'Calculate the exact monthly SIP or upfront lumpsum needed to reach any inflation-adjusted financial goal on RajInvestBox.',
    shortDescription:
      'Find the exact monthly SIP or one-time lumpsum required to fund an inflation-adjusted life goal.',
    longDescription:
      'Reverse-engineer major milestones—such as higher education, a home down payment, or financial independence—by factoring in future inflation, existing earmarked savings, and expected returns.',
    formula: 'Required SIP = Funding Gap ÷ [ ((1 + i)^n − 1) / i × (1 + i) ]',
    formulaVariables: [
      { symbol: 'Inflation-Adjusted Goal', meaning: 'Goal Today × (1 + inflation)^Years' },
      { symbol: 'Funding Gap', meaning: 'Inflation-Adjusted Goal − Future Value of Existing Savings' },
      { symbol: 'Required Lumpsum', meaning: 'Funding Gap ÷ (1 + r)^Years' },
    ],
    compoundingAssumption:
      'Adjusts your target goal upward for annual inflation, compounds existing earmarked savings at the expected return rate, and solves for both the Required Monthly SIP (beginning-of-month) and equivalent Required Lumpsum Today.',
    exampleCalculation: {
      title: 'Higher Education Fund in 12 Years',
      inputs: ['Goal Cost Today: ₹25,00,000', 'Years to Goal: 12', 'Expected Return: 11%', 'Inflation: 6%', 'Existing Savings: ₹3,00,000'],
      outcome: 'Inflation-Adjusted Goal: ₹50,30,491 · Existing Savings FV: ₹10,49,535 · Required Monthly SIP: ₹13,275',
      explanation:
        'Accounting for 6% annual inflation doubles the nominal goal over 12 years; earmarking ₹3 lakh today covers over ₹10.49 lakh of the future need, reducing the monthly SIP required.',
    },
    howToUse: [
      'Enter the cost of your financial goal in today’s prices.',
      'Set the number of years until you need the funds and an appropriate inflation rate (set 0% if already nominal).',
      'Enter your expected annual return and any savings already set aside for this goal.',
      'Compare the Required Monthly SIP versus the Required Lumpsum Today.',
    ],
    howItWorks:
      'Working backward from an inflation-adjusted target turns an abstract aspiration into a concrete monthly saving requirement, showing exactly how starting early or adding initial savings reduces ongoing effort.',
    relatedIds: ['sip-calculator', 'inflation-calculator', 'retirement-planning-calculator', 'lumpsum-calculator'],
    faqs: [
      {
        question: 'Should I include inflation when setting a goal amount?',
        answer:
          'If your goal is priced in today’s money (like current college tuition or a house price), include an inflation rate so your target corpus matches actual future costs. Set inflation to 0% if your target is already a fixed future figure.',
      },
      {
        question: 'What if my existing savings already exceed the future goal?',
        answer:
          'When existing savings compounded at the expected rate surpass the inflation-adjusted goal, the funding gap and required monthly SIP will rightly display as zero.',
      },
    ],
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getToolsByCategory(category: ToolCategoryId): ToolDefinition[] {
  return TOOLS.filter((t) => t.category === category);
}

export function getPopularTools(): ToolDefinition[] {
  return TOOLS.filter((t) => t.popular);
}
