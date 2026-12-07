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
  breadcrumbs?: BreadcrumbItem[];
  softwareApp?: {
    name: string;
    description: string;
    category: string;
  };
  faqs?: FAQSchemaItem[];
}

const SITE_DOMAIN = 'https://rajinvestbox.online';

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

export function useSEO({ title, description, path, breadcrumbs, softwareApp, faqs }: SEOConfig) {
  useEffect(() => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_DOMAIN}${cleanPath === '/' ? '/' : cleanPath}`;

    document.title = title;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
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
          item: `${SITE_DOMAIN}${crumb.path === '/' ? '/' : crumb.path}`,
        })),
      });
    }

    if (softwareApp) {
      graph.push({
        '@type': 'SoftwareApplication',
        name: softwareApp.name,
        applicationCategory: 'FinanceApplication',
        applicationSubCategory: softwareApp.category,
        operatingSystem: 'All',
        url: canonicalUrl,
        description: softwareApp.description,
        creator: {
          '@type': 'Person',
          name: 'Raj Singh Sengar',
        },
        publisher: {
          '@type': 'Organization',
          name: 'RajToolBox Network',
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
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
  }, [title, description, path, breadcrumbs, softwareApp, faqs]);
}
