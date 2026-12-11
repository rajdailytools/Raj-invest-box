import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calculator, ChevronRight, RefreshCw, Search } from 'lucide-react';
import {
  FINANCE_TOOL_CATEGORIES,
  FINANCE_TOOLS,
  FinanceToolCategoryId,
} from '../../data/financeTools';
import { FINANCE_ARTICLES } from '../../data/financeArticles';
import { useExchangeRates } from '../../hooks/useExchangeRates';
import {
  EXCHANGE_ERROR_MESSAGE,
  FINANCIAL_DISCLAIMER_ES,
  formatDateEsMx,
} from '../../services/exchangeRateApi';
import { formatRate } from '../../utils/currencyMath';
import { FinanceThumbnail } from '../../components/finance/FinanceThumbnail';
import {
  AdsterraBanner300x250,
  AdsterraBanner320x50,
} from '../../components/ads/AdsterraBanner';
import { useSEO } from '../../hooks/useSEO';

interface FinanceHubPageProps {
  mode: 'finance' | 'currency-tools';
}

export function FinanceHubPage({ mode }: FinanceHubPageProps) {
  const isCollection = mode === 'currency-tools';
  const ratesState = useExchangeRates('USD', 'MXN');
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | FinanceToolCategoryId>('all');

  useSEO({
    title: isCollection
      ? 'Herramientas de Divisas USD a MXN en México (15 Calculadoras) | RajInvestBox'
      : 'Finanzas y Tipo de Cambio USD/MXN en México | RajInvestBox',
    description:
      'Red completa de 15 herramientas gratuitas de tipo de cambio USD a MXN en México: precio del dólar hoy, convertidores, comisiones, remesas, histórico y tablas CSV.',
    path: isCollection ? '/finance/currency-tools' : '/finance',
    lang: 'es-MX',
    breadcrumbs: isCollection
      ? [
          { name: 'Inicio', path: '/' },
          { name: 'Finanzas', path: '/finance' },
          { name: 'Herramientas de Divisas USD/MXN', path: '/finance/currency-tools' },
        ]
      : [
          { name: 'Inicio', path: '/' },
          { name: 'Finanzas y Divisas', path: '/finance' },
        ],
  });

  const filteredTools = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FINANCE_TOOLS.filter((tool) => {
      const catMatch = selectedCategory === 'all' || tool.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        tool.titleEs.toLowerCase().includes(q) ||
        tool.shortTitleEs.toLowerCase().includes(q) ||
        tool.shortIntro.toLowerCase().includes(q) ||
        tool.badgeEs.toLowerCase().includes(q)
      );
    });
  }, [search, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-1.5 text-xs text-[#71827A] dark:text-[#9AB3A8] mb-6">
        <Link to="/" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A]">
          Inicio
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        {isCollection ? (
          <>
            <Link to="/finance" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A]">
              Finanzas
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="font-medium text-[#152D27] dark:text-[#ECF6F2]">Herramientas de Divisas USD/MXN</span>
          </>
        ) : (
          <span className="font-medium text-[#152D27] dark:text-[#ECF6F2]">Finanzas y Divisas</span>
        )}
      </nav>

      {/* Hero Header + Live Reference Rate Card */}
      <section className="rounded-2xl border border-[#E0EBE4] dark:border-[#1F3A30] bg-white dark:bg-[#142820] p-6 sm:p-8 lg:p-10 shadow-sm mb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#087F5B] dark:text-[#F1D58A]">
              RajInvestBox Finanzas · Red de Divisas México y EE. UU.
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#152D27] dark:text-[#ECF6F2] leading-tight">
              {isCollection
                ? '15 Herramientas de Tipo de Cambio USD a MXN en México'
                : 'Finanzas y Tipo de Cambio USD/MXN en México'}
            </h1>
            <p className="text-sm sm:text-base text-[#4E645C] dark:text-[#A4BBB1] leading-relaxed max-w-2xl">
              Consulta el <strong>precio del dólar hoy en México</strong>, convierte dólares a pesos mexicanos, calcula comisiones ocultas, simula remesas desde Estados Unidos, analiza series históricas reales y descarga tablas en CSV.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/finance/usd-to-mxn-converter"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#087F5B] hover:bg-[#066548] text-white text-sm font-semibold transition-colors"
              >
                <Calculator className="w-4 h-4" />
                Convertidor USD a MXN
              </Link>
              <Link
                to="/finance/precio-del-dolar-hoy"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#D4E2DA] dark:border-[#244438] bg-[#F5FAF7] dark:bg-[#0B1915] text-[#152D27] dark:text-[#ECF6F2] hover:border-[#087F5B] text-sm font-semibold transition-colors"
              >
                Precio del Dólar Hoy
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#0B2D22] dark:bg-[#0B1915] border border-[#194A39] p-6 text-white">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#F1D58A]">
                  Referencia USD / MXN
                </span>
                <button
                  type="button"
                  onClick={ratesState.retry}
                  disabled={ratesState.loading}
                  className="inline-flex items-center gap-1 text-xs text-emerald-100 hover:text-[#F1D58A] cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${ratesState.loading ? 'animate-spin' : ''}`} />
                  Actualizar
                </button>
              </div>

              {ratesState.loading && !ratesState.data ? (
                <div className="mt-4 space-y-2 animate-pulse">
                  <div className="h-9 w-48 rounded bg-white/15" />
                  <div className="h-4 w-60 rounded bg-white/10" />
                </div>
              ) : ratesState.effectiveRate !== null ? (
                <>
                  <p className="font-mono text-3xl sm:text-4xl font-bold mt-3">
                    1 USD = ${formatRate(ratesState.effectiveRate, 4)}
                    <span className="text-base font-medium text-emerald-100 ml-1.5">MXN</span>
                  </p>
                  {ratesState.data && (
                    <p className="text-xs text-emerald-100/80 mt-2">
                      Fuente: {ratesState.data.provider} · Referencia: {formatDateEsMx(ratesState.data.date)}
                    </p>
                  )}
                </>
              ) : (
                <p className="text-sm text-amber-300 mt-3">
                  {ratesState.error || EXCHANGE_ERROR_MESSAGE}
                </p>
              )}

              <div className="mt-4 pt-4 border-t border-white/15 flex flex-wrap gap-2">
                <Link
                  to="/finance/mxn-to-usd-converter"
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                >
                  MXN a USD
                </Link>
                <Link
                  to="/finance/money-transfer-calculator"
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                >
                  Remesas EE. UU. → MX
                </Link>
                <Link
                  to="/finance/guides"
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#D6A84F] text-[#152D27] hover:bg-[#F1D58A]"
                >
                  6 Guías USD/MXN
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Category Filter */}
      <section className="mb-8" aria-labelledby="currency-tools-directory-heading">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
          <div>
            <h2
              id="currency-tools-directory-heading"
              className="text-2xl font-bold text-[#152D27] dark:text-[#ECF6F2]"
            >
              Catálogo Completo de 15 Herramientas USD/MXN
            </h2>
            <p className="text-sm text-[#5A6E66] dark:text-[#97AFA5] mt-1">
              Cada calculadora funciona con datos reales de tipo de cambio y permite ingresar tasas manuales.
            </p>
          </div>
          <div className="relative w-full lg:max-w-sm">
            <Search className="w-4 h-4 text-[#087F5B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar convertidor, bancos, remesas, tabla..."
              aria-label="Buscar herramientas de divisas"
              className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#D4E2DA] dark:border-[#244438] bg-white dark:bg-[#142820] text-sm text-[#152D27] dark:text-[#ECF6F2] focus:outline-none focus:border-[#087F5B]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { id: 'all' as const, label: `Todas (${FINANCE_TOOLS.length})` },
            ...FINANCE_TOOL_CATEGORIES.map((c) => ({ id: c.id, label: c.nameEs })),
          ].map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#087F5B] text-white'
                    : 'bg-white dark:bg-[#142820] text-[#39524A] dark:text-[#A4BBB1] border border-[#E0EBE4] dark:border-[#213D32] hover:border-[#087F5B]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 15 Tool Cards Grid */}
        {filteredTools.length === 0 ? (
          <div className="rounded-xl border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820] p-8 text-center text-sm text-[#5A6E66] dark:text-[#97AFA5]">
            No encontramos herramientas que coincidan con “{search}”.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTools.map((tool) => (
              <Link
                key={tool.slug}
                to={tool.path}
                className="group flex flex-col rounded-2xl overflow-hidden border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820] hover:border-[#087F5B] dark:hover:border-[#10A37F] shadow-xs hover:shadow-md transition-all"
              >
                <FinanceThumbnail
                  variant={tool.thumbnailVariant}
                  alt={tool.thumbnailAlt}
                  title={tool.shortTitleEs}
                  aspectClass="aspect-[4/3]"
                  className="border-b border-[#E0EBE4] dark:border-[#213D32]"
                />
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#087F5B] dark:text-[#F1D58A]">
                      {tool.badgeEs}
                    </span>
                    <h3 className="text-base font-bold text-[#152D27] dark:text-[#ECF6F2] group-hover:text-[#087F5B] dark:group-hover:text-[#F1D58A] mt-1.5 leading-snug">
                      {tool.titleEs}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A6E66] dark:text-[#97AFA5] mt-2 leading-relaxed">
                      {tool.shortIntro}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E0EBE4]/70 dark:border-[#213D32] inline-flex items-center gap-1.5 text-xs font-semibold text-[#087F5B] dark:text-[#10A37F]">
                    <span>Abrir herramienta</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Informational Ad Slot below tool grid */}
      <div className="my-8">
        <AdsterraBanner300x250 visibility="desktop" />
        <AdsterraBanner320x50 visibility="mobile" />
      </div>

      {/* Supporting 6 Spanish Guides Section */}
      <section className="mt-12 pt-10 border-t border-[#E0EBE4] dark:border-[#213D32]" aria-labelledby="finance-guides-preview-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#087F5B] dark:text-[#F1D58A]">
              Guías Prácticas USD/MXN
            </p>
            <h2
              id="finance-guides-preview-heading"
              className="text-2xl font-bold text-[#152D27] dark:text-[#ECF6F2] mt-1"
            >
              6 Artículos Esenciales Sobre el Dólar en México
            </h2>
          </div>
          <Link
            to="/finance/guides"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F5B] dark:text-[#F1D58A] hover:underline"
          >
            <BookOpen className="w-4 h-4" />
            Ver las 6 guías completas
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FINANCE_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              to={article.path}
              className="group rounded-2xl border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820] p-5 hover:border-[#087F5B] dark:hover:border-[#10A37F] transition-colors flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-[#71827A] dark:text-[#9AB3A8]">
                  {article.categoryLabel} · {article.readTimeEs}
                </p>
                <h3 className="text-base font-bold text-[#152D27] dark:text-[#ECF6F2] group-hover:text-[#087F5B] dark:group-hover:text-[#F1D58A] mt-2 leading-snug">
                  {article.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5A6E66] dark:text-[#97AFA5] mt-2 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#087F5B] dark:text-[#10A37F]">
                Leer guía <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Cross-link to RajInvestBox Investment Calculators + Required Disclaimer */}
      <div className="mt-10 rounded-xl border border-[#E0EBE4] dark:border-[#213D32] bg-[#F5FAF7] dark:bg-[#0F201A] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[#5A6E66] dark:text-[#97AFA5] leading-relaxed max-w-3xl">
          <strong>Aviso informativo:</strong> {FINANCIAL_DISCLAIMER_ES}
        </p>
        <Link
          to="/all-tools"
          className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] hover:underline"
        >
          Explorar 18 Calculadoras de Inversión <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
