export type SupportedLocale = 'en' | 'fa' | 'de' | 'it' | 'es';
export type FutureLocale = SupportedLocale;

export interface LocaleConfig {
  code: SupportedLocale;
  /** URL path prefix: '' for root default locale (en), '/fa', '/de', '/it', '/es' */
  pathPrefix: string;
  htmlLang: string;
  bcp47: string;
  ogLocale: string;
  dir: 'rtl' | 'ltr';
  nativeLabel: string;
  shortLabel: string;
  defaultCurrency: 'USD' | 'IRT' | 'EUR';
  calendar: 'gregorian' | 'persian';
}

/**
 * Extensible URL-based locale registry.
 * English ('en') lives on the clean root URL (e.g. '/', '/pricing', '/features/crm', '/free').
 * Additional locales mount under '/:code' (e.g. '/fa', '/de', '/it', '/es').
 */
export const DEFAULT_LOCALE: SupportedLocale = 'en';

export const LOCALE_REGISTRY: Record<SupportedLocale, LocaleConfig> = {
  en: {
    code: 'en',
    pathPrefix: '',
    htmlLang: 'en-US',
    bcp47: 'en-US',
    ogLocale: 'en_US',
    dir: 'ltr',
    nativeLabel: 'English',
    shortLabel: 'EN',
    defaultCurrency: 'USD',
    calendar: 'gregorian',
  },
  de: {
    code: 'de',
    pathPrefix: '/de',
    htmlLang: 'de-DE',
    bcp47: 'de-DE',
    ogLocale: 'de_DE',
    dir: 'ltr',
    nativeLabel: 'Deutsch',
    shortLabel: 'DE',
    defaultCurrency: 'EUR',
    calendar: 'gregorian',
  },
  it: {
    code: 'it',
    pathPrefix: '/it',
    htmlLang: 'it-IT',
    bcp47: 'it-IT',
    ogLocale: 'it_IT',
    dir: 'ltr',
    nativeLabel: 'Italiano',
    shortLabel: 'IT',
    defaultCurrency: 'EUR',
    calendar: 'gregorian',
  },
  es: {
    code: 'es',
    pathPrefix: '/es',
    htmlLang: 'es-ES',
    bcp47: 'es-ES',
    ogLocale: 'es_ES',
    dir: 'ltr',
    nativeLabel: 'Español',
    shortLabel: 'ES',
    defaultCurrency: 'EUR',
    calendar: 'gregorian',
  },
  fa: {
    code: 'fa',
    pathPrefix: '/fa',
    htmlLang: 'fa-IR',
    bcp47: 'fa-IR',
    ogLocale: 'fa_IR',
    dir: 'rtl',
    nativeLabel: 'فارسی',
    shortLabel: 'FA',
    defaultCurrency: 'IRT',
    calendar: 'persian',
  },
};

export const ENABLED_LOCALES: LocaleConfig[] = Object.values(LOCALE_REGISTRY);

export type LocalizedRecord<T = string> = {
  en: T;
  fa: T;
  de?: T;
  it?: T;
  es?: T;
};

export function isSupportedLocale(value: string | undefined): value is SupportedLocale {
  return Boolean(value && Object.prototype.hasOwnProperty.call(LOCALE_REGISTRY, value));
}

export function pickLocale<T>(record: LocalizedRecord<T>, locale: SupportedLocale): T {
  return record[locale] ?? record.en ?? record.fa;
}

export const L = pickLocale;

export type SeoLandingRouteId =
  | 'free'
  | 'free-crm'
  | 'free-accounting'
  | 'free-inventory'
  | 'module-crm'
  | 'module-sales-invoicing'
  | 'module-accounting'
  | 'module-inventory'
  | 'module-projects-contracts'
  | 'module-hr-payroll'
  | 'module-storefront'
  | 'module-offline-lan'
  | 'module-checks-moadian'
  | 'module-global-invoicing'
  | 'security'
  | 'deploy-self-hosted'
  | 'solution-sales-teams'
  | 'solution-wholesale'
  | 'solution-agencies'
  | 'solution-retail'
  | 'solution-international'
  | 'compare-spreadsheets'
  | 'compare-offline-vs-cloud'
  | 'compare-wordpress-store'
  | 'compare-all-in-one'
  | 'compare-odoo'
  | 'compare-zoho';

