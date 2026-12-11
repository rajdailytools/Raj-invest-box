import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Globe,
  Lock,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import {
  TOOLS,
  TOOL_CATEGORIES,
  getPopularTools,
  getToolsByCategory,
  ToolCategoryId,
} from '../data/tools';
import { HOMEPAGE_FAQS, INVESTMENT_GUIDES } from '../data/guides';
import { ToolCard } from '../components/ToolCard';
import { SafeImage } from '../components/SafeImage';
import { FAQAccordion } from '../components/FAQAccordion';
import {
  AdsterraBanner300x250,
  AdsterraBanner320x50,
} from '../components/ads/AdsterraBanner';
import { useSEO } from '../hooks/useSEO';
import {
  calculateFD,
  calculateLumpsum,
  calculatePPF,
  calculateSIP,
} from '../utils/calculators';
import { CURRENCIES, CurrencyCode, formatCurrency } from '../utils/currency';

const HERO_IMAGES = {
  workspace: '/src/assets/images/wealth_investment_workspace_1796614860204.jpg',
  growth: '/src/assets/images/investment_growth_analytics_1796614860514.jpg',
  planning: '/src/assets/images/financial_planning_office_1796614861982.jpg',
};

export function HomePage() {
  useSEO({
    title: 'RajInvestBox – Investment Calculators & Financial Planning Tools',
    description:
      'Calculate returns, compare investment options, plan financial goals, and understand your wealth journey with 18 precision online investment calculators.',
    path: '/',
    faqs: HOMEPAGE_FAQS,
  });

  // Section 3: Live Tool Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState<'all' | ToolCategoryId>('all');

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const catMatch = searchCategory === 'all' || tool.category === searchCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.categoryName.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, searchCategory]);

  // Section 9: Interactive Illustrative Comparison state
  const [compCurrency, setCompCurrency] = useState<CurrencyCode>('INR');
  const [compTotalBudget, setCompTotalBudget] = useState<number>(1200000);
  const [compYears, setCompYears] = useState<number>(10);

  const comparisonRows = useMemo(() => {
    const safeBudget = Math.max(12000, compTotalBudget || 12000);
    const safeYears = Math.min(30, Math.max(1, compYears || 10));
    const monthlySlice = safeBudget / (safeYears * 12);
    const annualSlice = safeBudget / safeYears;

    const sip = calculateSIP(monthlySlice, 12, safeYears, 0, 'beginning');
    const lumpsum = calculateLumpsum(safeBudget, 12, safeYears, 1);
    const fd = calculateFD(safeBudget, 7.0, safeYears, 4);
    const ppf = calculatePPF(annualSlice, 7.1, safeYears);

    return [
      {
        name: 'Equity Mutual Fund SIP',
        rateLabel: '12.0% p.a. (illustrative)',
        style: `Monthly ${formatCurrency(monthlySlice, compCurrency)}`,
        invested: sip.investedAmount,
        returns: sip.estimatedReturns,
        finalValue: sip.totalValue,
        link: '/tools/sip-calculator',
      },
      {
        name: 'One-Time Lumpsum',
        rateLabel: '12.0% p.a. (illustrative)',
        style: 'Upfront Day 1',
        invested: lumpsum.investedAmount,
        returns: lumpsum.estimatedReturns,
        finalValue: lumpsum.totalValue,
        link: '/tools/lumpsum-calculator',
      },
      {
        name: 'Cumulative Fixed Deposit',
        rateLabel: '7.0% p.a. quarterly',
        style: 'Upfront Day 1',
        invested: fd.investedAmount,
        returns: fd.interestEarned,
        finalValue: fd.maturityValue,
        link: '/tools/fd-calculator',
      },
      {
        name: 'Public Provident Fund (PPF)',
        rateLabel: '7.1% p.a. annual',
        style: `Annual ${formatCurrency(annualSlice, compCurrency)}`,
        invested: ppf.totalInvested,
        returns: ppf.totalInterest,
        finalValue: ppf.maturityValue,
        link: '/tools/ppf-calculator',
      },
    ];
  }, [compCurrency, compTotalBudget, compYears]);

  const popularTools = useMemo(() => getPopularTools(), []);
  const mutualFundTools = useMemo(() => getToolsByCategory('mutual-funds'), []);
  const stockTools = useMemo(() => getToolsByCategory('stock-market'), []);
  const wealthTools = useMemo(() => getToolsByCategory('wealth-planning'), []);
  const savingsTools = useMemo(() => getToolsByCategory('savings-investment'), []);

  return (
    <div>
      {/* SECTION 2: PREMIUM HERO SECTION WITH 3 DISTINCT INVESTMENT VISUALS */}
      <section className="relative overflow-hidden border-b border-[#E0EBE4] dark:border-[#213D32] bg-gradient-to-b from-[#EDF6F0] via-[#F5FAF7] to-[#F5FAF7] dark:from-[#0E231C] dark:via-[#0B1915] dark:to-[#0B1915]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm font-medium text-[#087F5B] dark:text-[#F1D58A]">
                RajInvestBox Finance · RajInvestBox.online · Precision Investment &amp; Currency Tools
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-[#152D27] dark:text-[#ECF6F2]">
                Make Smarter Investment Decisions.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#4E645C] dark:text-[#A4BBB1] max-w-xl">
                Calculate returns, compare investment options, plan financial goals and understand your wealth journey with powerful online investment tools.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/all-tools"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#087F5B] hover:bg-[#06694B] dark:bg-[#10A37F] dark:hover:bg-[#0D8E6E] text-white font-semibold text-sm sm:text-[15px] transition-colors shadow-sm whitespace-nowrap shrink-0"
                >
                  <span>Explore Investment Tools</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/tools/sip-calculator"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-[#142820] border border-[#CBE0D4] dark:border-[#284A3D] hover:border-[#087F5B] dark:hover:border-[#F1D58A] text-[#152D27] dark:text-[#ECF6F2] font-semibold text-sm sm:text-[15px] transition-colors whitespace-nowrap shrink-0"
                >
                  <Calculator className="w-4 h-4 text-[#087F5B] dark:text-[#F1D58A]" aria-hidden="true" />
                  <span>Start Calculating</span>
                </Link>
              </div>

              {/* Clean quiet trust highlights — zero pills */}
              <div className="pt-4 border-t border-[#E0EBE4] dark:border-[#213D32] grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <p className="font-financial text-xl sm:text-2xl font-bold text-[#152D27] dark:text-[#ECF6F2]">
                    18
                  </p>
                  <p className="text-xs text-[#5A6E66] dark:text-[#97AFA5] mt-0.5">
                    Focused Calculators
                  </p>
                </div>
                <div>
                  <p className="font-financial text-xl sm:text-2xl font-bold text-[#152D27] dark:text-[#ECF6F2]">
                    8
                  </p>
                  <p className="text-xs text-[#5A6E66] dark:text-[#97AFA5] mt-0.5">
                    Global Currencies
                  </p>
                </div>
                <div>
                  <p className="font-financial text-xl sm:text-2xl font-bold text-[#152D27] dark:text-[#ECF6F2]">
                    100%
                  </p>
                  <p className="text-xs text-[#5A6E66] dark:text-[#97AFA5] mt-0.5">
                    Browser-Side Privacy
                  </p>
                </div>
              </div>
            </div>

            {/* Right 3-Visual Editorial Composition */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-4 items-stretch">
                {/* Visual 1: Primary Wealth & Investment Workspace */}
                <div className="col-span-12 relative rounded-2xl overflow-hidden border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820] shadow-sm">
                  <SafeImage
                    src={HERO_IMAGES.workspace}
                    alt="Private wealth management desk with laptop displaying emerald and gold investment portfolio dashboard, notebook, and calculator"
                    fallbackTitle="Wealth & Investment Workspace"
                    className="w-full h-56 sm:h-64 object-cover"
                  />
                  {/* Illustrative sample metric card with explicit label */}
                  <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:min-w-[270px] rounded-xl bg-white/95 dark:bg-[#0E201A]/95 backdrop-blur-md border border-[#E0EBE4] dark:border-[#244337] px-4 py-3 shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[11px] font-medium text-[#5A6E66] dark:text-[#97AFA5]">
                        15-Yr SIP Example · 12% p.a.
                      </span>
                      <span className="text-[11px] font-medium text-[#9A7120] dark:text-[#F1D58A]">
                        Illustrative sample
                      </span>
                    </div>
                    <div className="mt-1 flex items-baseline justify-between gap-4">
                      <span className="font-financial text-lg font-bold text-[#087F5B] dark:text-[#10A37F]">
                        ₹50,45,760
                      </span>
                      <span className="font-financial text-xs text-[#5A6E66] dark:text-[#97AFA5]">
                        ₹10k/mo invested
                      </span>
                    </div>
                  </div>
                </div>

                {/* Visual 2: Investment Growth Visualization */}
                <div className="col-span-12 sm:col-span-6 relative rounded-2xl overflow-hidden border border-[#E0EBE4] dark:border-[#213D32] bg-[#0E201A]">
                  <SafeImage
                    src={HERO_IMAGES.growth}
                    alt="Emerald green and brushed champagne gold compounding investment growth curve visualization"
                    fallbackTitle="Compounding Growth Analytics"
                    className="w-full h-44 sm:h-48 object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1915]/90 via-[#0B1915]/55 to-transparent p-3.5">
                    <p className="text-[11px] text-[#F1D58A] font-medium">
                      Illustrative sample · CAGR Model
                    </p>
                    <p className="font-financial text-sm font-semibold text-white">
                      2.0× Capital in ~6 Yrs @ 12%
                    </p>
                  </div>
                </div>

                {/* Visual 3: Financial Planning Office */}
                <div className="col-span-12 sm:col-span-6 relative rounded-2xl overflow-hidden border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820]">
                  <SafeImage
                    src={HERO_IMAGES.planning}
                    alt="Financial planner reviewing structured portfolio allocation reports and wealth planning charts in a sunlit modern office"
                    fallbackTitle="Structured Financial Planning"
                    className="w-full h-44 sm:h-48 object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1915]/90 via-[#0B1915]/55 to-transparent p-3.5">
                    <p className="text-[11px] text-[#F1D58A] font-medium">
                      Illustrative sample · Asset Mix
                    </p>
                    <p className="font-financial text-sm font-semibold text-white">
                      60% Equity · 30% Debt · 10% Gold
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INVESTMENT TOOLS SEARCH */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14" aria-labelledby="search-tools-heading">
        <div className="rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2
                id="search-tools-heading"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-[#152D27] dark:text-[#ECF6F2]"
              >
                Find the Exact Investment Calculator You Need
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#5A6E66] dark:text-[#97AFA5]">
                Search across all 18 mutual fund, stock market, deposit, and retirement calculators instantly.
              </p>
            </div>

            <div className="w-full lg:max-w-md relative">
              <Search
                className="w-4 h-4 text-[#087F5B] dark:text-[#10A37F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search investment calculators"
                placeholder="Search SIP, XIRR, CAGR, FD, Retirement..."
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337] text-sm text-[#152D27] dark:text-[#ECF6F2] placeholder:text-[#71827A] dark:placeholder:text-[#97AFA5] focus:outline-none focus:border-[#087F5B] dark:focus:border-[#10A37F]"
              />
            </div>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {[
              { id: 'all' as const, label: 'All 18 Tools' },
              ...TOOL_CATEGORIES.map((c) => ({ id: c.id, label: c.shortName })),
            ].map((tab) => {
              const active = searchCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSearchCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#087F5B] dark:bg-[#10A37F] text-white'
                      : 'bg-[#F5FAF7] dark:bg-[#0B1915] text-[#39524A] dark:text-[#A4BBB1] hover:text-[#087F5B] dark:hover:text-[#F1D58A] border border-[#E0EBE4] dark:border-[#213D32]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Search Results Preview when filtering or searching */}
          {(searchQuery.trim() !== '' || searchCategory !== 'all') && (
            <div className="mt-6 pt-6 border-t border-[#E0EBE4] dark:border-[#213D32]">
              {filteredTools.length === 0 ? (
                <p className="text-sm text-[#5A6E66] dark:text-[#97AFA5] py-4">
                  No calculators matched “{searchQuery}”. Clear your search or browse categories below.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredTools.map((tool) => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4: POPULAR INVESTMENT CALCULATORS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" aria-labelledby="popular-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] mb-1.5">
              Most Frequently Used
            </p>
            <h2
              id="popular-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#152D27] dark:text-[#ECF6F2]"
            >
              Popular Investment Calculators
            </h2>
          </div>
          <Link
            to="/all-tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F5B] dark:text-[#F1D58A] hover:underline whitespace-nowrap shrink-0"
          >
            <span>View all 18 calculators</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* SECTION 5: EXPLORE TOOLS BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14" aria-labelledby="categories-heading">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] mb-1.5">
            Structured Financial Suite
          </p>
          <h2
            id="categories-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-[#152D27] dark:text-[#ECF6F2]"
          >
            Explore Tools by Category
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#5A6E66] dark:text-[#97AFA5]">
            Four focused wealth disciplines covering mutual funds, equities, fixed-income savings, and long-term planning.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TOOL_CATEGORIES.map((cat, idx) => (
            <Link
              key={cat.id}
              to={`/all-tools?category=${cat.id}`}
              className="group flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] hover:border-[#087F5B] dark:hover:border-[#10A37F] transition-all"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-financial text-[#5A6E66] dark:text-[#97AFA5] mb-4">
                  <span>0{idx + 1}</span>
                  <span>{cat.count} calculators</span>
                </div>
                <h3 className="text-lg font-bold text-[#152D27] dark:text-[#ECF6F2] group-hover:text-[#087F5B] dark:group-hover:text-[#F1D58A] transition-colors mb-2">
                  {cat.name}
                </h3>
                <p className="text-sm leading-relaxed text-[#5A6E66] dark:text-[#97AFA5]">
                  {cat.description}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E0EBE4]/70 dark:border-[#213D32] inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F5B] dark:text-[#10A37F]">
                <span>Explore category</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 6: SIP AND MUTUAL FUND TOOLS */}
      <section className="border-y border-[#E0EBE4] dark:border-[#213D32] bg-white/70 dark:bg-[#0F211A]/60 py-14" aria-labelledby="mf-tools-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] mb-1.5">
                Category A · 5 Calculators
              </p>
              <h2
                id="mf-tools-heading"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-[#152D27] dark:text-[#ECF6F2]"
              >
                SIP and Mutual Fund Tools
              </h2>
            </div>
            <Link
              to="/all-tools?category=mutual-funds"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F5B] dark:text-[#F1D58A] hover:underline whitespace-nowrap shrink-0"
            >
              <span>All mutual fund tools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {mutualFundTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} showCategory={false} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: STOCK MARKET CALCULATORS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14" aria-labelledby="stock-tools-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] mb-1.5">
              Category B · 5 Calculators
            </p>
            <h2
              id="stock-tools-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#152D27] dark:text-[#ECF6F2]"
            >
              Stock Market Calculators
            </h2>
          </div>
          <Link
            to="/all-tools?category=stock-market"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F5B] dark:text-[#F1D58A] hover:underline whitespace-nowrap shrink-0"
          >
            <span>All stock market tools</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {stockTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} showCategory={false} />
          ))}
        </div>
      </section>

      {/* SECTION 8: RETIREMENT, SAVINGS AND WEALTH PLANNING */}
      <section className="border-y border-[#E0EBE4] dark:border-[#213D32] bg-white/70 dark:bg-[#0F211A]/60 py-14" aria-labelledby="wealth-tools-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] mb-1.5">
                Categories C &amp; D · 8 Calculators
              </p>
              <h2
                id="wealth-tools-heading"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-[#152D27] dark:text-[#ECF6F2]"
              >
                Retirement and Wealth Planning
              </h2>
            </div>
            <Link
              to="/all-tools?category=wealth-planning"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F5B] dark:text-[#F1D58A] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Explore wealth &amp; savings tools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {wealthTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
            {savingsTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* USD TO MXN MEXICO CURRENCY TOOLS NETWORK SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14" aria-labelledby="usd-mxn-spotlight-heading">
        <div className="rounded-2xl border border-[#CBE0D4] dark:border-[#213D32] bg-gradient-to-r from-[#0B2D22] via-[#0F3D2E] to-[#142820] p-6 sm:p-8 lg:p-10 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F1D58A]">
                New Collection · Finanzas México &amp; EE. UU. (Español)
              </p>
              <h2
                id="usd-mxn-spotlight-heading"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
              >
                USD to MXN Currency Tools &amp; Precio del Dólar Hoy en México
              </h2>
              <p className="text-sm sm:text-base text-[#C7DCD3] leading-relaxed max-w-2xl">
                Access 15 dedicated currency exchange tools powered by live reference exchange rates — including USD/MXN converters, remittance &amp; fee calculators, Mexican bank quote comparison, historical charts, CSV conversion tables, and 6 Spanish guides.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <Link
                to="/finance/currency-tools"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D6A84F] hover:bg-[#F1D58A] text-[#152D27] text-sm font-bold transition-colors"
              >
                <span>Explore 15 USD/MXN Tools</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/finance/precio-del-dolar-hoy"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-colors"
              >
                <span>Precio del Dólar Hoy</span>
              </Link>
              <Link
                to="/finance/guides"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-[#F1D58A] text-sm font-semibold transition-colors"
              >
                <span>6 Guías USD/MXN</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: INVESTMENT COMPARISON SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" aria-labelledby="comparison-heading">
        <div className="rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-[#E0EBE4] dark:border-[#213D32]">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] mb-1.5">
                  Side-by-Side Scenario Modeling · Hypothetical Estimates
                </p>
                <h2
                  id="comparison-heading"
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-[#152D27] dark:text-[#ECF6F2]"
                >
                  Compare Investment Approaches Side by Side
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#5A6E66] dark:text-[#97AFA5]">
                  Adjust total capital and holding horizon to compare how different contribution styles and illustrative return assumptions compound over time.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:w-auto">
                <div>
                  <label htmlFor="comp-currency" className="block text-xs font-medium text-[#5A6E66] dark:text-[#97AFA5] mb-1">
                    Currency
                  </label>
                  <select
                    id="comp-currency"
                    value={compCurrency}
                    onChange={(e) => setCompCurrency(e.target.value as CurrencyCode)}
                    className="w-full h-10 px-3 rounded-lg bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337] text-sm font-medium text-[#152D27] dark:text-[#ECF6F2]"
                  >
                    {CURRENCIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="comp-budget" className="block text-xs font-medium text-[#5A6E66] dark:text-[#97AFA5] mb-1">
                    Total Capital
                  </label>
                  <input
                    id="comp-budget"
                    type="number"
                    min={12000}
                    step={50000}
                    value={compTotalBudget}
                    onChange={(e) => setCompTotalBudget(Number(e.target.value))}
                    className="w-full h-10 px-3 rounded-lg bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337] text-sm font-financial text-[#152D27] dark:text-[#ECF6F2]"
                  />
                </div>

                <div>
                  <label htmlFor="comp-years" className="block text-xs font-medium text-[#5A6E66] dark:text-[#97AFA5] mb-1">
                    Horizon (Years)
                  </label>
                  <input
                    id="comp-years"
                    type="number"
                    min={1}
                    max={30}
                    value={compYears}
                    onChange={(e) => setCompYears(Number(e.target.value))}
                    className="w-full h-10 px-3 rounded-lg bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337] text-sm font-financial text-[#152D27] dark:text-[#ECF6F2]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F5FAF7] dark:bg-[#0E201A] border-b border-[#E0EBE4] dark:border-[#213D32] text-xs font-semibold text-[#5A6E66] dark:text-[#97AFA5]">
                  <th className="py-3.5 px-6">Investment Method</th>
                  <th className="py-3.5 px-4">Assumed Rate</th>
                  <th className="py-3.5 px-4">Contribution Pattern</th>
                  <th className="py-3.5 px-4 text-right">Total Invested</th>
                  <th className="py-3.5 px-4 text-right">Est. Gains</th>
                  <th className="py-3.5 px-6 text-right">Est. Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0EBE4] dark:divide-[#213D32] text-sm">
                {comparisonRows.map((row) => (
                  <tr
                    key={row.name}
                    className="hover:bg-[#F5FAF7]/80 dark:hover:bg-[#0E201A]/70 transition-colors"
                  >
                    <td className="py-4 px-6 font-semibold text-[#152D27] dark:text-[#ECF6F2]">
                      <Link to={row.link} className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] inline-flex items-center gap-1.5">
                        <span>{row.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#71827A]" aria-hidden="true" />
                      </Link>
                    </td>
                    <td className="py-4 px-4 font-financial text-xs sm:text-sm text-[#5A6E66] dark:text-[#97AFA5]">
                      {row.rateLabel}
                    </td>
                    <td className="py-4 px-4 text-[#5A6E66] dark:text-[#97AFA5]">{row.style}</td>
                    <td className="py-4 px-4 text-right font-financial text-[#152D27] dark:text-[#ECF6F2]">
                      {formatCurrency(row.invested, compCurrency)}
                    </td>
                    <td className="py-4 px-4 text-right font-financial font-medium text-[#087F5B] dark:text-[#10A37F]">
                      +{formatCurrency(row.returns, compCurrency)}
                    </td>
                    <td className="py-4 px-6 text-right font-financial font-bold text-[#152D27] dark:text-[#F1D58A]">
                      {formatCurrency(row.finalValue, compCurrency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-3.5 bg-[#F5FAF7] dark:bg-[#0E201A] border-t border-[#E0EBE4] dark:border-[#213D32] text-xs text-[#5A6E66] dark:text-[#97AFA5]">
            Note: Comparison rates (12% equity illustration, 7% FD, 7.1% PPF) are hypothetical benchmarks before taxes, fees, and market volatility. Actual returns vary significantly by instrument and market cycle.
          </div>
        </div>
      </section>

      {/* SECTION 10: WHY CHOOSE RAJINVESTBOX? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-labelledby="why-choose-heading">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] mb-1.5">
            Built for Clarity &amp; Trust
          </p>
          <h2
            id="why-choose-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-[#152D27] dark:text-[#ECF6F2]"
          >
            Why Choose RajInvestBox?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: CheckCircle2,
              title: 'Transparent Math Formulas',
              desc: 'Every calculator openly documents its exact mathematical formula, compounding convention, and worked sample calculation.',
            },
            {
              icon: Globe,
              title: 'Multi-Currency Planning',
              desc: 'Switch seamlessly across INR, USD, EUR, GBP, AED, SGD, CAD, and AUD with region-aware formatting for global investors.',
            },
            {
              icon: SlidersHorizontal,
              title: 'Interactive Visual Charts',
              desc: 'Inspect year-by-year compounding trajectories, invested-versus-returns splits, and portfolio allocations in real time.',
            },
            {
              icon: Lock,
              title: 'Private by Architecture',
              desc: 'All calculations execute directly inside your browser with zero account sign-ups, paywalls, or server-side data collection.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#087F5B]/10 dark:bg-[#10A37F]/15 text-[#087F5B] dark:text-[#F1D58A] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#152D27] dark:text-[#ECF6F2] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#5A6E66] dark:text-[#97AFA5]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 11: HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14" aria-labelledby="how-it-works-heading">
        <div className="rounded-2xl bg-[#0B2D22] dark:bg-[#11261E] text-[#ECF6F2] p-8 sm:p-10 lg:p-12 border border-[#174838] dark:border-[#213D32]">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#F1D58A] mb-1.5">
              Three-Step Financial Workflow
            </p>
            <h2
              id="how-it-works-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
            >
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: '01',
                title: 'Choose Your Calculator',
                desc: 'Pick from 18 focused calculators across mutual funds, stock analytics, fixed deposits, and long-term wealth planning.',
              },
              {
                num: '02',
                title: 'Configure Inputs & Currency',
                desc: 'Enter your investment amounts, expected return assumptions, duration, and preferred currency using precision fields or sliders.',
              },
              {
                num: '03',
                title: 'Review Charts & Export',
                desc: 'Examine projected growth curves, verify compounding formulas, copy summary figures, or download a CSV schedule for your records.',
              },
            ].map((step) => (
              <div key={step.num} className="space-y-3 border-t border-white/15 pt-5">
                <p className="font-financial text-sm font-semibold text-[#F1D58A]">
                  Step {step.num}
                </p>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-[#C7DCD3]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Informational Advertisement Slot between How It Works and Investment Guides */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <AdsterraBanner300x250 visibility="desktop" />
        <AdsterraBanner320x50 visibility="mobile" />
      </div>

      {/* SECTION 12: EDUCATIONAL INVESTMENT GUIDES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14" aria-labelledby="guides-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] mb-1.5">
              Financial Literacy Library
            </p>
            <h2
              id="guides-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#152D27] dark:text-[#ECF6F2]"
            >
              Educational Investment Guides
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5A6E66] dark:text-[#97AFA5]">
              Balanced, beginner-friendly explanations of core investing metrics and long-term planning concepts.
            </p>
          </div>
          <Link
            to="/investment-guides"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F5B] dark:text-[#F1D58A] hover:underline whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Read all 8 guides</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INVESTMENT_GUIDES.map((guide) => (
            <Link
              key={guide.id}
              to={`/investment-guides#${guide.id}`}
              className="group flex flex-col justify-between p-5 rounded-xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] hover:border-[#087F5B] dark:hover:border-[#10A37F] transition-colors"
            >
              <div>
                <p className="text-xs text-[#5A6E66] dark:text-[#97AFA5] mb-2">
                  {guide.category} · {guide.readTime}
                </p>
                <h3 className="text-base font-bold text-[#152D27] dark:text-[#ECF6F2] group-hover:text-[#087F5B] dark:group-hover:text-[#F1D58A] transition-colors mb-2">
                  {guide.shortTitle}
                </h3>
                <p className="text-sm leading-relaxed text-[#5A6E66] dark:text-[#97AFA5]">
                  {guide.summary}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#087F5B] dark:text-[#10A37F]">
                <span>Read guide</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 13: FREQUENTLY ASKED QUESTIONS */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14" aria-labelledby="faq-heading">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] mb-1.5">
            Common Questions
          </p>
          <h2
            id="faq-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-[#152D27] dark:text-[#ECF6F2]"
          >
            Frequently Asked Questions
          </h2>
        </div>

        <FAQAccordion items={HOMEPAGE_FAQS} />
      </section>
    </div>
  );
}
