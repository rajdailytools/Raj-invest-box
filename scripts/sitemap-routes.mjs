export const SITE_ORIGIN = 'https://rajinvestbox.online';

export const SITEMAP_ROUTES = [
  // Core pages
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/all-tools', changefreq: 'weekly', priority: '0.9' },
  { path: '/investment-guides', changefreq: 'monthly', priority: '0.8' },
  { path: '/about', changefreq: 'monthly', priority: '0.6' },
  { path: '/contact', changefreq: 'monthly', priority: '0.5' },
  { path: '/disclaimer', changefreq: 'yearly', priority: '0.4' },
  { path: '/privacy-policy', changefreq: 'yearly', priority: '0.4' },
  { path: '/terms-and-conditions', changefreq: 'yearly', priority: '0.4' },

  // Existing 18 Investment Calculators
  { path: '/tools/sip-calculator', changefreq: 'monthly', priority: '0.9' },
  { path: '/tools/swp-calculator', changefreq: 'monthly', priority: '0.8' },
  { path: '/tools/lumpsum-calculator', changefreq: 'monthly', priority: '0.9' },
  { path: '/tools/mutual-fund-return-calculator', changefreq: 'monthly', priority: '0.8' },
  { path: '/tools/xirr-calculator', changefreq: 'monthly', priority: '0.8' },
  { path: '/tools/stock-average-calculator', changefreq: 'monthly', priority: '0.9' },
  { path: '/tools/stock-profit-loss-calculator', changefreq: 'monthly', priority: '0.8' },
  { path: '/tools/dividend-yield-calculator', changefreq: 'monthly', priority: '0.8' },
  { path: '/tools/cagr-calculator', changefreq: 'monthly', priority: '0.9' },
  { path: '/tools/risk-reward-calculator', changefreq: 'monthly', priority: '0.8' },
  { path: '/tools/compound-interest-calculator', changefreq: 'monthly', priority: '0.9' },
  { path: '/tools/fd-calculator', changefreq: 'monthly', priority: '0.8' },
  { path: '/tools/rd-calculator', changefreq: 'monthly', priority: '0.8' },
  { path: '/tools/ppf-calculator', changefreq: 'monthly', priority: '0.8' },
  { path: '/tools/retirement-planning-calculator', changefreq: 'monthly', priority: '0.9' },
  { path: '/tools/inflation-calculator', changefreq: 'monthly', priority: '0.8' },
  { path: '/tools/portfolio-allocation-calculator', changefreq: 'monthly', priority: '0.8' },
  { path: '/tools/investment-goal-calculator', changefreq: 'monthly', priority: '0.8' },

  // Finance & USD/MXN Hubs
  { path: '/finance', changefreq: 'daily', priority: '0.9' },
  { path: '/finance/currency-tools', changefreq: 'daily', priority: '0.9' },
  { path: '/finance/guides', changefreq: 'weekly', priority: '0.8' },

  // 15 USD to MXN Currency Tools
  { path: '/finance/usd-to-mxn-converter', changefreq: 'daily', priority: '0.95' },
  { path: '/finance/mxn-to-usd-converter', changefreq: 'daily', priority: '0.95' },
  { path: '/finance/precio-del-dolar-hoy', changefreq: 'daily', priority: '0.95' },
  { path: '/finance/dollar-exchange-fee-calculator', changefreq: 'weekly', priority: '0.85' },
  { path: '/finance/usd-mxn-profit-calculator', changefreq: 'weekly', priority: '0.85' },
  { path: '/finance/usd-mxn-percentage-change', changefreq: 'weekly', priority: '0.85' },
  { path: '/finance/money-transfer-calculator', changefreq: 'weekly', priority: '0.9' },
  { path: '/finance/bank-exchange-rate-comparison', changefreq: 'daily', priority: '0.9' },
  { path: '/finance/usd-mxn-historical-rate', changefreq: 'daily', priority: '0.9' },
  { path: '/finance/multi-currency-converter', changefreq: 'daily', priority: '0.9' },
  { path: '/finance/usd-mxn-rate-comparison', changefreq: 'daily', priority: '0.85' },
  { path: '/finance/mexican-peso-converter', changefreq: 'daily', priority: '0.85' },
  { path: '/finance/currency-exchange-calculator', changefreq: 'weekly', priority: '0.85' },
  { path: '/finance/usd-mxn-conversion-table', changefreq: 'weekly', priority: '0.85' },
  { path: '/finance/dollar-rate-difference-calculator', changefreq: 'weekly', priority: '0.85' },

  // Exact 6 Supporting USD/MXN Articles
  {
    path: '/finance/guides/precio-del-dolar-hoy-en-mexico-como-consultarlo',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    path: '/finance/guides/como-convertir-dolares-a-pesos-mexicanos',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    path: '/finance/guides/que-es-el-tipo-de-cambio-usd-mxn',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    path: '/finance/guides/como-calcular-comisiones-al-cambiar-dolares',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    path: '/finance/guides/diferencia-entre-tipo-de-cambio-de-compra-y-venta',
    changefreq: 'monthly',
    priority: '0.8',
  },
  {
    path: '/finance/guides/como-enviar-dinero-de-estados-unidos-a-mexico',
    changefreq: 'monthly',
    priority: '0.8',
  },
];

export function buildSitemapXml(lastmodDate = new Date().toISOString().slice(0, 10)) {
  const seen = new Set();
  const entries = [];

  for (const route of SITEMAP_ROUTES) {
    const normalizedPath = route.path === '/' ? '/' : route.path.replace(/\/+$/, '');
    const loc = `${SITE_ORIGIN}${normalizedPath}`;
    if (seen.has(loc)) continue;
    seen.add(loc);
    entries.push(
      `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmodDate}</lastmod>\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority}</priority>\n  </url>`
    );
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;
}