export type ToolRouteId =
  | 'tools'
  | 'tool-commission'
  | 'tool-invoice-vat'
  | 'tool-stack-savings';

export type RouteId =
  | 'home'
  | 'product-overview'
  | 'product-modules'
  | 'product-automation'
  | 'product-ai'
  | 'product-integrations'
  | 'solutions-business-type'
  | 'solutions-business-need'
  | 'docs-api'
  | 'docs-documentation'
  | 'docs-ecosystem'
  | 'pricing'
  | 'about'
  | 'download'
  | 'demo'
  | 'changelog'
  | 'sitemap'
  | ToolRouteId
  | SeoLandingRouteId;

export const TOOL_ROUTE_IDS: ToolRouteId[] = [
  'tools',
  'tool-commission',
  'tool-invoice-vat',
  'tool-stack-savings',
];

export function isToolRoute(routeId: RouteId): routeId is ToolRouteId {
  return (TOOL_ROUTE_IDS as RouteId[]).includes(routeId);
}

export const SEO_LANDING_ROUTE_IDS: SeoLandingRouteId[] = [
  'free',
  'free-crm',
  'free-accounting',
  'free-inventory',
  'module-crm',
  'module-sales-invoicing',
  'module-accounting',
  'module-inventory',
  'module-projects-contracts',
  'module-hr-payroll',
  'module-storefront',
  'module-offline-lan',
  'module-checks-moadian',
  'module-global-invoicing',
  'security',
  'deploy-self-hosted',
  'solution-sales-teams',
  'solution-wholesale',
  'solution-agencies',
  'solution-retail',
  'solution-international',
  'compare-spreadsheets',
  'compare-offline-vs-cloud',
  'compare-wordpress-store',
  'compare-all-in-one',
  'compare-odoo',
  'compare-zoho',
];

export function isSeoLandingRoute(routeId: RouteId): routeId is SeoLandingRouteId {
  return (SEO_LANDING_ROUTE_IDS as RouteId[]).includes(routeId);
}

export const ROUTE_SLUGS: Record<RouteId, string> = {
  home: '',
  'product-overview': '/product/overview',
  'product-modules': '/features',
  'product-automation': '/product/automation',
  'product-ai': '/product/ai',
  'product-integrations': '/product/integrations',
  'solutions-business-type': '/solutions/business-type',
  'solutions-business-need': '/solutions/business-need',
  'docs-api': '/docs/api',
  'docs-documentation': '/docs/documentation',
  'docs-ecosystem': '/docs/ecosystem',
  pricing: '/pricing',
  about: '/about',
  download: '/download',
  demo: '/demo',
  changelog: '/changelog',
  sitemap: '/sitemap',
  // Phase 3: Interactive Free Online Business Tools
  tools: '/tools',
  'tool-commission': '/tools/commission-calculator',
  'tool-invoice-vat': '/tools/invoice-vat-calculator',
  'tool-stack-savings': '/tools/saas-savings-calculator',
  // Phase 1: Free Hub & Specialized Free Pages
  free: '/free',
  'free-crm': '/free-crm',
  'free-accounting': '/free-accounting',
  'free-inventory': '/free-inventory',
  // Core Feature Pages under /features/*
  'module-crm': '/features/crm',
  'module-sales-invoicing': '/features/sales-invoicing',
  'module-accounting': '/features/accounting',
  'module-inventory': '/features/inventory',
  'module-projects-contracts': '/features/projects-contracts',
  'module-hr-payroll': '/features/hr-payroll',
  'module-storefront': '/features/storefront',
  'module-offline-lan': '/features/offline-lan',
  // Deployment & Security Pillar Pages
  security: '/security',
  'deploy-self-hosted': '/self-hosted',
  // Market-Specific Single-Locale Feature Pages
  'module-checks-moadian': '/features/checks-moadian',
  'module-global-invoicing': '/features/global-invoicing',
  // Phase 2: Dedicated Industry / Vertical Landing Pages
  'solution-sales-teams': '/solutions/sales-teams',
  'solution-wholesale': '/solutions/wholesale',
  'solution-agencies': '/solutions/agencies',
  'solution-retail': '/solutions/retail',
  'solution-international': '/solutions/international-business',
  // Phase 2: High-Intent Comparison Pages
  'compare-spreadsheets': '/compare/spreadsheets',
  'compare-offline-vs-cloud': '/compare/offline-vs-cloud',
  'compare-wordpress-store': '/compare/wordpress-store',
  'compare-all-in-one': '/compare/all-in-one',
  'compare-odoo': '/compare/brandyar-vs-odoo',
  'compare-zoho': '/compare/brandyar-vs-zoho',
};

