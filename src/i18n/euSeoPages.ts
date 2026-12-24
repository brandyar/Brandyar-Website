import type { SeoLandingRouteId } from './config';
import type { SeoPageLocaleContent } from '../data/seoFreePages';
import type { EuLocale } from '../seo/euRouteMeta';
import {
  EU_SEO_FREE_AND_MODULES,
  materializeEuSeoPage,
  type EuSeoPageDraft,
} from './euSeoPagesFreeAndModules';
import { EU_SEO_SOLUTIONS_AND_COMPARE } from './euSeoPagesSolutionsAndCompare';

const EU_SEO_PAGE_DRAFTS: Partial<Record<SeoLandingRouteId, Record<EuLocale, EuSeoPageDraft>>> = {
  ...EU_SEO_FREE_AND_MODULES,
  ...EU_SEO_SOLUTIONS_AND_COMPARE,
};

const EU_SEO_CACHE = new Map<string, SeoPageLocaleContent>();

export function getEuSeoPageContent(
  routeId: SeoLandingRouteId,
  locale: EuLocale,
): SeoPageLocaleContent | undefined {
  const cacheKey = `${locale}:${routeId}`;
  const cached = EU_SEO_CACHE.get(cacheKey);
  if (cached) return cached;

  const entry = EU_SEO_PAGE_DRAFTS[routeId]?.[locale];
  if (!entry) return undefined;

  const materialized = materializeEuSeoPage(routeId, locale, entry);
  EU_SEO_CACHE.set(cacheKey, materialized);
  return materialized;
}
