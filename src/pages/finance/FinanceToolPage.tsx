import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Info,
  Sigma,
} from 'lucide-react';
import { FINANCE_TOOLS_BY_SLUG } from '../../data/financeTools';
import { FINANCE_ARTICLES_BY_SLUG } from '../../data/financeArticles';
import { FINANCIAL_DISCLAIMER_ES } from '../../services/exchangeRateApi';
import { FinanceThumbnail } from '../../components/finance/FinanceThumbnail';
import { FAQAccordion } from '../../components/FAQAccordion';
import {
  AdsterraBanner300x250,
  AdsterraBanner320x50,
} from '../../components/ads/AdsterraBanner';
import { useSEO } from '../../hooks/useSEO';
import {
  MexicanPesoConverter,
  MultiCurrencyConverter,
  MxnToUsdConverter,
  PrecioDelDolarHoyTool,
  UsdToMxnConverter,
} from '../../tools/finance/CurrencyConverters';
import {
  CurrencyExchangeCalculator,
  DollarExchangeFeeCalculator,
  DollarRateDifferenceCalculator,
  MoneyTransferCalculator,
  UsdMxnConversionTableTool,
  UsdMxnPercentageChangeCalculator,
  UsdMxnProfitCalculator,
} from '../../tools/finance/CurrencyCalculators';
import {
  BankExchangeRateComparisonTool,
  UsdMxnHistoricalRateTool,
  UsdMxnRateComparisonTool,
} from '../../tools/finance/CurrencyAnalyticsTools';
import { NotFoundPage } from '../NotFoundPage';

interface FinanceToolPageProps {
  slug: string;
}

function renderInteractiveTool(slug: string) {
  switch (slug) {
    case 'usd-to-mxn-converter':
      return <UsdToMxnConverter />;
    case 'mxn-to-usd-converter':
      return <MxnToUsdConverter />;
    case 'precio-del-dolar-hoy':
      return <PrecioDelDolarHoyTool />;
    case 'dollar-exchange-fee-calculator':
      return <DollarExchangeFeeCalculator />;
    case 'usd-mxn-profit-calculator':
      return <UsdMxnProfitCalculator />;
    case 'usd-mxn-percentage-change':
      return <UsdMxnPercentageChangeCalculator />;
    case 'money-transfer-calculator':
      return <MoneyTransferCalculator />;
    case 'bank-exchange-rate-comparison':
      return <BankExchangeRateComparisonTool />;
    case 'usd-mxn-historical-rate':
      return <UsdMxnHistoricalRateTool />;
    case 'multi-currency-converter':
      return <MultiCurrencyConverter />;
    case 'usd-mxn-rate-comparison':
      return <UsdMxnRateComparisonTool />;
    case 'mexican-peso-converter':
      return <MexicanPesoConverter />;
    case 'currency-exchange-calculator':
      return <CurrencyExchangeCalculator />;
    case 'usd-mxn-conversion-table':
      return <UsdMxnConversionTableTool />;
    case 'dollar-rate-difference-calculator':
      return <DollarRateDifferenceCalculator />;
    default:
      return null;
  }
}