/**
 * Market-specific routes exist strictly in their target markets to preserve
 * zero cross-market leakage across Iran (FA) and Global/EU (EN, DE, IT, ES).
 */
const GLOBAL_LOCALES: SupportedLocale[] = ['en', 'de', 'it', 'es'];

const ROUTE_ALLOWED_LOCALES: Partial<Record<RouteId, SupportedLocale[]>> = {
  'module-checks-moadian': ['fa'],
  'compare-wordpress-store': ['fa'],
  'compare-all-in-one': ['fa'],
  'module-global-invoicing': GLOBAL_LOCALES,
  'solution-international': GLOBAL_LOCALES,
  'compare-odoo': GLOBAL_LOCALES,
  'compare-zoho': GLOBAL_LOCALES,
};

export function getRouteLocales(routeId: RouteId): SupportedLocale[] {
  const allowed = ROUTE_ALLOWED_LOCALES[routeId];
  if (allowed) return allowed;
  return ENABLED_LOCALES.map((l) => l.code);
}

/**
 * Maps market-specific routes cleanly when switching language in Navbar/Footer.
 */
export function resolveRouteForLocale(routeId: RouteId, targetLocale: SupportedLocale): RouteId {
  if (targetLocale !== 'fa') {
    if (routeId === 'module-checks-moadian') return 'module-global-invoicing';
    if (routeId === 'compare-wordpress-store') return 'compare-odoo';
    if (routeId === 'compare-all-in-one') return 'compare-zoho';
  }
  if (targetLocale === 'fa') {
    if (routeId === 'module-global-invoicing') return 'module-checks-moadian';
    if (routeId === 'solution-international') return 'solution-wholesale';
    if (routeId === 'compare-odoo') return 'compare-wordpress-store';
    if (routeId === 'compare-zoho') return 'compare-all-in-one';
  }
  return routeId;
}

