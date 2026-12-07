import React, { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ChevronRight, Search } from 'lucide-react';
import { TOOLS, TOOL_CATEGORIES, ToolCategoryId } from '../data/tools';
import { ToolCard } from '../components/ToolCard';
import { useSEO } from '../hooks/useSEO';

export function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') as ToolCategoryId | null;
  const queryParam = searchParams.get('q') ?? '';

  const activeCategory: 'all' | ToolCategoryId =
    categoryParam && TOOL_CATEGORIES.some((c) => c.id === categoryParam)
      ? categoryParam
      : 'all';

  const activeCategoryMeta = TOOL_CATEGORIES.find((c) => c.id === activeCategory);

  useSEO({
    title: activeCategoryMeta
      ? `${activeCategoryMeta.name} – Investment Calculators | RajInvestBox`
      : 'All 18 Investment Calculators & Financial Planning Tools | RajInvestBox',
    description:
      'Browse all 18 precision investment calculators across Mutual Funds, Stock Market, Savings & Deposits, and Wealth Planning on RajInvestBox.',
    path: '/all-tools',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'All Tools', path: '/all-tools' },
    ],
  });

  const setCategory = (cat: 'all' | ToolCategoryId) => {
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next);
  };

  const setQuery = (q: string) => {
    const next = new URLSearchParams(searchParams);
    if (!q.trim()) next.delete('q');
    else next.set('q', q);
    setSearchParams(next, { replace: true });
  };

  const filteredTools = useMemo(() => {
    const q = queryParam.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      if (activeCategory !== 'all' && tool.category !== activeCategory) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.categoryName.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, queryParam]);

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
          <li className="font-semibold text-[#152D27] dark:text-[#ECF6F2]">All Tools</li>
        </ol>
      </nav>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#087F5B] dark:text-[#F1D58A] mb-1.5">
            Complete Directory · 18 Investment Calculators
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#152D27] dark:text-[#ECF6F2]">
            {activeCategoryMeta ? activeCategoryMeta.name : 'All Investment Calculators'}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#5A6E66] dark:text-[#97AFA5]">
            {activeCategoryMeta
              ? activeCategoryMeta.description
              : 'Every calculator on RajInvestBox features validated inputs, multi-currency display, interactive charts, transparent formulas, and instant CSV exports.'}
          </p>
        </div>

        <div className="w-full lg:max-w-sm relative">
          <Search
            className="w-4 h-4 text-[#087F5B] dark:text-[#10A37F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={queryParam}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter calculators"
            placeholder="Filter calculators by name or topic..."
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-white dark:bg-[#142820] border border-[#DCE8E1] dark:border-[#244337] text-sm text-[#152D27] dark:text-[#ECF6F2] placeholder:text-[#71827A] focus:outline-none focus:border-[#087F5B]"
          />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        <button
          type="button"
          onClick={() => setCategory('all')}
          className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeCategory === 'all'
              ? 'bg-[#087F5B] dark:bg-[#10A37F] text-white'
              : 'bg-white dark:bg-[#142820] text-[#39524A] dark:text-[#A4BBB1] border border-[#E0EBE4] dark:border-[#213D32] hover:border-[#087F5B]'
          }`}
        >
          All Tools (18)
        </button>
        {TOOL_CATEGORIES.map((cat) => {
          const active = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#087F5B] dark:bg-[#10A37F] text-white'
                  : 'bg-white dark:bg-[#142820] text-[#39524A] dark:text-[#A4BBB1] border border-[#E0EBE4] dark:border-[#213D32] hover:border-[#087F5B]'
              }`}
            >
              {cat.name} ({cat.count})
            </button>
          );
        })}
      </div>

      {filteredTools.length === 0 ? (
        <div className="p-10 rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] text-center space-y-3">
          <p className="text-base font-semibold text-[#152D27] dark:text-[#ECF6F2]">
            No calculators matched your filter.
          </p>
          <button
            type="button"
            onClick={() => setSearchParams({})}
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#087F5B] text-white text-sm font-medium cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}