export function FinanceToolPage({ slug }: FinanceToolPageProps) {
  const tool = FINANCE_TOOLS_BY_SLUG[slug];

  useSEO({
    title: tool ? tool.seoTitle : 'Herramienta no encontrada | RajInvestBox',
    description: tool
      ? tool.metaDescription
      : 'Herramienta financiera USD/MXN en RajInvestBox.online.',
    path: tool ? tool.path : '/finance/currency-tools',
    lang: 'es-MX',
    breadcrumbs: tool
      ? [
          { name: 'Inicio', path: '/' },
          { name: 'Finanzas', path: '/finance' },
          { name: 'Herramientas de Divisas', path: '/finance/currency-tools' },
          { name: tool.shortTitleEs, path: tool.path },
        ]
      : undefined,
    softwareApp: tool
      ? {
          name: tool.titleEs,
          description: tool.metaDescription,
          category: 'Currency Exchange & Finance Tool',
          type: 'WebApplication',
        }
      : undefined,
    faqs: tool?.faqs,
  });

  if (!tool) {
    return <NotFoundPage />;
  }

  const relatedTools = tool.relatedToolSlugs
    .map((s) => FINANCE_TOOLS_BY_SLUG[s])
    .filter(Boolean);

  const relatedArticles = tool.relatedArticleSlugs
    .map((s) => FINANCE_ARTICLES_BY_SLUG[s])
    .filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* 1. Breadcrumb */}
      <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-1.5 text-xs text-[#71827A] dark:text-[#9AB3A8] mb-5">
        <Link to="/" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A]">
          Inicio
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link to="/finance" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A]">
          Finanzas
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link to="/finance/currency-tools" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A]">
          Divisas USD/MXN
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-medium text-[#152D27] dark:text-[#ECF6F2]">{tool.shortTitleEs}</span>
      </nav>

      {/* 2. SEO H1 + Short Intro + Relevant Thumbnail */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-7">
        <div className="lg:col-span-8 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#087F5B] dark:text-[#F1D58A]">
            {tool.badgeEs} · RajInvestBox Finanzas
          </p>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#152D27] dark:text-[#ECF6F2] leading-tight">
            {tool.titleEs}
          </h1>
          <p className="text-sm sm:text-base text-[#4E645C] dark:text-[#A4BBB1] leading-relaxed max-w-3xl">
            {tool.shortIntro}
          </p>
        </div>

        <div className="lg:col-span-4">
          <FinanceThumbnail
            variant={tool.thumbnailVariant}
            alt={tool.thumbnailAlt}
            title={tool.shortTitleEs}
            aspectClass="aspect-[16/10]"
            eager
            className="rounded-2xl border border-[#E0EBE4] dark:border-[#213D32] shadow-xs"
          />
        </div>
      </header>

      {/* 3. Main Interactive Calculator Workspace (NEAR TOP — ZERO ADS INSIDE OR AROUND INPUTS/RESULTS) */}
      <section aria-label={`Calculadora ${tool.shortTitleEs}`} className="mb-10">
        {renderInteractiveTool(tool.slug)}
      </section>

      {/* 4. Below-the-fold Educational Content + Informational Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8">
          {/* Formula Explanation */}
          <section className="rounded-2xl border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820] p-6">
            <div className="flex items-center gap-2 text-[#087F5B] dark:text-[#F1D58A] mb-3">
              <Sigma className="w-5 h-5" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#152D27] dark:text-[#ECF6F2]">
                Fórmula Utilizada
              </h2>
            </div>
            <div className="rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#E0EBE4] dark:border-[#213D32] px-4 py-3.5 font-mono text-sm sm:text-base font-bold text-[#087F5B] dark:text-[#10A37F] overflow-x-auto">
              {tool.formulaExpression}
            </div>
            <dl className="mt-4 space-y-2.5">
              {tool.formulaVariables.map((v) => (
                <div key={v.symbol} className="text-sm">
                  <dt className="inline font-mono font-bold text-[#152D27] dark:text-[#ECF6F2]">
                    {v.symbol}:{' '}
                  </dt>
                  <dd className="inline text-[#4E645C] dark:text-[#A4BBB1]">{v.meaning}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Practical Illustrative Example */}
          <section className="rounded-2xl border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-xl font-bold text-[#152D27] dark:text-[#ECF6F2]">
                {tool.example.title}
              </h2>
              <span className="text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 px-2.5 py-1 rounded-lg">
                {tool.example.note}
              </span>
            </div>
            <ul className="space-y-1.5 text-sm text-[#4E645C] dark:text-[#A4BBB1] list-disc pl-5 mb-3">
              {tool.example.inputs.map((inp) => (
                <li key={inp}>{inp}</li>
              ))}
            </ul>
            <div className="rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#E0EBE4] dark:border-[#213D32] p-3.5 font-mono text-xs sm:text-sm text-[#152D27] dark:text-[#ECF6F2]">
              {tool.example.calculation}
            </div>
            <p className="text-sm font-medium text-[#152D27] dark:text-[#D5E6DF] mt-3">
              {tool.example.outcome}
            </p>
          </section>

          {/* Detailed "Cómo usar esta herramienta" Section */}
          <section className="rounded-2xl border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820] p-6 space-y-5">
            <h2 className="text-xl sm:text-2xl font-bold text-[#152D27] dark:text-[#ECF6F2]">
              Cómo usar esta herramienta
            </h2>

            <div className="space-y-3 text-sm leading-relaxed text-[#4E645C] dark:text-[#A4BBB1]">
              <div>
                <h3 className="text-base font-bold text-[#152D27] dark:text-[#ECF6F2] mb-1">
                  ¿Qué hace esta herramienta?
                </h3>
                <p>{tool.howToUse.whatItDoes}</p>
              </div>

              <div>
                <h3 className="text-base font-bold text-[#152D27] dark:text-[#ECF6F2] mb-1">
                  ¿Quién debe usarla?
                </h3>
                <p>{tool.howToUse.whoShouldUse}</p>
              </div>

              <div>
                <h3 className="text-base font-bold text-[#152D27] dark:text-[#ECF6F2] mb-1">
                  Información que necesitas
                </h3>
                <ul className="list-disc pl-5 space-y-1">
                  {tool.howToUse.requiredInfo.map((info) => (
                    <li key={info}>{info}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-base font-bold text-[#152D27] dark:text-[#ECF6F2] mb-2">
                  Instrucciones paso a paso
                </h3>
                <ol className="space-y-2">
                  {tool.howToUse.steps.map((step, idx) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-[#087F5B]/10 dark:bg-[#10A37F]/20 text-[#087F5B] dark:text-[#F1D58A] font-mono text-xs font-bold flex items-center justify-center mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h3 className="text-base font-bold text-[#152D27] dark:text-[#ECF6F2] mb-1">
                  Cómo interpretar el resultado
                </h3>
                <p>{tool.howToUse.howToUnderstand}</p>
              </div>
            </div>

            {/* Common Mistakes & Limitations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl border border-[#E0EBE4] dark:border-[#213D32] bg-[#F5FAF7] dark:bg-[#0F201A] p-4">
                <h3 className="text-sm font-bold text-[#152D27] dark:text-[#ECF6F2] flex items-center gap-1.5 mb-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  Errores comunes a evitar
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#4E645C] dark:text-[#A4BBB1]">
                  {tool.howToUse.commonMistakes.map((m) => (
                    <li key={m} className="flex items-start gap-2">
                      <span className="text-amber-600 dark:text-amber-400 font-bold">•</span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#E0EBE4] dark:border-[#213D32] bg-[#F5FAF7] dark:bg-[#0F201A] p-4">
                <h3 className="text-sm font-bold text-[#152D27] dark:text-[#ECF6F2] flex items-center gap-1.5 mb-2">
                  <Info className="w-4 h-4 text-[#087F5B] dark:text-[#10A37F]" />
                  Limitaciones a considerar
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#4E645C] dark:text-[#A4BBB1]">
                  {tool.howToUse.limitations.map((lim) => (
                    <li key={lim} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#087F5B] dark:text-[#10A37F] shrink-0 mt-1" />
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Mobile Ad Slot strictly in below-the-fold educational section */}
          <div className="lg:hidden">
            <AdsterraBanner320x50 visibility="mobile" />
          </div>

          {/* FAQs */}
          <section aria-labelledby="tool-faqs-heading">
            <h2
              id="tool-faqs-heading"
              className="text-xl sm:text-2xl font-bold text-[#152D27] dark:text-[#ECF6F2] mb-4"
            >
              Preguntas Frecuentes
            </h2>
            <FAQAccordion items={tool.faqs} />
          </section>

          {/* Required Financial Disclaimer */}
          <section className="rounded-xl border border-[#E0EBE4] dark:border-[#213D32] bg-[#F5FAF7] dark:bg-[#0F201A] p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#087F5B] dark:text-[#F1D58A] mb-1">
              Aviso Legal y Descargo Financiero
            </p>
            <p className="text-xs sm:text-sm text-[#4E645C] dark:text-[#A4BBB1] leading-relaxed">
              {FINANCIAL_DISCLAIMER_ES}
            </p>
          </section>
        </div>

        {/* Informational Right Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Related Tools */}
          <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820] p-5">
            <h2 className="text-base font-bold text-[#152D27] dark:text-[#ECF6F2] mb-3">
              Herramientas Relacionadas
            </h2>
            <ul className="space-y-2.5">
              {relatedTools.map((rel) => (
                <li key={rel.slug}>
                  <Link
                    to={rel.path}
                    className="group flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#F5FAF7] dark:bg-[#0F201A] border border-transparent hover:border-[#087F5B] transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A]">
                        {rel.badgeEs}
                      </p>
                      <p className="text-sm font-bold text-[#152D27] dark:text-[#ECF6F2] truncate">
                        {rel.shortTitleEs}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#71827A] group-hover:text-[#087F5B] shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to="/finance/currency-tools"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] hover:underline"
            >
              Ver las 15 herramientas USD/MXN <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820] p-5">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="w-4 h-4 text-[#087F5B] dark:text-[#F1D58A]" />
                <h2 className="text-base font-bold text-[#152D27] dark:text-[#ECF6F2]">
                  Guías Recomendadas
                </h2>
              </div>
              <ul className="space-y-3">
                {relatedArticles.map((art) => (
                  <li key={art.slug}>
                    <Link
                      to={art.path}
                      className="block p-3 rounded-xl border border-[#E0EBE4] dark:border-[#213D32] hover:border-[#087F5B] transition-colors"
                    >
                      <p className="text-xs text-[#71827A] dark:text-[#9AB3A8]">{art.readTimeEs}</p>
                      <p className="text-sm font-semibold text-[#152D27] dark:text-[#ECF6F2] mt-1 leading-snug">
                        {art.title}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Desktop Sidebar Informational Ad Slot */}
          <div className="hidden lg:block">
            <AdsterraBanner300x250 visibility="desktop" />
          </div>
        </aside>
      </div>
    </div>
  );
}