const ALIAS_MAP: Record<string, RouteId> = {
  '': 'home',
  '/': 'home',
  '/product': 'product-overview',
  '/product/overview': 'product-overview',
  '/features': 'product-modules',
  '/product/modules': 'product-modules',
  '/modules': 'product-modules',
  '/product/automation': 'product-automation',
  '/product/ai': 'product-ai',
  '/product/ai-intelligence': 'product-ai',
  '/product/integrations': 'product-integrations',
  '/solutions': 'solutions-business-type',
  '/solutions/business-type': 'solutions-business-type',
  '/solutions/by-business-type': 'solutions-business-type',
  '/solutions/business-need': 'solutions-business-need',
  '/solutions/by-business-need': 'solutions-business-need',
  '/docs': 'docs-documentation',
  '/docs/api': 'docs-api',
  '/docs/documentation': 'docs-documentation',
  '/docs/ecosystem': 'docs-ecosystem',
  '/pricing': 'pricing',
  '/about': 'about',
  '/download': 'download',
  '/demo': 'demo',
  '/contact': 'demo',
  '/changelog': 'changelog',
  '/releases': 'changelog',
  '/updates': 'changelog',
  '/sitemap': 'sitemap',
  '/site-map': 'sitemap',
  // Phase 3: Free Online Tools Aliases
  '/tools': 'tools',
  '/calculators': 'tools',
  '/tools/commission-calculator': 'tool-commission',
  '/tools/sales-commission-calculator': 'tool-commission',
  '/tools/invoice-vat-calculator': 'tool-invoice-vat',
  '/tools/vat-calculator': 'tool-invoice-vat',
  '/tools/saas-savings-calculator': 'tool-stack-savings',
  '/tools/savings-calculator': 'tool-stack-savings',
  // Phase 1 & Expert Audit Aliases
  '/free': 'free',
  '/free-software': 'free',
  '/free-crm': 'free-crm',
  '/free-accounting': 'free-accounting',
  '/free-inventory': 'free-inventory',
  '/features/crm': 'module-crm',
  '/crm': 'module-crm',
  '/features/sales-invoicing': 'module-sales-invoicing',
  '/sales-invoicing': 'module-sales-invoicing',
  '/sales': 'module-sales-invoicing',
  '/invoicing': 'module-sales-invoicing',
  '/features/accounting': 'module-accounting',
  '/features/accounting-finance': 'module-accounting',
  '/accounting': 'module-accounting',
  '/finance': 'module-accounting',
  '/features/inventory': 'module-inventory',
  '/features/inventory-warehouse': 'module-inventory',
  '/inventory': 'module-inventory',
  '/warehouse': 'module-inventory',
  '/features/projects-contracts': 'module-projects-contracts',
  '/projects-contracts': 'module-projects-contracts',
  '/projects': 'module-projects-contracts',
  '/contracts': 'module-projects-contracts',
  '/features/hr-payroll': 'module-hr-payroll',
  '/hr-payroll': 'module-hr-payroll',
  '/hr': 'module-hr-payroll',
  '/payroll': 'module-hr-payroll',
  '/features/storefront': 'module-storefront',
  '/features/storefront-portal': 'module-storefront',
  '/storefront': 'module-storefront',
  '/online-store': 'module-storefront',
  '/features/ai-automation-mcp': 'product-ai',
  '/features/offline-lan': 'module-offline-lan',
  '/offline-lan': 'module-offline-lan',
  '/desktop-offline': 'module-offline-lan',
  '/office-lan': 'module-offline-lan',
  '/offline': 'module-offline-lan',
  '/lan': 'module-offline-lan',
  '/security': 'security',
  '/privacy': 'security',
  '/self-hosted': 'deploy-self-hosted',
  '/enterprise-self-hosted': 'deploy-self-hosted',
  '/on-premise': 'deploy-self-hosted',
  '/features/checks-moadian': 'module-checks-moadian',
  '/checks-moadian': 'module-checks-moadian',
  '/moadian': 'module-checks-moadian',
  '/features/global-invoicing': 'module-global-invoicing',
  '/global-invoicing': 'module-global-invoicing',
  '/global-einvoicing': 'module-global-invoicing',
  '/e-invoicing': 'module-global-invoicing',
  // Phase 2 Industry Verticals Aliases
  '/solutions/sales-teams': 'solution-sales-teams',
  '/solutions/wholesale': 'solution-wholesale',
  '/solutions/retail-wholesale': 'solution-wholesale',
  '/solutions/wholesale-distribution': 'solution-wholesale',
  '/solutions/wholesale-b2b': 'solution-wholesale',
  '/solutions/agencies': 'solution-agencies',
  '/solutions/agencies-services': 'solution-agencies',
  '/solutions/retail': 'solution-retail',
  '/solutions/retail-online-shops': 'solution-retail',
  '/solutions/retail-ecommerce': 'solution-retail',
  '/solutions/international-business': 'solution-international',
  '/solutions/international': 'solution-international',
  '/solutions/export': 'solution-international',
  // Phase 2 Comparison Aliases
  '/compare': 'compare-spreadsheets',
  '/compare/spreadsheets': 'compare-spreadsheets',
  '/compare/brandyar-vs-excel': 'compare-spreadsheets',
  '/compare/excel-alternative': 'compare-spreadsheets',
  '/compare/spreadsheet-alternative': 'compare-spreadsheets',
  '/compare/offline-vs-cloud': 'compare-offline-vs-cloud',
  '/compare/offline-vs-cloud-erp': 'compare-offline-vs-cloud',
  '/compare/wordpress-store': 'compare-wordpress-store',
  '/compare/unified-store-vs-woocommerce': 'compare-wordpress-store',
  '/compare/wordpress-store-alternative': 'compare-wordpress-store',
  '/compare/all-in-one': 'compare-all-in-one',
  '/compare/crm-accounting-all-in-one': 'compare-all-in-one',
  '/compare/brandyar-vs-odoo': 'compare-odoo',
  '/compare/odoo': 'compare-odoo',
  '/compare/brandyar-vs-zoho': 'compare-zoho',
  '/compare/zoho': 'compare-zoho',
};

