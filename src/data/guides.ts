import { ToolSlug } from './tools';

export interface EducationalGuide {
  id: string;
  title: string;
  shortTitle: string;
  readTime: string;
  category: string;
  summary: string;
  keyTakeaways: string[];
  body: string[];
  practicalExample: string;
  relatedToolSlug: ToolSlug;
  relatedToolName: string;
}

export const INVESTMENT_GUIDES: EducationalGuide[] = [
  {
    id: 'what-is-sip',
    title: 'What is SIP (Systematic Investment Plan)?',
    shortTitle: 'What is SIP?',
    readTime: '4 min read',
    category: 'Mutual Funds',
    summary:
      'A structured approach to investing a fixed amount at regular intervals—typically monthly—to build long-term financial discipline and average out purchase costs.',
    keyTakeaways: [
      'Automates investing on a set schedule instead of trying to predict short-term market highs and lows.',
      'Uses rupee/dollar-cost averaging: fixed installments buy more units when prices dip and fewer when prices rise.',
      'Returns remain market-linked and are never guaranteed; time horizon and asset selection drive outcomes.',
    ],
    body: [
      'A Systematic Investment Plan (SIP) is a method of investing rather than an asset class by itself. Instead of committing a large sum all at once, an investor contributes a chosen fixed amount every month or quarter into a mutual fund or index fund.',
      'By spreading purchases across market cycles, SIPs help reduce the emotional stress of timing the market. Over multi-year horizons, consistent contributions combined with reinvested returns allow compounding to build substantial wealth from manageable monthly savings.',
      'Investors should remember that SIPs do not eliminate market risk or guarantee profits. Reviewing fund expense ratios, aligning the underlying fund with your time horizon, and periodically increasing contributions (Step-Up SIP) as income rises are practical ways to keep a plan resilient.',
    ],
    practicalExample:
      'Investing ₹10,000 monthly for 15 years deploys ₹18,00,000 of your own capital. At an illustrative 12% annual rate, compounding adds roughly ₹32.45 lakh—though actual market returns will vary year by year.',
    relatedToolSlug: 'sip-calculator',
    relatedToolName: 'Open SIP Calculator',
  },
  {
    id: 'what-is-swp',
    title: 'What is SWP (Systematic Withdrawal Plan)?',
    shortTitle: 'What is SWP?',
    readTime: '4 min read',
    category: 'Income & Cash Flow',
    summary:
      'The mirror image of a SIP—an automated schedule for drawing periodic cash flow from an existing investment corpus while keeping remaining capital invested.',
    keyTakeaways: [
      'Provides predictable monthly or quarterly payouts useful during retirement or sabbaticals.',
      'Remaining units stay invested and continue participating in market gains or losses.',
      'Setting a sustainable withdrawal rate is critical so the corpus does not deplete prematurely during market downturns.',
    ],
    body: [
      'A Systematic Withdrawal Plan (SWP) lets you instruct a fund to redeem a fixed cash amount (or fixed number of units) at regular intervals and transfer the proceeds to your bank account.',
      'Because only the required units are sold each month, the rest of your corpus continues compounding. However, SWPs carry sequence-of-returns risk: if markets drop steeply early in your withdrawal period, selling more units at lower prices can shrink your portfolio faster than a constant-return formula predicts.',
      'Conservative planners often pair an SWP with a cash or short-term debt buffer covering 1–3 years of expenses and test lower expected return rates before committing to a withdrawal schedule.',
    ],
    practicalExample:
      'Withdrawing ₹20,000 per month from a ₹30,00,000 corpus equals an 8% annual withdrawal rate. If the portfolio earns a hypothetical 8% net, principal remains roughly steady; earning less gradually draws down capital.',
    relatedToolSlug: 'swp-calculator',
    relatedToolName: 'Open SWP Calculator',
  },
  {
    id: 'what-is-cagr',
    title: 'What is CAGR (Compound Annual Growth Rate)?',
    shortTitle: 'What is CAGR?',
    readTime: '3 min read',
    category: 'Performance Metrics',
    summary:
      'The single smoothed annual rate of return that connects an investment’s starting value to its ending value over a multi-year period.',
    keyTakeaways: [
      'Allows fair apples-to-apples comparisons across investments held for different durations.',
      'Accounts for compounding, unlike simple arithmetic average returns.',
      'Masks year-to-year volatility and is best suited for single one-time investments rather than staggered SIPs.',
    ],
    body: [
      'If an investment grows by 50% over 3 years, saying "16.67% per year" overstates the annual compounding rate because gains in Year 1 also earn returns in Years 2 and 3. Compound Annual Growth Rate (CAGR) solves this by finding the exact constant annual growth rate—14.47% in this case—that produces a 50% cumulative gain over 3 years.',
      'CAGR is widely used across equity indices, stocks, fixed deposits, and business revenue reporting. Its main limitation is that it only looks at the starting point and ending point, ignoring interim drawdowns or multiple cash flows made in between.',
    ],
    practicalExample:
      'Growing $10,000 to $20,000 in 6 years equals a 100% absolute gain and a 12.25% CAGR—meaning the investment grew at an equivalent constant rate of 12.25% each year.',
    relatedToolSlug: 'cagr-calculator',
    relatedToolName: 'Open CAGR Calculator',
  },
  {
    id: 'what-is-xirr',
    title: 'What is XIRR (Extended Internal Rate of Return)?',
    shortTitle: 'What is XIRR?',
    readTime: '4 min read',
    category: 'Performance Metrics',
    summary:
      'The standard annualized return metric when you invest or withdraw multiple amounts on irregular dates—such as SIPs, top-ups, and partial redemptions.',
    keyTakeaways: [
      'Assigns exact calendar dates to every inflow and outflow rather than assuming equal periods.',
      'Accurately reflects how long each individual rupee or dollar remained invested.',
      'Standardized across mutual fund statements, wealth trackers, and spreadsheet software.',
    ],
    body: [
      'Most real investors do not invest a single lumpsum and leave it untouched. Instead, they run monthly SIPs, add occasional bonuses, and sometimes withdraw part of their portfolio early. In those situations, CAGR cannot accurately measure performance because different portions of capital worked for different lengths of time.',
      'Extended Internal Rate of Return (XIRR) solves for the single annualized return rate that discounts every dated cash flow back to a Net Present Value of zero. Money leaving your pocket is entered as negative, while redemptions and your latest portfolio valuation are entered as positive.',
      'Note that over very short holding periods (such as a few weeks or months), annualized XIRR can look extreme because it projects short-term movement across a full 365-day year. XIRR is most informative over periods exceeding one year.',
    ],
    practicalExample:
      'If you invest ₹50,000 in January, another ₹50,000 in October, and your portfolio is worth ₹1,12,000 the following January, XIRR reflects that the second half was only invested for 3 months—reporting a higher annualized return than a naive 12% simple gain.',
    relatedToolSlug: 'xirr-calculator',
    relatedToolName: 'Open XIRR Calculator',
  },
  {
    id: 'what-is-compound-interest',
    title: 'What is Compound Interest?',
    shortTitle: 'What is Compound Interest?',
    readTime: '3 min read',
    category: 'Core Fundamentals',
    summary:
      'The mechanism where returns earned in each period are reinvested to generate their own returns in future periods, turning linear saving into exponential growth.',
    keyTakeaways: [
      'Depends on three levers: principal contributed, rate of return, and time invested.',
      'Time is the most powerful multiplier because growth accelerates most sharply in the final third of a horizon.',
      'Compounding also works against you in high-interest debt and annual fund fees.',
    ],
    body: [
      'Simple interest rewards only your original deposit. Compound interest rewards your original deposit plus every dollar of accumulated interest from earlier periods. Early on, the curve looks almost flat; over 15, 20, or 30 years, the gap between simple and compound growth becomes dramatic.',
      'Compounding frequency—daily, monthly, quarterly, or annually—also influences your Effective Annual Rate (EAR). More frequent compounding adds a modest edge, though consistency of contributions and staying invested for long horizons usually have a far greater impact.',
    ],
    practicalExample:
      '$10,000 earning 8% simple interest grows to $26,000 in 20 years. Compounded annually at the same 8%, it reaches $46,610—more than $20,600 in extra interest earned purely on prior interest.',
    relatedToolSlug: 'compound-interest-calculator',
    relatedToolName: 'Open Compound Interest Calculator',
  },
  {
    id: 'what-is-asset-allocation',
    title: 'What is Asset Allocation?',
    shortTitle: 'What is Asset Allocation?',
    readTime: '4 min read',
    category: 'Wealth Planning',
    summary:
      'Dividing your investment portfolio across distinct asset classes—such as equities, bonds, gold, and cash—to balance growth objectives with downside stability.',
    keyTakeaways: [
      'Different asset classes respond differently to economic growth, interest rates, and inflation.',
      'Your time horizon and liquidity needs matter more than short-term market headlines.',
      'Periodic rebalancing keeps portfolio risk aligned with your original plan.',
    ],
    body: [
      'Asset allocation is the blueprint of a portfolio. Equities generally provide long-term growth potential above inflation but experience substantial short-term drawdowns. High-quality bonds and fixed deposits offer steadier income and capital cushioning, while gold and cash can provide liquidity and crisis diversification.',
      'There is no single universal ratio that fits everyone. A goal 2 years away typically favors capital preservation in cash or short-term debt, whereas a 20-year retirement horizon can usually absorb higher equity exposure. Reviewing and rebalancing annually helps prevent market rallies from leaving you overexposed to risk.',
    ],
    practicalExample:
      'If a 60% Equity / 40% Debt portfolio rallies to 72% Equity / 28% Debt after a strong stock year, rebalancing trims excess equity or directs new savings into debt to restore the 60/40 risk profile.',
    relatedToolSlug: 'portfolio-allocation-calculator',
    relatedToolName: 'Open Portfolio Allocation Calculator',
  },
  {
    id: 'what-is-inflation',
    title: 'What is Inflation & Purchasing Power?',
    shortTitle: 'What is Inflation?',
    readTime: '3 min read',
    category: 'Core Fundamentals',
    summary:
      'The gradual rise in general prices over time, which steadily reduces how much a fixed unit of currency can buy in the future.',
    keyTakeaways: [
      'Even moderate 5%–6% annual inflation cuts the purchasing power of idle cash in half roughly every 12–14 years.',
      'Real return = investment return adjusted for inflation (and taxes).',
      'Category-specific costs such as healthcare and education often rise faster than headline CPI.',
    ],
    body: [
      'Inflation is often called a silent risk because the face value of money sitting in a low-interest account never declines, yet its real ability to pay for groceries, rent, healthcare, or tuition shrinks every year.',
      'When planning goals 5 to 30 years away, quoting costs in today’s prices can severely underfund your target. Always adjust long-term goals for expected inflation and evaluate investments by their real (post-inflation, post-tax) return rather than nominal interest rates alone.',
    ],
    practicalExample:
      'At 6% annual inflation, a lifestyle costing ₹50,000 per month today requires approximately ₹1,60,357 per month 20 years from now just to maintain the exact same standard of living.',
    relatedToolSlug: 'inflation-calculator',
    relatedToolName: 'Open Inflation Calculator',
  },
  {
    id: 'how-retirement-planning-works',
    title: 'How Does Retirement Planning Work?',
    shortTitle: 'Retirement Planning',
    readTime: '5 min read',
    category: 'Wealth Planning',
    summary:
      'A two-phase financial framework that estimates future inflation-adjusted living expenses, builds a resilient corpus during working years, and funds decades of post-retirement withdrawals.',
    keyTakeaways: [
      'Combines four core variables: time to retirement, inflation, pre-retirement return, and conservative post-retirement yield.',
      'Starting 5–10 years earlier significantly reduces the monthly investment required to build the same corpus.',
      'Requires periodic review as lifestyle expenses, family responsibilities, tax laws, and healthcare costs evolve.',
    ],
    body: [
      'Effective retirement planning works backward from the life you want to sustain after your active paycheck stops. First, estimate your current essential and discretionary annual living expenses, excluding costs that may end before retirement (like a paid-off mortgage) while adding realistic buffers for healthcare.',
      'Second, project those expenses forward to your target retirement age using a sensible inflation assumption. Third, estimate the corpus required to fund 25–30+ years of inflation-indexed withdrawals at a conservative post-retirement return rate.',
      'Finally, subtract the projected value of your existing retirement savings to identify your funding gap, and translate that gap into an actionable monthly investment plan. Revisiting your assumptions every year keeps the plan grounded in reality.',
    ],
    practicalExample:
      'Starting a retirement SIP at age 28 instead of age 38 gives your capital 10 extra years of compounding, often cutting the required monthly contribution by more than half for the same age-60 target.',
    relatedToolSlug: 'retirement-planning-calculator',
    relatedToolName: 'Open Retirement Planning Calculator',
  },
];

