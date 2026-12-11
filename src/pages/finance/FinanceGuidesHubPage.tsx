import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calculator, ChevronRight } from 'lucide-react';
import { FINANCE_ARTICLES } from '../../data/financeArticles';
import { FINANCE_TOOLS_BY_SLUG } from '../../data/financeTools';
import { FINANCIAL_DISCLAIMER_ES } from '../../services/exchangeRateApi';
import { FinanceThumbnail } from '../../components/finance/FinanceThumbnail';
import {
  AdsterraBanner300x250,
  AdsterraBanner320x50,
} from '../../components/ads/AdsterraBanner';
import { useSEO } from '../../hooks/useSEO';

export function FinanceGuidesHubPage() {
  useSEO({
    title: 'Guías Sobre el Dólar y Tipo de Cambio USD/MXN en México | RajInvestBox',
    description:
      '6 guías prácticas en español sobre el precio del dólar hoy en México, conversión USD a MXN, comisiones bancarias, compra-venta y envío de dinero de EE. UU. a México.',
    path: '/finance/guides',
    lang: 'es-MX',
    breadcrumbs: [
      { name: 'Inicio', path: '/' },
      { name: 'Finanzas', path: '/finance' },
      { name: 'Guías USD/MXN', path: '/finance/guides' },
    ],
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-1.5 text-xs text-[#71827A] dark:text-[#9AB3A8] mb-6">
        <Link to="/" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A]">
          Inicio
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link to="/finance" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A]">
          Finanzas
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-medium text-[#152D27] dark:text-[#ECF6F2]">Guías USD/MXN</span>
      </nav>

      <header className="max-w-3xl mb-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#087F5B] dark:text-[#F1D58A]">
          Biblioteca Educativa · 6 Guías Esenciales
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#152D27] dark:text-[#ECF6F2] mt-2">
          Guías Prácticas del Tipo de Cambio USD/MXN en México
        </h1>
        <p className="text-sm sm:text-base text-[#4E645C] dark:text-[#A4BBB1] mt-3 leading-relaxed">
          Artículos claros y concisos diseñados para complementar nuestras 15 herramientas de divisas: desde cómo consultar el precio del dólar hoy hasta cómo evitar comisiones ocultas al enviar dinero.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FINANCE_ARTICLES.map((article) => {
          const linkedTools = article.relatedToolSlugs
            .map((slug) => FINANCE_TOOLS_BY_SLUG[slug])
            .filter(Boolean);

          return (
            <article
              key={article.slug}
              className="rounded-2xl overflow-hidden border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820] flex flex-col justify-between shadow-xs hover:border-[#087F5B] transition-colors"
            >
              <div>
                <Link to={article.path} className="block">
                  <FinanceThumbnail
                    variant={article.thumbnailVariant}
                    alt={article.thumbnailAlt}
                    title={article.title}
                    aspectClass="aspect-[16/10]"
                  />
                </Link>
                <div className="p-5">
                  <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A]">
                    {article.categoryLabel} · {article.readTimeEs}
                  </p>
                  <Link to={article.path}>
                    <h2 className="text-lg font-bold text-[#152D27] dark:text-[#ECF6F2] hover:text-[#087F5B] dark:hover:text-[#F1D58A] mt-2 leading-snug">
                      {article.title}
                    </h2>
                  </Link>
                  <p className="text-sm text-[#5A6E66] dark:text-[#97AFA5] mt-2 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#E0EBE4]/70 dark:border-[#213D32] space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {linkedTools.map((t) => (
                    <Link
                      key={t.slug}
                      to={t.path}
                      className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-lg bg-[#F5FAF7] dark:bg-[#0F201A] border border-[#E0EBE4] dark:border-[#244438] text-[#152D27] dark:text-[#D5E6DF] hover:border-[#087F5B]"
                    >
                      <Calculator className="w-3 h-3 text-[#087F5B] dark:text-[#10A37F]" />
                      {t.shortTitleEs}
                    </Link>
                  ))}
                </div>
                <Link
                  to={article.path}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F5B] dark:text-[#F1D58A] hover:underline"
                >
                  <BookOpen className="w-4 h-4" />
                  Leer artículo completo
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="my-10">
        <AdsterraBanner300x250 visibility="desktop" />
        <AdsterraBanner320x50 visibility="mobile" />
      </div>

      <div className="rounded-xl border border-[#E0EBE4] dark:border-[#213D32] bg-[#F5FAF7] dark:bg-[#0F201A] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[#5A6E66] dark:text-[#97AFA5] max-w-3xl">
          <strong>Aviso informativo:</strong> {FINANCIAL_DISCLAIMER_ES}
        </p>
        <Link
          to="/finance/currency-tools"
          className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] hover:underline"
        >
          Ir a las 15 Herramientas USD/MXN <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
