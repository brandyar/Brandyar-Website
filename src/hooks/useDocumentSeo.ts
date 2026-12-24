import { useEffect } from 'react';
import {
  buildLocalePath,
  DEFAULT_LOCALE,
  getRouteLocales,
  LOCALE_REGISTRY,
  pickLocale,
  type RouteId,
  type SupportedLocale,
} from '../i18n/config';
import { buildStructuredData, ROUTE_SEO } from '../seo/routeMeta';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useDocumentSeo(
  locale: SupportedLocale,
  routeId: RouteId,
  releaseVersion?: string,
) {
  useEffect(() => {
    const seo = ROUTE_SEO[routeId];
    const cfg = LOCALE_REGISTRY[locale];
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${buildLocalePath(locale, routeId)}`;
    const title = pickLocale(seo.title, locale);
    const description = pickLocale(seo.description, locale);
    const keywords = pickLocale(seo.keywords, locale);

    document.documentElement.lang = cfg.code;
    document.documentElement.dir = cfg.dir;
    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'keywords', keywords);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:locale', cfg.ogLocale);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    // Canonical link
    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    // Sync hreflang alternates strictly for supported locales of this route
    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((n) => n.remove());
    document.head.querySelectorAll('meta[property="og:locale:alternate"]').forEach((n) => n.remove());
    const routeLocales = getRouteLocales(routeId);
    for (const code of routeLocales) {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = code;
      link.href = `${origin}${buildLocalePath(code, routeId)}`;
      document.head.appendChild(link);

      if (code !== locale) {
        const ogAlt = document.createElement('meta');
        ogAlt.setAttribute('property', 'og:locale:alternate');
        ogAlt.setAttribute('content', LOCALE_REGISTRY[code].ogLocale);
        document.head.appendChild(ogAlt);
      }
    }
    if (routeLocales.includes(DEFAULT_LOCALE)) {
      const xDefault = document.createElement('link');
      xDefault.rel = 'alternate';
      xDefault.hreflang = 'x-default';
      xDefault.href = `${origin}${buildLocalePath(DEFAULT_LOCALE, routeId)}`;
      document.head.appendChild(xDefault);
    }

    // Sync JSON-LD structured data
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((n) => n.remove());
    const schemas = buildStructuredData(origin, locale, routeId, releaseVersion);
    for (const schema of schemas) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [locale, routeId, releaseVersion]);
}