export interface ParsedRoute {
  locale: SupportedLocale;
  routeId: RouteId;
  canonicalPath: string;
  /** Non-null when an explicit default-locale prefix like '/en/pricing' or mismatched single-locale route should 301-redirect */
  redirectPath: string | null;
}

export function buildLocalePath(locale: SupportedLocale, routeId: RouteId, hash?: string): string {
  const safeRouteId = resolveRouteForLocale(routeId, locale);
  const prefix = LOCALE_REGISTRY[locale].pathPrefix;
  const slug = ROUTE_SLUGS[safeRouteId];
  const base = `${prefix}${slug}` || '/';
  return hash ? `${base}#${hash}` : base;
}

export function parsePathname(pathname: string): ParsedRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  const segments = cleaned.split('/').filter(Boolean);

  let locale: SupportedLocale = DEFAULT_LOCALE;
  let remainder = cleaned;
  let usedRedundantDefaultPrefix = false;

  if (segments.length > 0 && isSupportedLocale(segments[0])) {
    const segLocale = segments[0];
    if (segLocale === DEFAULT_LOCALE && LOCALE_REGISTRY[segLocale].pathPrefix === '') {
      usedRedundantDefaultPrefix = true;
    }
    locale = segLocale;
    remainder = segments.length > 1 ? `/${segments.slice(1).join('/')}` : '';
  }

  const normalizedRemainder = remainder === '/' ? '' : remainder.toLowerCase();
  const isKnownAlias = Object.prototype.hasOwnProperty.call(ALIAS_MAP, normalizedRemainder);
  const routeId: RouteId = isKnownAlias ? ALIAS_MAP[normalizedRemainder] : 'home';

  // Enforce market-specific route locales cleanly with a 301 redirect
  const allowedLocales = ROUTE_ALLOWED_LOCALES[routeId];
  if (allowedLocales && !allowedLocales.includes(locale)) {
    const mappedRouteId = resolveRouteForLocale(routeId, locale);
    const targetLocale = allowedLocales.includes(locale)
      ? locale
      : mappedRouteId !== routeId
        ? locale
        : allowedLocales[0];
    const targetRoute = mappedRouteId !== routeId ? mappedRouteId : routeId;
    const targetPath = buildLocalePath(targetLocale, targetRoute);
    return {
      locale: targetLocale,
      routeId: targetRoute,
      canonicalPath: targetPath,
      redirectPath: targetPath,
    };
  }

  const canonicalPath = buildLocalePath(locale, routeId);
  const needsCanonicalRedirect =
    usedRedundantDefaultPrefix ||
    (isKnownAlias && cleaned.toLowerCase() !== canonicalPath.toLowerCase());

  return {
    locale,
    routeId,
    canonicalPath,
    redirectPath: needsCanonicalRedirect ? canonicalPath : null,
  };
}
