import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './hooks/useTheme';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AllToolsPage } from './pages/AllToolsPage';
import { ToolPage } from './pages/ToolPage';
import { InvestmentGuidesPage } from './pages/InvestmentGuidesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DisclaimerPage, PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            {/* Core Pages */}
            <Route path="/" element={<HomePage />} />
            <Route path="/all-tools" element={<AllToolsPage />} />
            <Route path="/investment-guides" element={<InvestmentGuidesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />

            {/* Category A – Mutual Fund Tools (5) */}
            <Route path="/tools/sip-calculator" element={<ToolPage slug="sip-calculator" />} />
            <Route path="/tools/swp-calculator" element={<ToolPage slug="swp-calculator" />} />
            <Route path="/tools/lumpsum-calculator" element={<ToolPage slug="lumpsum-calculator" />} />
            <Route
              path="/tools/mutual-fund-return-calculator"
              element={<ToolPage slug="mutual-fund-return-calculator" />}
            />
            <Route path="/tools/xirr-calculator" element={<ToolPage slug="xirr-calculator" />} />

            {/* Category B – Stock Market Tools (5) */}
            <Route
              path="/tools/stock-average-calculator"
              element={<ToolPage slug="stock-average-calculator" />}
            />
            <Route
              path="/tools/stock-profit-loss-calculator"
              element={<ToolPage slug="stock-profit-loss-calculator" />}
            />
            <Route
              path="/tools/dividend-yield-calculator"
              element={<ToolPage slug="dividend-yield-calculator" />}
            />
            <Route path="/tools/cagr-calculator" element={<ToolPage slug="cagr-calculator" />} />
            <Route
              path="/tools/risk-reward-calculator"
              element={<ToolPage slug="risk-reward-calculator" />}
            />

            {/* Category C – Savings and Investment Tools (4) */}
            <Route
              path="/tools/compound-interest-calculator"
              element={<ToolPage slug="compound-interest-calculator" />}
            />
            <Route path="/tools/fd-calculator" element={<ToolPage slug="fd-calculator" />} />
            <Route path="/tools/rd-calculator" element={<ToolPage slug="rd-calculator" />} />
            <Route path="/tools/ppf-calculator" element={<ToolPage slug="ppf-calculator" />} />

            {/* Category D – Wealth Planning Tools (4) */}
            <Route
              path="/tools/retirement-planning-calculator"
              element={<ToolPage slug="retirement-planning-calculator" />}
            />
            <Route
              path="/tools/inflation-calculator"
              element={<ToolPage slug="inflation-calculator" />}
            />
            <Route
              path="/tools/portfolio-allocation-calculator"
              element={<ToolPage slug="portfolio-allocation-calculator" />}
            />
            <Route
              path="/tools/investment-goal-calculator"
              element={<ToolPage slug="investment-goal-calculator" />}
            />

            {/* Unknown URLs */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
