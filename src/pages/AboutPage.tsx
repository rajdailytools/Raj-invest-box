import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useSEO } from '../hooks/useSEO';

export function AboutPage() {
  useSEO({
    title: 'About RajInvestBox & Founder Raj Singh Sengar | RajInvestBox',
    description:
      'Learn about RajInvestBox.online and RajInvestBox Finance, founded by Raj Singh Sengar to make transparent investment and currency calculators accessible worldwide.',
    path: '/about',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-1.5 text-xs sm:text-sm text-[#5A6E66] dark:text-[#97AFA5]">
          <li>
            <Link to="/" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li className="font-semibold text-[#152D27] dark:text-[#ECF6F2]">About</li>
        </ol>
      </nav>

      <header className="space-y-4">
        <BrandLogo variant="full" />
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#152D27] dark:text-[#ECF6F2]">
          Built for Clear, Independent Financial Planning
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-[#5A6E66] dark:text-[#97AFA5]">
          RajInvestBox.online is an independent financial planning platform featuring precision investment calculators, USD to MXN currency tools, and educational guides created by <strong className="text-[#152D27] dark:text-[#ECF6F2]">Raj Singh Sengar</strong> under <strong className="text-[#152D27] dark:text-[#ECF6F2]">RajInvestBox Finance</strong>.
        </p>
      </header>

      <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-4">
        <h2 className="text-xl font-bold text-[#152D27] dark:text-[#ECF6F2]">
          Our Purpose
        </h2>
        <p className="text-sm sm:text-[15px] leading-relaxed text-[#5A6E66] dark:text-[#97AFA5]">
          Everyday investors—whether starting their first monthly SIP, comparing bank deposits against inflation, tracking stock cost basis, or planning retirement decades ahead—deserve clean, fast, transparent calculators without pop-ups, hidden assumptions, or misleading return promises.
        </p>
        <p className="text-sm sm:text-[15px] leading-relaxed text-[#5A6E66] dark:text-[#97AFA5]">
          Every tool on RajInvestBox runs directly in your browser, supports eight international currencies, displays the exact mathematical formula behind its output, and clearly distinguishes hypothetical planning projections from actual market performance.
        </p>
      </section>

      <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-4">
        <h2 className="text-xl font-bold text-[#152D27] dark:text-[#ECF6F2]">
          About Founder Raj Singh Sengar &amp; RajInvestBox Finance
        </h2>
        <p className="text-sm sm:text-[15px] leading-relaxed text-[#5A6E66] dark:text-[#97AFA5]">
          RajInvestBox.online is founded and built in India by <strong className="text-[#152D27] dark:text-[#ECF6F2]">Raj Singh Sengar</strong> under <strong className="text-[#152D27] dark:text-[#ECF6F2]">RajInvestBox Finance</strong>—dedicated exclusively to focused, high-craft investment and currency utilities engineered for reliability, speed, and thoughtful user experience.
        </p>
        <p className="text-sm sm:text-[15px] leading-relaxed text-[#5A6E66] dark:text-[#97AFA5]">
          In the interest of full transparency, RajInvestBox is an educational calculation software platform—not a registered investment advisor, broker-dealer, tax firm, or financial institution. We do not sell financial products, accept commissions, or provide personalized investment recommendations.
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          {
            title: '18 Focused Tools',
            desc: 'Covering mutual funds, stocks, fixed-income savings, and long-term wealth planning without bloated filler.',
          },
          {
            title: 'Formula Transparency',
            desc: 'Every calculator explains its variables, compounding timing, and worked numerical example openly.',
          },
          {
            title: 'Zero Data Harvesting',
            desc: 'Your numbers stay in your browser. No account creation or server transmission is required to calculate.',
          },
        ].map((card) => (
          <div
            key={card.title}
            className="p-5 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32]"
          >
            <h3 className="text-base font-bold text-[#152D27] dark:text-[#ECF6F2] mb-2">
              {card.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#5A6E66] dark:text-[#97AFA5]">
              {card.desc}
            </p>
          </div>
        ))}
      </section>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Link
          to="/all-tools"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#087F5B] hover:bg-[#06694B] dark:bg-[#10A37F] text-white font-semibold text-sm transition-colors"
        >
          <span>Explore All 18 Tools</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-[#142820] border border-[#DCE8E1] dark:border-[#244337] text-[#152D27] dark:text-[#ECF6F2] font-semibold text-sm hover:border-[#087F5B] transition-colors"
        >
          <span>Contact RajInvestBox</span>
        </Link>
      </div>
    </div>
  );
}
