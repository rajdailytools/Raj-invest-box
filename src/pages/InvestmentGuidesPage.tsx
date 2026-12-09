import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight } from 'lucide-react';
import { INVESTMENT_GUIDES } from '../data/guides';
import {
  AdsterraBanner300x250,
  AdsterraBanner320x50,
} from '../components/ads/AdsterraBanner';
import { useSEO } from '../hooks/useSEO';

export function InvestmentGuidesPage() {
  useSEO({
    title: 'Investment Guides – Learn SIP, SWP, CAGR, XIRR & Retirement | RajInvestBox',
    description:
      'Balanced, beginner-friendly investment guides covering SIP, SWP, CAGR, XIRR, compound interest, asset allocation, inflation, and retirement planning.',
    path: '/investment-guides',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Investment Guides', path: '/investment-guides' },
    ],
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs sm:text-sm text-[#5A6E66] dark:text-[#97AFA5]">
          <li>
            <Link to="/" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li className="font-semibold text-[#152D27] dark:text-[#ECF6F2]">
            Investment Guides
          </li>
        </ol>
      </nav>

      <header className="max-w-3xl mb-10 space-y-3">
        <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A]">
          Educational Library · 8 Essential Topics
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#152D27] dark:text-[#ECF6F2]">
          Investment Education &amp; Core Concepts
        </h1>
        <p className="text-base leading-relaxed text-[#5A6E66] dark:text-[#97AFA5]">
          Clear, balanced explanations designed to help beginners and long-term investors understand financial formulas before modeling scenarios. All content is strictly educational and does not constitute personalized buy or sell advice.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sticky Table of Contents & Desktop Sidebar Ad */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]">
            <div className="flex items-center gap-2 text-sm font-bold text-[#152D27] dark:text-[#ECF6F2] mb-4">
              <BookOpen className="w-4 h-4 text-[#087F5B] dark:text-[#F1D58A]" aria-hidden="true" />
              <span>Guide Index</span>
            </div>
            <nav aria-label="Guide topics" className="space-y-1">
              {INVESTMENT_GUIDES.map((guide, index) => (
                <a
                  key={guide.id}
                  href={`#${guide.id}`}
                  className="flex items-baseline gap-2.5 px-3 py-2 rounded-lg text-sm text-[#39524A] dark:text-[#B9CFC5] hover:bg-[#F5FAF7] dark:hover:bg-[#0B1915] hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors"
                >
                  <span className="font-financial text-xs text-[#71827A]">0{index + 1}</span>
                  <span>{guide.shortTitle}</span>
                </a>
              ))}
            </nav>
          </div>

          <AdsterraBanner300x250 visibility="desktop" />
        </aside>

        {/* Full Articles */}
        <div className="lg:col-span-8 space-y-8">
          {INVESTMENT_GUIDES.map((guide, index) => (
            <React.Fragment key={guide.id}>
              <article
                id={guide.id}
                className="scroll-mt-24 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-5"
              >
              <div>
                <p className="text-xs font-medium text-[#5A6E66] dark:text-[#97AFA5] mb-1.5">
                  Guide 0{index + 1} · {guide.category} · {guide.readTime}
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-[#152D27] dark:text-[#ECF6F2]">
                  {guide.title}
                </h2>
              </div>

              <p className="text-base font-medium leading-relaxed text-[#25423A] dark:text-[#D5E6DF]">
                {guide.summary}
              </p>

              <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#5A6E66] dark:text-[#97AFA5]">
                {guide.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337]">
                <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] mb-2">
                  Key Takeaways
                </p>
                <ul className="space-y-1.5 text-sm text-[#39524A] dark:text-[#B9CFC5]">
                  {guide.keyTakeaways.map((point) => (
                    <li key={point}>• {point}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-[#FBF8EE] dark:bg-[#1B251B] border border-[#E6D6A3] dark:border-[#3D3C25] text-sm text-[#4D4428] dark:text-[#D5CFAF]">
                <span className="font-semibold text-[#152D27] dark:text-[#F1D58A]">
                  Illustrative Example:{' '}
                </span>
                {guide.practicalExample}
              </div>

                <div className="pt-2">
                  <Link
                    to={`/tools/${guide.relatedToolSlug}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#087F5B] hover:bg-[#06694B] dark:bg-[#10A37F] dark:hover:bg-[#0D8E6E] text-white text-sm font-semibold transition-colors"
                  >
                    <span>{guide.relatedToolName}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {index === 3 && (
                <AdsterraBanner320x50 visibility="all" className="py-2" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
