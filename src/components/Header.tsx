import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useTheme } from '../hooks/useTheme';
import { TOOLS } from '../data/tools';
import { FINANCE_TOOLS } from '../data/financeTools';
import { ToolIcon } from './ToolIcon';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'All Tools', to: '/all-tools' },
  { label: 'USD/MXN Tools', to: '/finance/currency-tools' },
  { label: 'Mutual Funds', to: '/all-tools?category=mutual-funds' },
  { label: 'Stock Tools', to: '/all-tools?category=stock-market' },
  { label: 'Investment Guides', to: '/investment-guides' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Close overlays on navigation
  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  // Focus search input when modal opens & allow Escape to close
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const allSearchableTools = useMemo(
    () => [
      ...TOOLS.map((t) => ({
        id: t.id,
        name: t.name,
        categoryName: t.categoryName,
        shortDescription: t.shortDescription,
        path: t.path,
        iconName: t.iconName,
      })),
      ...FINANCE_TOOLS.map((ft) => ({
        id: `fx-${ft.slug}`,
        name: ft.titleEs,
        categoryName: `Divisas USD/MXN · ${ft.badgeEs}`,
        shortDescription: ft.shortIntro,
        path: ft.path,
        iconName: 'Repeat' as const,
      })),
    ],
    []
  );

  const searchResults = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return [
        ...allSearchableTools.slice(0, 4),
        ...allSearchableTools.filter((t) => t.id.startsWith('fx-')).slice(0, 4),
      ];
    }
    return allSearchableTools.filter(
      (t) =>
        t.name.toLowerCase().includes(trimmed) ||
        t.categoryName.toLowerCase().includes(trimmed) ||
        t.shortDescription.toLowerCase().includes(trimmed)
    );
  }, [query, allSearchableTools]);

  const isNavItemActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    if (to === '/finance/currency-tools') {
      return location.pathname.startsWith('/finance');
    }
    if (to.includes('?')) {
      const [path, qs] = to.split('?');
      return location.pathname === path && location.search === `?${qs}`;
    }
    return location.pathname === to && !location.search;
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#F5FAF7]/90 dark:bg-[#0B1915]/90 backdrop-blur-md border-b border-[#E0EBE4] dark:border-[#213D32]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Zone 1: Brand wordmark */}
          <Link
            to="/"
            aria-label="RajInvestBox Home"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B] rounded-lg"
          >
            <span className="hidden sm:inline-flex">
              <BrandLogo variant="full" />
            </span>
            <span className="inline-flex sm:hidden">
              <BrandLogo variant="compact" />
            </span>
          </Link>

          {/* Zone 2: Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden xl:flex items-center gap-4 text-[13.5px] font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item.to);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                    active
                      ? 'text-[#087F5B] dark:text-[#F1D58A] border-[#087F5B] dark:border-[#F1D58A]'
                      : 'text-[#39524A] dark:text-[#B9CFC5] border-transparent hover:text-[#087F5B] dark:hover:text-[#ECF6F2]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Compact tablet nav (lg to xl) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex xl:hidden items-center gap-4 text-[13.5px] font-medium"
          >
            {NAV_ITEMS.slice(0, 6).map((item) => {
              const active = isNavItemActive(item.to);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                    active
                      ? 'text-[#087F5B] dark:text-[#F1D58A] border-[#087F5B] dark:border-[#F1D58A]'
                      : 'text-[#39524A] dark:text-[#B9CFC5] border-transparent hover:text-[#087F5B] dark:hover:text-[#ECF6F2]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Search, Theme Switcher & Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search investment tools"
              className="inline-flex items-center gap-2 h-10 px-3 rounded-lg border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820] text-[#39524A] dark:text-[#C4D8CF] hover:border-[#087F5B] dark:hover:border-[#10A37F] transition-colors text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4 text-[#087F5B] dark:text-[#10A37F]" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820] text-[#152D27] dark:text-[#F1D58A] hover:border-[#087F5B] dark:hover:border-[#10A37F] transition-colors shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex xl:hidden items-center justify-center w-10 h-10 rounded-lg border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820] text-[#152D27] dark:text-[#ECF6F2] hover:border-[#087F5B] transition-colors shrink-0 cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            className="fixed inset-0 bg-[#0B1915]/60 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-[#F5FAF7] dark:bg-[#0B1915] border-l border-[#E0EBE4] dark:border-[#213D32] flex flex-col justify-between p-5 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E0EBE4] dark:border-[#213D32]">
                <BrandLogo variant="compact" />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E0EBE4] dark:border-[#213D32] bg-white dark:bg-[#142820] text-[#152D27] dark:text-[#ECF6F2] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-5 flex flex-col gap-1" aria-label="Mobile navigation">
                {NAV_ITEMS.map((item) => {
                  const active = isNavItemActive(item.to);
                  return (
                    <NavLink
                      key={item.label}
                      to={item.to}
                      onClick={() => setDrawerOpen(false)}
                      className={`px-3.5 py-3 rounded-lg text-[15px] font-medium transition-colors ${
                        active
                          ? 'bg-[#087F5B]/10 text-[#087F5B] dark:bg-[#10A37F]/15 dark:text-[#F1D58A]'
                          : 'text-[#152D27] dark:text-[#ECF6F2] hover:bg-white dark:hover:bg-[#142820]'
                      }`}
                    >
                      {item.label}
                    </NavLink>
                  );
                })}
              </nav>

              <div className="mt-6 pt-5 border-t border-[#E0EBE4] dark:border-[#213D32]">
                <p className="text-xs font-semibold text-[#5A6E66] dark:text-[#97AFA5] mb-3 px-1">
                  USD/MXN &amp; Quick Links
                </p>
                <div className="flex flex-col gap-1 text-sm">
                  <Link
                    to="/finance/precio-del-dolar-hoy"
                    className="px-3.5 py-2 rounded-lg text-[#5A6E66] dark:text-[#97AFA5] hover:text-[#087F5B] dark:hover:text-[#F1D58A]"
                  >
                    Precio del Dólar Hoy
                  </Link>
                  <Link
                    to="/finance/guides"
                    className="px-3.5 py-2 rounded-lg text-[#5A6E66] dark:text-[#97AFA5] hover:text-[#087F5B] dark:hover:text-[#F1D58A]"
                  >
                    Guías USD/MXN (6)
                  </Link>
                  <Link
                    to="/all-tools?category=wealth-planning"
                    className="px-3.5 py-2 rounded-lg text-[#5A6E66] dark:text-[#97AFA5] hover:text-[#087F5B] dark:hover:text-[#F1D58A]"
                  >
                    Retirement Planning
                  </Link>
                  <Link
                    to="/disclaimer"
                    className="px-3.5 py-2 rounded-lg text-[#5A6E66] dark:text-[#97AFA5] hover:text-[#087F5B] dark:hover:text-[#F1D58A]"
                  >
                    Financial Disclaimer
                  </Link>
                  <Link
                    to="/privacy-policy"
                    className="px-3.5 py-2 rounded-lg text-[#5A6E66] dark:text-[#97AFA5] hover:text-[#087F5B] dark:hover:text-[#F1D58A]"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    to="/terms-and-conditions"
                    className="px-3.5 py-2 rounded-lg text-[#5A6E66] dark:text-[#97AFA5] hover:text-[#087F5B] dark:hover:text-[#F1D58A]"
                  >
                    Terms &amp; Conditions
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E0EBE4] dark:border-[#213D32] text-xs text-[#5A6E66] dark:text-[#97AFA5]">
              RajInvestBox.online · Founded by Raj Singh Sengar
            </div>
          </div>
        </div>
      )}

      {/* Global Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4" role="dialog" aria-modal="true" aria-label="Search calculators">
          <div
            className="fixed inset-0 bg-[#0B1915]/60 backdrop-blur-xs"
            onClick={() => setSearchOpen(false)}
          />
          <div className="relative w-full max-w-xl rounded-2xl bg-white dark:bg-[#142820] border border-[#E0EBE4] dark:border-[#213D32] shadow-2xl overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E0EBE4] dark:border-[#213D32]">
              <Search className="w-5 h-5 text-[#087F5B] dark:text-[#10A37F] shrink-0" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchResults.length > 0) {
                    navigate(searchResults[0].path);
                    setSearchOpen(false);
                  }
                }}
                placeholder="Search 33 tools (SIP, XIRR, USD a MXN, Dólar Hoy, Remesas)..."
                className="w-full bg-transparent text-sm sm:text-base text-[#152D27] dark:text-[#ECF6F2] placeholder:text-[#71827A] dark:placeholder:text-[#97AFA5] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#5A6E66] dark:text-[#97AFA5] hover:bg-[#F5FAF7] dark:hover:bg-[#0B1915] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-2">
              {searchResults.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#5A6E66] dark:text-[#97AFA5]">
                  No calculator matched “{query}”. Try SIP, XIRR, USD a MXN, Dólar Hoy, or Remesas.
                </div>
              ) : (
                <ul className="divide-y divide-[#E0EBE4]/60 dark:divide-[#213D32]/70">
                  {searchResults.map((tool) => (
                    <li key={tool.id}>
                      <Link
                        to={tool.path}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between gap-3 px-3 py-3 rounded-xl hover:bg-[#F5FAF7] dark:hover:bg-[#0B1915] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <ToolIcon name={tool.iconName} size="sm" />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#152D27] dark:text-[#ECF6F2] truncate">
                              {tool.name}
                            </p>
                            <p className="text-xs text-[#5A6E66] dark:text-[#97AFA5] truncate">
                              {tool.categoryName} · {tool.shortDescription}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#71827A] shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="px-4 py-2.5 bg-[#F5FAF7] dark:bg-[#0B1915] border-t border-[#E0EBE4] dark:border-[#213D32] flex items-center justify-between text-xs text-[#5A6E66] dark:text-[#97AFA5]">
              <span>Showing {searchResults.length} of {allSearchableTools.length} tools</span>
              <div className="flex items-center gap-3">
                <Link
                  to="/finance/currency-tools"
                  onClick={() => setSearchOpen(false)}
                  className="font-medium text-[#087F5B] dark:text-[#F1D58A] hover:underline"
                >
                  15 USD/MXN tools
                </Link>
                <Link
                  to="/all-tools"
                  onClick={() => setSearchOpen(false)}
                  className="font-medium text-[#087F5B] dark:text-[#F1D58A] hover:underline"
                >
                  18 investment tools
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
