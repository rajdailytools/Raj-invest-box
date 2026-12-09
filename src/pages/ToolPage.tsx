import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ChevronRight, Info } from 'lucide-react';
import { getToolBySlug, ToolSlug } from '../data/tools';
import { ToolIcon } from '../components/ToolIcon';
import { ToolCard } from '../components/ToolCard';
import { FAQAccordion } from '../components/FAQAccordion';
import {
  AdsterraBanner300x250,
  AdsterraBanner320x50,
} from '../components/ads/AdsterraBanner';
import { useSEO } from '../hooks/useSEO';
import {
  LumpsumCalculator,
  MutualFundReturnCalculator,
  SIPCalculator,
  SWPCalculator,
  XIRRCalculator,
} from '../tools/MutualFundCalculators';
import {
  CAGRCalculator,
  DividendYieldCalculator,
  RiskRewardCalculator,
  StockAverageCalculator,
  StockProfitLossCalculator,
} from '../tools/StockMarketCalculators';
import {
  CompoundInterestCalculator,
  FDCalculator,
  PPFCalculator,
  RDCalculator,
} from '../tools/SavingsCalculators';
import {
  InflationCalculator,
  InvestmentGoalCalculator,
  PortfolioAllocationCalculator,
  RetirementPlanningCalculator,
} from '../tools/WealthPlanningCalculators';

const CALCULATOR_COMPONENTS: Record<ToolSlug, React.ComponentType> = {
  'sip-calculator': SIPCalculator,
  'swp-calculator': SWPCalculator,
  'lumpsum-calculator': LumpsumCalculator,
  'mutual-fund-return-calculator': MutualFundReturnCalculator,
  'xirr-calculator': XIRRCalculator,
  'stock-average-calculator': StockAverageCalculator,
  'stock-profit-loss-calculator': StockProfitLossCalculator,
  'dividend-yield-calculator': DividendYieldCalculator,
  'cagr-calculator': CAGRCalculator,
  'risk-reward-calculator': RiskRewardCalculator,
  'compound-interest-calculator': CompoundInterestCalculator,
  'fd-calculator': FDCalculator,
  'rd-calculator': RDCalculator,
  'ppf-calculator': PPFCalculator,
  'retirement-planning-calculator': RetirementPlanningCalculator,
  'inflation-calculator': InflationCalculator,
  'portfolio-allocation-calculator': PortfolioAllocationCalculator,
  'investment-goal-calculator': InvestmentGoalCalculator,
};

interface ToolPageProps {
  slug: ToolSlug;
}