export const HOMEPAGE_FAQS: { question: string; answer: string }[] = [
  {
    question: 'Are all 18 investment calculators on RajInvestBox free to use?',
    answer:
      'Yes. Every calculator and educational guide on RajInvestBox is completely free to use with no account registration, subscriptions, or usage limits.',
  },
  {
    question: 'Do the calculators guarantee future investment returns?',
    answer:
      'No. All outputs are mathematical illustrations based strictly on the inputs and assumptions you enter. Actual investment returns depend on market conditions, taxes, fund fees, and inflation, and are never guaranteed.',
  },
  {
    question: 'Which currencies are supported across RajInvestBox?',
    answer:
      'You can switch instantly between INR (₹), USD ($), EUR (€), GBP (£), AED, SGD (S$), CAD (C$), and AUD (A$) on every monetary calculator so international and Indian investors alike can plan in their native currency.',
  },
  {
    question: 'Is my financial data stored on any server?',
    answer:
      'No. Every calculation runs locally inside your browser. Your numbers, cash flows, and portfolio inputs never leave your device.',
  },
  {
    question: 'What is the difference between CAGR and XIRR on RajInvestBox?',
    answer:
      'Use our CAGR Calculator for a single upfront investment measured between two dates. Use our XIRR Calculator whenever you have multiple investments, SIP installments, or partial withdrawals occurring on different dates.',
  },
  {
    question: 'Does RajInvestBox provide personalized financial or tax advice?',
    answer:
      'No. RajInvestBox (RajInvestBox.online) is an educational financial calculation platform built by Raj Singh Sengar under RajInvestBox Finance. Please consult a qualified financial advisor or tax professional before making investment decisions.',
  },
];
