import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

function LegalShell({
  title,
  breadcrumb,
  subtitle,
  children,
}: {
  title: string;
  breadcrumb: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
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
          <li className="font-semibold text-[#152D27] dark:text-[#ECF6F2]">{breadcrumb}</li>
        </ol>
      </nav>

      <header className="space-y-2">
        <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A]">
          RajInvestBox Finance · RajInvestBox.online
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#152D27] dark:text-[#ECF6F2]">
          {title}
        </h1>
        <p className="text-sm sm:text-base text-[#5A6E66] dark:text-[#97AFA5]">{subtitle}</p>
      </header>

      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-6 text-sm sm:text-[15px] leading-relaxed text-[#5A6E66] dark:text-[#97AFA5]">
        {children}
      </div>
    </div>
  );
}

export function DisclaimerPage() {
  useSEO({
    title: 'Financial Disclaimer | RajInvestBox',
    description:
      'Important financial risk disclaimer for RajInvestBox investment calculators. Understand estimation limits, market risks, taxes, and inflation.',
    path: '/disclaimer',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Disclaimer', path: '/disclaimer' },
    ],
  });

  return (
    <LegalShell
      title="Financial Disclaimer"
      breadcrumb="Disclaimer"
      subtitle="Please read carefully before relying on any calculation or educational content on RajInvestBox."
    >
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#152D27] dark:text-[#ECF6F2]">
          1. Calculators Provide Hypothetical Estimates Only
        </h2>
        <p>
          All 18 calculators on RajInvestBox (https://rajinvestbox.online) are mathematical estimation tools designed purely for educational illustration and personal planning. Every figure, chart, and schedule reflects only the assumptions and numbers you manually enter.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#152D27] dark:text-[#ECF6F2]">
          2. Market Returns Are Uncertain &amp; Never Guaranteed
        </h2>
        <p>
          Investments in equities, mutual funds, exchange-traded funds, bonds, and commodities are subject to market risk, including possible loss of principal. Actual returns fluctuate substantially from year to year and may be lower—or negative—compared to any constant assumed rate modeled in a calculator.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#152D27] dark:text-[#ECF6F2]">
          3. Past Performance Does Not Guarantee Future Returns
        </h2>
        <p>
          Historical return figures, illustrative examples, or default input values shown anywhere on this website are strictly educational placeholders and are never indicators, promises, or guarantees of future investment performance.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#152D27] dark:text-[#ECF6F2]">
          4. Impact of Taxes, Fees, and Inflation
        </h2>
        <p>
          Real-world investment outcomes are materially affected by capital gains taxes, dividend taxes, income tax slabs, fund expense ratios, exit loads, brokerage fees, currency exchange fluctuations, and consumer inflation. Unless explicitly modeled as a separate input field, calculator outputs represent pre-tax nominal figures.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#152D27] dark:text-[#ECF6F2]">
          5. No Personalized Investment Advice
        </h2>
        <p>
          RajInvestBox.online, founded by Raj Singh Sengar under RajInvestBox Finance, does not provide personalized investment advice, financial planning advisory services, legal counsel, or tax recommendations. Always verify calculations independently and consult a qualified, regulated financial advisor or tax professional in your jurisdiction before making financial decisions.
        </p>
      </section>
    </LegalShell>
  );
}

export function PrivacyPolicyPage() {
  useSEO({
    title: 'Privacy Policy | RajInvestBox',
    description:
      'Learn how RajInvestBox protects your privacy. All 18 financial calculators run locally in your browser without collecting personal financial inputs.',
    path: '/privacy-policy',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
  });

  return (
    <LegalShell
      title="Privacy Policy"
      breadcrumb="Privacy Policy"
      subtitle="Transparent data practices for RajInvestBox (rajinvestbox.online)."
    >
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#152D27] dark:text-[#ECF6F2]">
          1. Client-Side Financial Calculations
        </h2>
        <p>
          Every investment calculator on RajInvestBox executes 100% locally inside your web browser using JavaScript. Financial figures, cash flows, investment durations, and portfolio weights that you type into any calculator are not sent to, stored on, or processed by any remote server.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#152D27] dark:text-[#ECF6F2]">
          2. Local Preferences Storage
        </h2>
        <p>
          RajInvestBox uses your browser’s <code className="font-financial text-xs">localStorage</code> solely to remember your chosen Light or Dark display theme (<code className="font-financial text-xs">rajinvestbox-theme</code>). You may clear this preference at any time through your browser settings.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#152D27] dark:text-[#ECF6F2]">
          3. No Account Registration or Sensitive Data Collection
        </h2>
        <p>
          We do not require user accounts, login credentials, bank connections, or personally identifiable financial records to access any calculator or educational guide.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#152D27] dark:text-[#ECF6F2]">
          4. External Links &amp; Updates
        </h2>
        <p>
          Standard web hosting infrastructure may record routine technical logs (such as HTTP status codes and anonymized request metadata) to maintain uptime and security. Any future changes to this privacy policy will be published directly on this page.
        </p>
      </section>
    </LegalShell>
  );
}

export function TermsPage() {
  useSEO({
    title: 'Terms and Conditions | RajInvestBox',
    description:
      'Terms and conditions governing use of the RajInvestBox online investment calculators and educational content.',
    path: '/terms-and-conditions',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms and Conditions', path: '/terms-and-conditions' },
    ],
  });

  return (
    <LegalShell
      title="Terms and Conditions"
      breadcrumb="Terms & Conditions"
      subtitle="Usage terms for RajInvestBox.online and RajInvestBox Finance."
    >
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#152D27] dark:text-[#ECF6F2]">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing or using RajInvestBox (https://rajinvestbox.online), you agree to these Terms and Conditions and acknowledge our{' '}
          <Link to="/disclaimer" className="underline text-[#087F5B] dark:text-[#F1D58A]">
            Financial Disclaimer
          </Link>
          .
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#152D27] dark:text-[#ECF6F2]">
          2. Educational &amp; Informational License
        </h2>
        <p>
          RajInvestBox grants you a personal, non-exclusive, revocable right to use our 18 calculators and guides for personal, non-commercial educational and planning purposes. Automated scraping, redistribution of site code or branding, or misrepresenting calculator estimates as guaranteed financial advice is prohibited.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#152D27] dark:text-[#ECF6F2]">
          3. No Warranty &amp; Limitation of Liability
        </h2>
        <p>
          While we carefully verify standard financial formulas and rounding conventions, all calculators and content are provided “as is” without warranties of any kind. Neither RajInvestBox, RajInvestBox Finance, nor founder Raj Singh Sengar shall be liable for any financial loss, tax consequence, or investment decision resulting from the use of this website.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#152D27] dark:text-[#ECF6F2]">
          4. Intellectual Property
        </h2>
        <p>
          The RajInvestBox name, RajInvestBox.online domain identity, custom SVG logo, interface design, and original educational prose belong exclusively to RajInvestBox and RajInvestBox Finance.
        </p>
      </section>
    </LegalShell>
  );
}