export function ToolPage({ slug }: ToolPageProps) {
  const tool = getToolBySlug(slug);
  const CalculatorComponent = CALCULATOR_COMPONENTS[slug];

  const breadcrumbs = useMemo(
    () =>
      tool
        ? [
            { name: 'Home', path: '/' },
            { name: 'All Tools', path: '/all-tools' },
            { name: tool.categoryName, path: `/all-tools?category=${tool.category}` },
            { name: tool.name, path: tool.path },
          ]
        : [],
    [tool]
  );

  const softwareApp = useMemo(
    () =>
      tool
        ? {
            name: `${tool.name} – RajInvestBox`,
            description: tool.seoDescription,
            category: tool.categoryName,
          }
        : undefined,
    [tool]
  );

  useSEO({
    title: tool?.seoTitle ?? 'Investment Calculator | RajInvestBox',
    description: tool?.seoDescription ?? 'Precision financial calculator on RajInvestBox.',
    path: tool?.path ?? '/',
    breadcrumbs,
    softwareApp,
    faqs: tool?.faqs,
  });

  if (!tool || !CalculatorComponent) {
    return null;
  }

  const relatedTools = tool.relatedIds
    .map((id) => getToolBySlug(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#5A6E66] dark:text-[#97AFA5]">
          <li>
            <Link to="/" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li>
            <Link to="/all-tools" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors">
              All Tools
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li>
            <Link
              to={`/all-tools?category=${tool.category}`}
              className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors"
            >
              {tool.categoryName}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li className="font-semibold text-[#152D27] dark:text-[#ECF6F2]" aria-current="page">
            {tool.name}
          </li>
        </ol>
      </nav>

      {/* Tool Header */}
      <header className="mb-8 flex flex-col sm:flex-row sm:items-start gap-4">
        <ToolIcon name={tool.iconName} size="lg" />
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A]">
            {tool.categoryName} · RajInvestBox Calculator
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#152D27] dark:text-[#ECF6F2]">
            {tool.name}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#5A6E66] dark:text-[#97AFA5]">
            {tool.longDescription}
          </p>
        </div>
      </header>

      {/* Live Interactive Calculator Workspace */}
      <section aria-label={`${tool.name} interactive workspace`} className="mb-14">
        <CalculatorComponent />
      </section>

      {/* Formula, Example, How to Use, How It Works */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
        {/* Formula & Worked Example */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
            <h2 className="text-xl font-bold text-[#152D27] dark:text-[#ECF6F2] mb-3">
              Formula &amp; Methodology
            </h2>
            <div className="p-4 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337] font-financial text-sm sm:text-base font-semibold text-[#087F5B] dark:text-[#F1D58A] overflow-x-auto">
              {tool.formula}
            </div>
            <dl className="mt-4 space-y-2 text-sm">
              {tool.formulaVariables.map((v) => (
                <div key={v.symbol} className="flex flex-col sm:flex-row sm:gap-3">
                  <dt className="font-financial font-semibold text-[#152D27] dark:text-[#ECF6F2] sm:min-w-[130px]">
                    {v.symbol}
                  </dt>
                  <dd className="text-[#5A6E66] dark:text-[#97AFA5]">{v.meaning}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 pt-4 border-t border-[#E0EBE4] dark:border-[#213D32] flex items-start gap-2.5 text-xs sm:text-sm text-[#5A6E66] dark:text-[#97AFA5]">
              <Info className="w-4 h-4 text-[#087F5B] dark:text-[#10A37F] shrink-0 mt-0.5" aria-hidden="true" />
              <p>{tool.compoundingAssumption}</p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
            <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] mb-1">
              Worked Example Calculation
            </p>
            <h2 className="text-xl font-bold text-[#152D27] dark:text-[#ECF6F2] mb-3">
              {tool.exampleCalculation.title}
            </h2>
            <ul className="space-y-1.5 text-sm text-[#5A6E66] dark:text-[#97AFA5] mb-4">
              {tool.exampleCalculation.inputs.map((inp) => (
                <li key={inp} className="font-financial text-xs sm:text-sm">
                  • {inp}
                </li>
              ))}
            </ul>
            <div className="p-4 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337] font-financial text-xs sm:text-sm font-semibold text-[#152D27] dark:text-[#ECF6F2] mb-3">
              {tool.exampleCalculation.outcome}
            </div>
            <p className="text-sm leading-relaxed text-[#5A6E66] dark:text-[#97AFA5]">
              {tool.exampleCalculation.explanation}
            </p>
          </div>
        </div>

        {/* How to Use & How It Works */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
            <h2 className="text-xl font-bold text-[#152D27] dark:text-[#ECF6F2] mb-4">
              How to Use the {tool.name}
            </h2>
            <ol className="space-y-3 text-sm text-[#5A6E66] dark:text-[#97AFA5]">
              {tool.howToUse.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="font-financial text-xs font-bold text-[#087F5B] dark:text-[#F1D58A] mt-0.5 shrink-0">
                    0{i + 1}.
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
            <h2 className="text-xl font-bold text-[#152D27] dark:text-[#ECF6F2] mb-3">
              How It Works
            </h2>
            <p className="text-sm leading-relaxed text-[#5A6E66] dark:text-[#97AFA5]">
              {tool.howItWorks}
            </p>
          </div>

          <AdsterraBanner300x250 visibility="desktop" className="pt-2" />
        </div>
      </section>

      {/* Mobile & Tablet Informational Banner between Methodology and FAQs */}
      <AdsterraBanner320x50 visibility="mobile" className="mb-12" />

      {/* Tool-Specific FAQs */}
      <section className="mb-14 max-w-4xl">
        <h2 className="text-2xl font-bold tracking-tight text-[#152D27] dark:text-[#ECF6F2] mb-5">
          {tool.name} — Frequently Asked Questions
        </h2>
        <FAQAccordion items={tool.faqs} />
      </section>

      {/* Related Tools */}
      <section className="mb-14">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] mb-1">
              Continue Planning
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#152D27] dark:text-[#ECF6F2]">
              Related Investment Calculators
            </h2>
          </div>
          <Link
            to="/all-tools"
            className="text-sm font-semibold text-[#087F5B] dark:text-[#F1D58A] hover:underline whitespace-nowrap"
          >
            All 18 tools
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {relatedTools.map((rel) => (
            <ToolCard key={rel.id} tool={rel} />
          ))}
        </div>
      </section>

      {/* Financial Risk Disclaimer */}
      <section
        aria-label="Financial risk disclaimer"
        className="p-5 sm:p-6 rounded-2xl bg-[#FBF8EE] dark:bg-[#1B251B] border border-[#E6D6A3] dark:border-[#3D3C25]"
      >
        <div className="flex items-start gap-3">
          <AlertTriangle
            className="w-5 h-5 text-[#9A7120] dark:text-[#F1D58A] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1.5 text-xs sm:text-sm text-[#4D4428] dark:text-[#D5CFAF]">
            <p className="font-semibold text-[#152D27] dark:text-[#F1D58A]">
              Financial Risk &amp; Educational Disclaimer
            </p>
            <p className="leading-relaxed">
              The {tool.name} on RajInvestBox provides mathematical projections based solely on your entered assumptions. Market-linked returns are uncertain, past performance does not guarantee future results, and real outcomes are affected by taxes, fund fees, brokerage charges, and inflation. Nothing on this page constitutes personalized investment, legal, or tax advice. Read our{' '}
              <Link to="/disclaimer" className="underline font-semibold">
                full disclaimer
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
