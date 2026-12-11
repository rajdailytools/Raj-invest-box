import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { getToolsByCategory } from '../data/tools';

export function Footer() {
  const mutualFundTools = getToolsByCategory('mutual-funds');
  const stockTools = getToolsByCategory('stock-market');
  const savingsTools = getToolsByCategory('savings-investment');
  const wealthTools = getToolsByCategory('wealth-planning');

  return (
    <footer className="bg-white dark:bg-[#0E201A] border-t border-[#E0EBE4] dark:border-[#213D32] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="RajInvestBox Home" className="inline-block">
              <BrandLogo variant="full" />
            </Link>
            <p className="text-sm font-medium text-[#087F5B] dark:text-[#F1D58A]">
              Invest Smarter. Build Wealth. Plan Your Future.
            </p>
            <p className="text-sm leading-relaxed text-[#5A6E66] dark:text-[#97AFA5] max-w-sm">
              Independent online investment calculators and educational wealth planning utilities engineered for accuracy, clarity, and global currency flexibility.
            </p>
            <div className="pt-2 text-xs text-[#5A6E66] dark:text-[#97AFA5] space-y-1">
              <p>Founder: <span className="font-semibold text-[#152D27] dark:text-[#ECF6F2]">Raj Singh Sengar</span></p>
              <p>Platform: <span className="font-semibold text-[#152D27] dark:text-[#ECF6F2]">RajInvestBox Finance</span></p>
              <p>Domain: <span className="font-financial">rajinvestbox.online</span></p>
            </div>
          </div>

          {/* Mutual Funds & Savings */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-[#152D27] dark:text-[#ECF6F2] mb-3">
                Mutual Fund Tools
              </h3>
              <ul className="space-y-2 text-sm text-[#5A6E66] dark:text-[#97AFA5]">
                {mutualFundTools.map((tool) => (
                  <li key={tool.id}>
                    <Link
                      to={tool.path}
                      className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors"
                    >
                      {tool.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#152D27] dark:text-[#ECF6F2] mb-3">
                Savings &amp; Deposits
              </h3>
              <ul className="space-y-2 text-sm text-[#5A6E66] dark:text-[#97AFA5]">
                {savingsTools.map((tool) => (
                  <li key={tool.id}>
                    <Link
                      to={tool.path}
                      className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors"
                    >
                      {tool.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Stock Market & Wealth Planning */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-[#152D27] dark:text-[#ECF6F2] mb-3">
                Stock Market Tools
              </h3>
              <ul className="space-y-2 text-sm text-[#5A6E66] dark:text-[#97AFA5]">
                {stockTools.map((tool) => (
                  <li key={tool.id}>
                    <Link
                      to={tool.path}
                      className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors"
                    >
                      {tool.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#152D27] dark:text-[#ECF6F2] mb-3">
                Wealth Planning
              </h3>
              <ul className="space-y-2 text-sm text-[#5A6E66] dark:text-[#97AFA5]">
                {wealthTools.map((tool) => (
                  <li key={tool.id}>
                    <Link
                      to={tool.path}
                      className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors"
                    >
                      {tool.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Platform & Legal */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-[#152D27] dark:text-[#ECF6F2] mb-3">
              Platform &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-sm text-[#5A6E66] dark:text-[#97AFA5]">
              <li>
                <Link to="/all-tools" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors">
                  All 18 Calculators
                </Link>
              </li>
              <li>
                <Link to="/investment-guides" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors">
                  Investment Guides
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors">
                  About RajInvestBox
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* USD to MXN Currency Tools Network Row */}
        <div className="mt-10 pt-8 border-t border-[#E0EBE4] dark:border-[#213D32]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <h3 className="text-sm font-semibold text-[#152D27] dark:text-[#ECF6F2]">
              USD/MXN Currency Tools &amp; Finanzas México
            </h3>
            <Link
              to="/finance/currency-tools"
              className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] hover:underline"
            >
              Ver todas las 15 herramientas USD/MXN →
            </Link>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm text-[#5A6E66] dark:text-[#97AFA5]">
            <Link to="/finance" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors">
              Finanzas Hub
            </Link>
            <Link to="/finance/precio-del-dolar-hoy" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors">
              Precio del Dólar Hoy
            </Link>
            <Link to="/finance/usd-to-mxn-converter" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors">
              USD a MXN
            </Link>
            <Link to="/finance/mxn-to-usd-converter" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors">
              MXN a USD
            </Link>
            <Link to="/finance/money-transfer-calculator" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors">
              Envío de Dinero EE. UU. → MX
            </Link>
            <Link to="/finance/bank-exchange-rate-comparison" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors">
              Comparador Bancario
            </Link>
            <Link to="/finance/usd-mxn-historical-rate" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors">
              Histórico USD/MXN
            </Link>
            <Link to="/finance/usd-mxn-conversion-table" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors">
              Tabla USD a MXN (CSV)
            </Link>
            <Link to="/finance/guides" className="hover:text-[#087F5B] dark:hover:text-[#F1D58A] transition-colors">
              6 Guías del Dólar
            </Link>
          </div>
        </div>

        {/* Educational Notice */}
        <div className="mt-8 pt-6 border-t border-[#E0EBE4] dark:border-[#213D32] text-xs leading-relaxed text-[#5A6E66] dark:text-[#97AFA5]">
          All calculators on RajInvestBox provide hypothetical estimates for educational and financial planning illustration only. Market returns are uncertain and past performance does not guarantee future results. Exchange rates are informational and may vary by bank or provider. Please review our{' '}
          <Link to="/disclaimer" className="underline text-[#087F5B] dark:text-[#F1D58A]">
            full disclaimer
          </Link>
          .
        </div>

        {/* Exact Required Footer Attribution */}
        <div className="mt-6 pt-6 border-t border-[#E0EBE4] dark:border-[#213D32] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#5A6E66] dark:text-[#97AFA5]">
          <p className="font-medium text-[#152D27] dark:text-[#ECF6F2]">
            © RajInvestBox. All Rights Reserved.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
            <p>Made with ❤️ in India by Raj Singh Sengar.</p>
            <span className="hidden sm:inline text-[#D6A84F]" aria-hidden="true">·</span>
            <p>RajInvestBox.online</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
