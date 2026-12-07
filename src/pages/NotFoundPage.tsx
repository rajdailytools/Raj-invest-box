import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Calculator, Compass } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

export function NotFoundPage() {
  const location = useLocation();

  useSEO({
    title: 'Page Not Found (404) | RajInvestBox',
    description: 'The requested page could not be found on RajInvestBox. Return to Home or explore all 18 investment calculators.',
    path: location.pathname,
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div className="p-8 sm:p-12 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] space-y-6">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-[#087F5B]/10 dark:bg-[#10A37F]/15 text-[#087F5B] dark:text-[#F1D58A] flex items-center justify-center">
          <Compass className="w-7 h-7" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <p className="font-financial text-sm font-semibold text-[#087F5B] dark:text-[#F1D58A]">
            Error 404
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#152D27] dark:text-[#ECF6F2]">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-[#5A6E66] dark:text-[#97AFA5] max-w-md mx-auto">
            We could not find a page or calculator at{' '}
            <code className="font-financial text-xs px-1.5 py-0.5 rounded bg-[#F5FAF7] dark:bg-[#0B1915] text-[#152D27] dark:text-[#F1D58A]">
              {location.pathname}
            </code>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#087F5B] hover:bg-[#06694B] dark:bg-[#10A37F] text-white font-semibold text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/all-tools"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337] text-[#152D27] dark:text-[#ECF6F2] font-semibold text-sm hover:border-[#087F5B] transition-colors"
          >
            <Calculator className="w-4 h-4 text-[#087F5B] dark:text-[#F1D58A]" aria-hidden="true" />
            <span>Browse All 18 Tools</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
