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
import { FinanceHubPage } from './pages/finance/FinanceHubPage';
import { FinanceToolPage } from './pages/finance/FinanceToolPage';
import { FinanceGuidesHubPage } from './pages/finance/FinanceGuidesHubPage';
import { FinanceArticlePage } from './pages/finance/FinanceArticlePage';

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

            {/* Finance & USD to MXN Currency Tools Hubs */}
            <Route path="/finance" element={<FinanceHubPage mode="finance" />} />
            <Route path="/finance/currency-tools" element={<FinanceHubPage mode="currency-tools" />} />
            <Route path="/finance/guides" element={<FinanceGuidesHubPage />} />

            {/* Exact 15 USD to MXN Currency Tools */}
            <Route
              path="/finance/usd-to-mxn-converter"
              element={<FinanceToolPage slug="usd-to-mxn-converter" />}
            />
            <Route
              path="/finance/mxn-to-usd-converter"
              element={<FinanceToolPage slug="mxn-to-usd-converter" />}
            />
            <Route
              path="/finance/precio-del-dolar-hoy"
              element={<FinanceToolPage slug="precio-del-dolar-hoy" />}
            />
            <Route
              path="/finance/dollar-exchange-fee-calculator"
              element={<FinanceToolPage slug="dollar-exchange-fee-calculator" />}
            />
            <Route
              path="/finance/usd-mxn-profit-calculator"
              element={<FinanceToolPage slug="usd-mxn-profit-calculator" />}
            />
            <Route
              path="/finance/usd-mxn-percentage-change"
              element={<FinanceToolPage slug="usd-mxn-percentage-change" />}
            />
            <Route
              path="/finance/money-transfer-calculator"
              element={<FinanceToolPage slug="money-transfer-calculator" />}
            />
            <Route
              path="/finance/bank-exchange-rate-comparison"
              element={<FinanceToolPage slug="bank-exchange-rate-comparison" />}
            />
            <Route
              path="/finance/usd-mxn-historical-rate"
              element={<FinanceToolPage slug="usd-mxn-historical-rate" />}
            />
            <Route
              path="/finance/multi-currency-converter"
              element={<FinanceToolPage slug="multi-currency-converter" />}
            />
            <Route
              path="/finance/usd-mxn-rate-comparison"
              element={<FinanceToolPage slug="usd-mxn-rate-comparison" />}
            />
            <Route
              path="/finance/mexican-peso-converter"
              element={<FinanceToolPage slug="mexican-peso-converter" />}
            />
            <Route
              path="/finance/currency-exchange-calculator"
              element={<FinanceToolPage slug="currency-exchange-calculator" />}
            />
            <Route
              path="/finance/usd-mxn-conversion-table"
              element={<FinanceToolPage slug="usd-mxn-conversion-table" />}
            />
            <Route
              path="/finance/dollar-rate-difference-calculator"
              element={<FinanceToolPage slug="dollar-rate-difference-calculator" />}
            />

            {/* Exact 6 Supporting USD/MXN Spanish Guides */}
            <Route
              path="/finance/guides/precio-del-dolar-hoy-en-mexico-como-consultarlo"
              element={<FinanceArticlePage slug="precio-del-dolar-hoy-en-mexico-como-consultarlo" />}
            />
            <Route
              path="/finance/guides/como-convertir-dolares-a-pesos-mexicanos"
              element={<FinanceArticlePage slug="como-convertir-dolares-a-pesos-mexicanos" />}
            />
            <Route
              path="/finance/guides/que-es-el-tipo-de-cambio-usd-mxn"
              element={<FinanceArticlePage slug="que-es-el-tipo-de-cambio-usd-mxn" />}
            />
            <Route
              path="/finance/guides/como-calcular-comisiones-al-cambiar-dolares"
              element={<FinanceArticlePage slug="como-calcular-comisiones-al-cambiar-dolares" />}
            />
            <Route
              path="/finance/guides/diferencia-entre-tipo-de-cambio-de-compra-y-venta"
              element={<FinanceArticlePage slug="diferencia-entre-tipo-de-cambio-de-compra-y-venta" />}
            />
            <Route
              path="/finance/guides/como-enviar-dinero-de-estados-unidos-a-mexico"
              element={<FinanceArticlePage slug="como-enviar-dinero-de-estados-unidos-a-mexico" />}
            />

            {/* Unknown URLs */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
