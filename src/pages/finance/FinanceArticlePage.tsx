import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calculator, ChevronRight } from 'lucide-react';
import { FINANCE_ARTICLES, FINANCE_ARTICLES_BY_SLUG } from '../../data/financeArticles';
import { FINANCE_TOOLS_BY_SLUG } from '../../data/financeTools';
import { FINANCIAL_DISCLAIMER_ES } from '../../services/exchangeRateApi';
import { FinanceThumbnail } from '../../components/finance/FinanceThumbnail';
import { FAQAccordion } from '../../components/FAQAccordion';
import {
  AdsterraBanner300x250,
  AdsterraBanner320x50,
} from '../../components/ads/AdsterraBanner';
import { useSEO } from '../../hooks/useSEO';
import { NotFoundPage } from '../NotFoundPage';

interface FinanceArticlePageProps {
  slug: string;
}

export function FinanceArticlePage({ slug }: FinanceArticlePageProps) {
  const article = FINANCE_ARTICLES_BY_SLUG[slug];

  useSEO({
    title: article ? article.seoTitle : 'Artículo no encontrado | RajInvestBox',
    description: article
      ? article.metaDescription
      : 'Guías sobre tipo de cambio USD/MXN en RajInvestBox.',
    path: article ? article.path : '/finance/guides',
    lang: 'es-MX',
    breadcrumbs: article
      ? [
          { name: 'Inicio', path: '/' },
          { name: 'Finanzas', path: '/finance' },
          { name: 'Guías USD/MXN', path: '/finance/guides' },
          { name: article.title, path: article.path },
        ]
      : undefined,
    article: article
      ? {
          headline: article.title,
          description: article.metaDescription,
          datePublished: article.publishedDate,
          dateModified: article.updatedDate,
          authorName: article.author,
        }
      : undefined,
    faqs: article?.faqs,
  });

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedTools = article.relatedToolSlugs
    .map((s) => FINANCE_TOOLS_BY_SLUG[s])
    .filter(Boolean);

  const otherArticles = FINANCE_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Breadcrumb */}
      <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-1.5 text-xs text-[#71827A] dark:text-[#9AB3A8] mb-6">
        <Link to="/" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A]">
          Inicio
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link to="/finance" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A]">
          Finanzas
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link to="/finance/guides" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A]">
          Guías USD/MXN
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-medium text-[#152D27] dark:text-[#ECF6F2] line-clamp-1">
          {article.title}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Article Body */}
        <article className="lg:col-span-8 space-y-7">
          <header className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#087F5B] dark:text-[#F1D58A]">
              {article.categoryLabel} · {article.readTimeEs}
            </p>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#152D27] dark:text-[#ECF6F2] leading-tight">
              {article.title}
            </h1>
            <p className="text-sm sm:text-base text-[#4E645C] dark:text-[#A4BBB1] leading-relaxed">
              {article.excerpt}
            </p>
            <p className="text-xs text-[#71827A] dark:text-[#9AB3A8]">
              Por <span className="font-semibold text-[#152D27] dark:text-[#ECF6F2]">{article.author}</span> ·
              Actualizado: {article.updatedDate} · RajInvestBox.online
            </p>
            <FinanceThumbnail
              variant={article.thumbnailVariant}
              alt={article.thumbnailAlt}
              title={article.title}
              aspectClass="aspect-[16/9]"
              eager
              className="rounded-2xl border border-[#E0EBE4] dark:border-[#213D32]"
            />
          </header>

          {/* Structured Sections */}
          <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820] p-6 sm:p-8 space-y-7">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-[#152D27] dark:text-[#ECF6F2]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-sm sm:text-base leading-relaxed text-[#39524A] dark:text-[#B9CFC5]">
                    {p}
                  </p>
                ))}
                {section.subheadings && (
                  <div className="space-y-4 pt-1">
                    {section.subheadings.map((sub) => (
                      <div key={sub.title} className="space-y-1.5">
                        <h3 className="text-base sm:text-lg font-bold text-[#152D27] dark:text-[#ECF6F2]">
                          {sub.title}
                        </h3>
                        {sub.paragraphs.map((sp) => (
                          <p key={sp} className="text-sm sm:text-base leading-relaxed text-[#39524A] dark:text-[#B9CFC5]">
                            {sp}
                          </p>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
                {section.bullets && (
                  <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[#39524A] dark:text-[#B9CFC5]">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Practical Illustrative Example */}
            <section className="rounded-xl border border-[#E0EBE4] dark:border-[#213D32] bg-[#F5FAF7] dark:bg-[#0F201A] p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-[#152D27] dark:text-[#ECF6F2]">
                  {article.practicalExample.title}
                </h2>
                <span className="text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 px-2.5 py-0.5 rounded-lg">
                  {article.practicalExample.note}
                </span>
              </div>
              <p className="text-sm text-[#39524A] dark:text-[#B9CFC5]">
                {article.practicalExample.summary}
              </p>
              <ol className="list-decimal pl-5 space-y-1.5 text-sm font-medium text-[#152D27] dark:text-[#ECF6F2]">
                {article.practicalExample.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </section>

            {/* Sources */}
            <section className="pt-4 border-t border-[#E0EBE4] dark:border-[#213D32]">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#71827A] dark:text-[#9AB3A8] mb-2.5">
                Fuentes y Referencias Informativas
              </h2>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#4E645C] dark:text-[#A4BBB1]">
                {article.sources.map((src) => (
                  <li key={src.name}>
                    <strong className="text-[#152D27] dark:text-[#ECF6F2]">{src.name}:</strong> {src.note}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Mobile Ad Slot between article body and FAQs */}
          <div className="lg:hidden">
            <AdsterraBanner320x50 visibility="mobile" />
          </div>

          {/* Related Tools CTA Grid */}
          <section className="rounded-2xl border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820] p-6">
            <h2 className="text-xl font-bold text-[#152D27] dark:text-[#ECF6F2] mb-4">
              Herramientas Recomendadas para Aplicar Esta Guía
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedTools.map((tool) => (
                <Link
                  key={tool.slug}
                  to={tool.path}
                  className="group rounded-xl border border-[#E0EBE4] dark:border-[#213D32] bg-[#F5FAF7] dark:bg-[#0F201A] p-4 hover:border-[#087F5B] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <Calculator className="w-5 h-5 text-[#087F5B] dark:text-[#F1D58A] mb-2" />
                    <h3 className="text-sm font-bold text-[#152D27] dark:text-[#ECF6F2] group-hover:text-[#087F5B] dark:group-hover:text-[#F1D58A]">
                      {tool.shortTitleEs}
                    </h3>
                    <p className="text-xs text-[#5A6E66] dark:text-[#97AFA5] mt-1 line-clamp-3">
                      {tool.shortIntro}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#087F5B] dark:text-[#10A37F]">
                    Abrir <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* FAQs */}
          <section>
            <h2 className="text-xl font-bold text-[#152D27] dark:text-[#ECF6F2] mb-4">
              Preguntas Frecuentes
            </h2>
            <FAQAccordion items={article.faqs} />
          </section>

          {/* Required Financial Disclaimer */}
          <div className="rounded-xl border border-[#E0EBE4] dark:border-[#213D32] bg-[#F5FAF7] dark:bg-[#0F201A] p-5 text-xs sm:text-sm text-[#4E645C] dark:text-[#A4BBB1]">
            <strong className="text-[#152D27] dark:text-[#ECF6F2]">Aviso informativo:</strong>{' '}
            {FINANCIAL_DISCLAIMER_ES}
          </div>
        </article>

        {/* Right Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820] p-5">
            <h2 className="text-base font-bold text-[#152D27] dark:text-[#ECF6F2] mb-3">
              Calculadoras USD/MXN Populares
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Convertidor USD a MXN', to: '/finance/usd-to-mxn-converter' },
                { label: 'Precio del Dólar Hoy en México', to: '/finance/precio-del-dolar-hoy' },
                { label: 'Convertidor MXN a USD', to: '/finance/mxn-to-usd-converter' },
                { label: 'Calculadora de Remesas EE. UU. → MX', to: '/finance/money-transfer-calculator' },
                { label: 'Comparador Bancario México', to: '/finance/bank-exchange-rate-comparison' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#F5FAF7] dark:bg-[#0F201A] text-[#152D27] dark:text-[#ECF6F2] hover:text-[#087F5B] dark:hover:text-[#F1D58A] font-medium"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#71827A]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820] p-5">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-4 h-4 text-[#087F5B] dark:text-[#F1D58A]" />
              <h2 className="text-base font-bold text-[#152D27] dark:text-[#ECF6F2]">
                Otras Guías USD/MXN
              </h2>
            </div>
            <ul className="space-y-3">
              {otherArticles.map((other) => (
                <li key={other.slug}>
                  <Link
                    to={other.path}
                    className="block p-3 rounded-xl border border-[#E0EBE4] dark:border-[#213D32] hover:border-[#087F5B] transition-colors"
                  >
                    <p className="text-xs text-[#71827A] dark:text-[#9AB3A8]">{other.readTimeEs}</p>
                    <p className="text-sm font-semibold text-[#152D27] dark:text-[#ECF6F2] mt-1 leading-snug">
                      {other.title}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden lg:block">
            <AdsterraBanner300x250 visibility="desktop" />
          </div>
        </aside>
      </div>
    </div>
  );
}
