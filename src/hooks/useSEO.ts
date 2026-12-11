import { useEffect } from 'react';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FAQSchemaItem {
  question: string;
  answer: string;
}

interface SEOConfig {
  title: string;
  description: string;
  path: string;
  lang?: 'en' | 'es-MX';
  breadcrumbs?: BreadcrumbItem[];
  softwareApp?: {
    name: string;
    description: string;
    category: string;
    type?: 'SoftwareApplication' | 'WebApplication';
  };
  article?: {
    headline: string;
    description: string;
    datePublished: string;
    dateModified: string;
    authorName: string;
  };
  faqs?: FAQSchemaItem[];
}

const SITE_DOMAIN = 'https://rajinvestbox.online';

function normalizePath(path: string): string {
  const withLeading = path.startsWith('/') ? path : `/${path}`;
  if (withLeading === '/') return '/';
  return withLeading.replace(/\/+$/, '');
}

function upsertMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function useSEO({
  title,
  description,
  path,
  lang = 'en',
  breadcrumbs,
  softwareApp,
  article,
  faqs,
}: SEOConfig) {
  useEffect(() => {
    const cleanPath = normalizePath(path);
    const canonicalUrl = `${SITE_DOMAIN}${cleanPath}`;

    document.documentElement.lang = lang;
    document.title = title;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', article ? 'article' : 'website');
    upsertMeta(
      'meta[property="og:locale"]',
      'property',
      'og:locale',
      lang === 'es-MX' ? 'es_MX' : 'en_US'
    );
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertCanonical(canonicalUrl);

    // Manage route-level structured data cleanly
    const scriptId = 'rajinvestbox-route-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const graph: Record<string, unknown>[] = [];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${SITE_DOMAIN}${normalizePath(crumb.path)}`,
        })),
      });
    }

    if (softwareApp) {
      graph.push({
        '@type': softwareApp.type ?? 'SoftwareApplication',
        name: softwareApp.name,
        applicationCategory: 'FinanceApplication',
        applicationSubCategory: softwareApp.category,
        operatingSystem: 'All',
        inLanguage: lang,
        url: canonicalUrl,
        description: softwareApp.description,
        creator: {
          '@type': 'Person',
          name: 'Raj Singh Sengar',
        },
        publisher: {
          '@type': 'Organization',
          name: 'RajInvestBox',
          url: SITE_DOMAIN,
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      });
    }

    if (article) {
      graph.push({
        '@type': 'Article',
        headline: article.headline,
        description: article.description,
        inLanguage: lang,
        datePublished: article.datePublished,
        dateModified: article.dateModified,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        author: {
          '@type': 'Person',
          name: article.authorName,
        },
        publisher: {
          '@type': 'Organization',
          name: 'RajInvestBox',
          url: SITE_DOMAIN,
        },
      });
    }

    if (faqs && faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    if (graph.length > 0) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
      });
      document.head.appendChild(script);
    }

    return () => {
      const node = document.getElementById(scriptId);
      if (node) node.remove();
    };
  }, [title, description, path, lang, breadcrumbs, softwareApp, article, faqs]);
}
